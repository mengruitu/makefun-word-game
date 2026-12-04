// Pure DOVETAIL game engine: overlap calculation, live draft preview, scoring, hints, and round state.

import { BLUEPRINTS, SHOT_PRESETS } from './blueprints.js';
import { isValidWord, wordLetterPoints, wordsStartingWith } from './words.js';

export const INLAY_BONUS = 35;
export const LEAN_BONUS_PER_PLANK = 25;

export function overlapDepth(leftWord, rightWord) {
  if (!leftWord || !rightWord) return 0;
  const maxK = Math.min(leftWord.length, rightWord.length) - 1;
  for (let k = maxK; k >= 1; k--) {
    if (leftWord.slice(-k) === rightWord.slice(0, k)) {
      return k;
    }
  }
  return 0;
}

export function isContainedOverlap(leftWord, rightWord) {
  if (!leftWord || !rightWord) return false;
  if (rightWord.length <= leftWord.length && leftWord.endsWith(rightWord)) return true;
  if (leftWord.length <= rightWord.length && rightWord.startsWith(leftWord)) return true;
  return false;
}

export function jointTier(depth) {
  if (depth >= 4) return { depth, name: 'Grand Mortise', short: '4L+', mult: 4, key: 'grand' };
  if (depth === 3) return { depth, name: 'Master Mortise', short: '3L', mult: 3, key: 'mortise' };
  if (depth === 2) return { depth, name: 'Dovetail Joint', short: '2L', mult: 2, key: 'dovetail' };
  if (depth === 1) return { depth, name: 'Butt Joint', short: '1L', mult: 1, key: 'butt' };
  return { depth: 0, name: 'No Joint', short: '0L', mult: 0, key: 'none' };
}

export function closingBonus(depth) {
  if (depth >= 4) return 250;
  if (depth === 3) return 175;
  if (depth === 2) return 95;
  if (depth === 1) return 40;
  return 0;
}

export function tailOptions(word) {
  const opts = [];
  const maxK = Math.min(3, word.length - 1);
  for (let k = 1; k <= maxK; k++) {
    const seg = word.slice(-k);
    const tier = jointTier(k);
    opts.push({ seg, depth: k, mult: tier.mult, name: tier.name, key: tier.key });
  }
  return opts;
}

export function headOptions(endWord) {
  const opts = [];
  const maxK = Math.min(3, endWord.length - 1);
  for (let k = 1; k <= maxK; k++) {
    const seg = endWord.slice(0, k);
    opts.push({ seg, depth: k, bonus: closingBonus(k), key: jointTier(k).key });
  }
  return opts;
}

export function createSessionStore() {
  return {
    records: new Map(), // blueprintId -> { score, stars, planks }
  };
}

export function getSessionStats(store) {
  let completed = 0;
  let totalStars = 0;
  for (const rec of store.records.values()) {
    completed += 1;
    totalStars += rec.stars;
  }
  return {
    completed,
    totalBlueprints: BLUEPRINTS.length,
    totalStars,
    maxStars: BLUEPRINTS.length * 3,
  };
}

export function createRoundState(blueprintIndex, store, options = {}) {
  const idx = ((blueprintIndex % BLUEPRINTS.length) + BLUEPRINTS.length) % BLUEPRINTS.length;
  const blueprint = BLUEPRINTS[idx];
  return {
    blueprintIndex: idx,
    blueprint,
    planks: [],
    draft: '',
    showRules: Boolean(options.showRules),
    finished: false,
    closed: false,
    closeOverlap: 0,
    feedback: null,
    hint: null,
    store,
  };
}

export function activeTailWord(state) {
  if (state.planks.length === 0) return state.blueprint.start;
  return state.planks[state.planks.length - 1].word;
}

export function usedWordsSet(state) {
  const used = new Set([state.blueprint.start, state.blueprint.end]);
  for (const p of state.planks) used.add(p.word);
  return used;
}

export function collectedInlays(state, extraWord = '') {
  const present = new Set();
  for (const p of state.planks) {
    for (const ch of p.word) present.add(ch);
  }
  for (const ch of extraWord) present.add(ch);
  return state.blueprint.inlays.map((ch) => ({
    letter: ch,
    hit: present.has(ch),
  }));
}

export function currentCloseOverlap(state) {
  if (state.planks.length === 0) return 0;
  return overlapDepth(activeTailWord(state), state.blueprint.end);
}

export function computeScoreSummary(state) {
  let plankScore = 0;
  let deepJoints = 0;
  let maxDepth = 0;
  for (const p of state.planks) {
    plankScore += p.score;
    if (p.overlap >= 2) deepJoints += 1;
    if (p.overlap > maxDepth) maxDepth = p.overlap;
  }
  const inlays = collectedInlays(state);
  const inlayCount = inlays.filter((i) => i.hit).length;
  const inlayScore = inlayCount * INLAY_BONUS;

  const closeDepth = state.finished && state.closed ? state.closeOverlap : 0;
  const closeScore = closingBonus(closeDepth);
  if (closeDepth >= 2) deepJoints += 1;
  if (closeDepth > maxDepth) maxDepth = closeDepth;

  const unusedPlanks = state.finished && state.closed
    ? Math.max(0, state.blueprint.maxPlanks - state.planks.length)
    : 0;
  const leanScore = unusedPlanks * LEAN_BONUS_PER_PLANK;

  const total = plankScore + inlayScore + closeScore + leanScore;
  const [s1, s2, s3] = state.blueprint.stars;
  let stars = 0;
  if (state.closed) {
    if (total >= s3) stars = 3;
    else if (total >= s2) stars = 2;
    else if (total >= s1) stars = 1;
    else stars = 1;
  }

  return {
    plankScore,
    inlayCount,
    inlayScore,
    closeDepth,
    closeScore,
    unusedPlanks,
    leanScore,
    total,
    stars,
    deepJoints,
    maxDepth,
  };
}

export function evaluateDraft(state) {
  const prev = activeTailWord(state);
  const endWord = state.blueprint.end;
  const draft = state.draft;
  const remaining = state.blueprint.maxPlanks - state.planks.length;
  const isFinalSlot = remaining === 1;

  if (remaining <= 0) {
    return {
      draft,
      overlap: 0,
      tier: jointTier(0),
      aimingFor: null,
      closeOverlap: 0,
      validWord: false,
      duplicate: false,
      contained: false,
      canSubmit: false,
      previewScore: 0,
      tone: 'warn',
      message: 'All 5 plank slots are filled — Lock Bridge or Undo a plank.',
    };
  }

  if (!draft) {
    const canCloseNow = currentCloseOverlap(state);
    if (canCloseNow > 0) {
      const seg = endWord.slice(0, canCloseNow);
      return {
        draft: '',
        overlap: 0,
        tier: jointTier(0),
        aimingFor: null,
        closeOverlap: 0,
        validWord: false,
        duplicate: false,
        contained: false,
        canSubmit: false,
        previewScore: 0,
        tone: 'close-ready',
        message: `Bridge ready! Lock into ${endWord} on "${seg}" (+${closingBonus(canCloseNow)}) or lay another plank.`,
      };
    }
    return {
      draft: '',
      overlap: 0,
      tier: jointTier(0),
      aimingFor: null,
      closeOverlap: 0,
      validWord: false,
      duplicate: false,
      contained: false,
      canSubmit: false,
      previewScore: 0,
      tone: 'idle',
      message: isFinalSlot
        ? `Final plank: overlap ${prev}'s tail AND ${endWord}'s opening letters.`
        : `Type or click a tail tab from ${prev} to forge your next joint.`,
    };
  }

  const overlap = overlapDepth(prev, draft);
  const contained = overlap === 0 && isContainedOverlap(prev, draft);
  const tier = jointTier(overlap);

  // Check whether player is mid-way through typing a 2- or 3-letter tail overlap.
  let aimingFor = null;
  if (overlap === 0 && !contained) {
    for (const opt of tailOptions(prev).reverse()) {
      if (opt.seg.startsWith(draft) && draft.length < opt.seg.length) {
        aimingFor = opt;
        break;
      }
    }
  }

  const closeDepth = overlapDepth(draft, endWord);
  const validWord = draft.length >= 3 && isValidWord(draft);
  const duplicate = usedWordsSet(state).has(draft);
  const basePoints = wordLetterPoints(draft);
  const previewScore = overlap > 0 ? basePoints * tier.mult : 0;

  if (duplicate) {
    return {
      draft,
      overlap,
      tier,
      aimingFor,
      closeOverlap: closeDepth,
      validWord,
      duplicate: true,
      contained,
      canSubmit: false,
      previewScore: 0,
      tone: 'error',
      message: `"${draft}" is already in this bridge — choose a fresh word.`,
    };
  }

  if (contained && draft.length >= 3) {
    return {
      draft,
      overlap: 0,
      tier,
      aimingFor: null,
      closeOverlap: closeDepth,
      validWord,
      duplicate: false,
      contained: true,
      canSubmit: false,
      previewScore: 0,
      tone: 'warn',
      message: `Extend past "${prev}" — keep typing so your plank adds new letters.`,
    };
  }

  if (aimingFor) {
    return {
      draft,
      overlap: 0,
      tier,
      aimingFor,
      closeOverlap: 0,
      validWord: false,
      duplicate: false,
      contained: false,
      canSubmit: false,
      previewScore: 0,
      tone: 'aiming',
      message: `Aiming for "${aimingFor.seg}" (${aimingFor.name} ×${aimingFor.mult})…`,
    };
  }

  if (overlap === 0) {
    const tails = tailOptions(prev).map((o) => o.seg).join(' / ');
    return {
      draft,
      overlap: 0,
      tier,
      aimingFor: null,
      closeOverlap: closeDepth,
      validWord,
      duplicate: false,
      contained: false,
      canSubmit: false,
      previewScore: 0,
      tone: 'warn',
      message: `Must start with ${prev}'s tail: ${tails}.`,
    };
  }

  if (draft.length < 3) {
    return {
      draft,
      overlap,
      tier,
      aimingFor: null,
      closeOverlap: 0,
      validWord: false,
      duplicate: false,
      contained: false,
      canSubmit: false,
      previewScore: 0,
      tone: 'aiming',
      message: `Joint "${draft.slice(0, overlap)}" snapped (${tier.name} ×${tier.mult}) — finish a 3+ letter word.`,
    };
  }

  if (!validWord) {
    return {
      draft,
      overlap,
      tier,
      aimingFor: null,
      closeOverlap: closeDepth,
      validWord: false,
      duplicate: false,
      contained: false,
      canSubmit: false,
      previewScore,
      tone: 'aiming',
      message: `Joint "${draft.slice(0, overlap)}" (×${tier.mult}) — keep typing a valid word.`,
    };
  }

  if (isFinalSlot && closeDepth === 0) {
    const heads = headOptions(endWord).map((h) => h.seg).join(' / ');
    return {
      draft,
      overlap,
      tier,
      aimingFor: null,
      closeOverlap: 0,
      validWord: true,
      duplicate: false,
      contained: false,
      canSubmit: false,
      previewScore,
      tone: 'warn',
      message: `Final plank must end with ${endWord}'s opening (${heads}) to close the bridge.`,
    };
  }

  if (closeDepth > 0) {
    const closeSeg = endWord.slice(0, closeDepth);
    return {
      draft,
      overlap,
      tier,
      aimingFor: null,
      closeOverlap: closeDepth,
      validWord: true,
      duplicate: false,
      contained: false,
      canSubmit: true,
      previewScore,
      tone: 'close-ready',
      message: `${tier.name} ×${tier.mult} (+${previewScore}) & closes into ${endWord} on "${closeSeg}" (+${closingBonus(closeDepth)})!`,
    };
  }

  return {
    draft,
    overlap,
    tier,
    aimingFor: null,
    closeOverlap: 0,
    validWord: true,
    duplicate: false,
    contained: false,
    canSubmit: true,
    previewScore,
    tone: 'ready',
    message: `${tier.name} on "${draft.slice(0, overlap)}" (×${tier.mult}) — +${previewScore} pts. Press Enter to lay!`,
  };
}

export function submitDraft(state) {
  if (state.finished) return { ok: false, reason: 'Round is finished.' };
  const evalResult = evaluateDraft(state);
  if (!evalResult.canSubmit) {
    state.feedback = { tone: 'error', text: evalResult.message };
    return { ok: false, reason: evalResult.message };
  }

  const word = state.draft;
  const basePoints = wordLetterPoints(word);
  const plank = {
    word,
    overlap: evalResult.overlap,
    tier: evalResult.tier,
    basePoints,
    score: evalResult.previewScore,
  };

  state.planks.push(plank);
  state.draft = '';
  state.hint = null;

  const isLastPlank = state.planks.length >= state.blueprint.maxPlanks;
  const closeDepth = overlapDepth(word, state.blueprint.end);

  if (isLastPlank && closeDepth > 0) {
    lockBridge(state);
    return { ok: true, plank, autoClosed: true };
  }

  if (closeDepth > 0) {
    state.feedback = {
      tone: 'close-ready',
      text: `Laid ${word} (+${plank.score})! You can Lock Bridge now (+${closingBonus(closeDepth)}) or keep building.`,
    };
  } else {
    state.feedback = {
      tone: 'ready',
      text: `Laid ${word} with a ${plank.tier.name} (+${plank.score} pts).`,
    };
  }
  return { ok: true, plank, autoClosed: false };
}

export function lockBridge(state) {
  if (state.finished) return { ok: false };
  const closeDepth = currentCloseOverlap(state);
  if (closeDepth === 0) {
    state.feedback = {
      tone: 'error',
      text: `Your active plank must overlap ${state.blueprint.end}'s head to lock the bridge.`,
    };
    return { ok: false };
  }
  state.finished = true;
  state.closed = true;
  state.closeOverlap = closeDepth;
  state.draft = '';
  state.hint = null;

  const summary = computeScoreSummary(state);
  if (state.store) {
    const prev = state.store.records.get(state.blueprint.id);
    if (!prev || summary.total > prev.score) {
      state.store.records.set(state.blueprint.id, {
        score: summary.total,
        stars: summary.stars,
        planks: state.planks.length,
      });
    }
  }
  return { ok: true, summary };
}

export function undoPlank(state) {
  if (state.finished) {
    state.finished = false;
    state.closed = false;
    state.closeOverlap = 0;
  }
  if (state.planks.length === 0) return false;
  const removed = state.planks.pop();
  state.draft = '';
  state.hint = null;
  state.feedback = { tone: 'idle', text: `Lifted plank "${removed.word}" back off the rail.` };
  return true;
}

export function computeHint(state) {
  if (state.finished) return null;
  const prev = activeTailWord(state);
  const endWord = state.blueprint.end;
  const used = usedWordsSet(state);
  const remaining = state.blueprint.maxPlanks - state.planks.length;
  const neededInlays = new Set(
    collectedInlays(state).filter((i) => !i.hit).map((i) => i.letter),
  );

  // Gather all valid next words overlapping prev's tail.
  const candidates = [];
  const seen = new Set();
  for (const opt of tailOptions(prev).reverse()) {
    for (const w of wordsStartingWith(opt.seg)) {
      if (seen.has(w) || used.has(w)) continue;
      const d = overlapDepth(prev, w);
      if (d === 0) continue;
      seen.add(w);
      const closeD = overlapDepth(w, endWord);
      if (remaining === 1 && closeD === 0) continue;

      let inlayHits = 0;
      for (const ch of neededInlays) {
        if (w.includes(ch)) inlayHits += 1;
      }
      const rank =
        (closeD > 0 ? (remaining <= 2 ? 400 : 120) + closeD * 65 : 0) +
        d * 55 +
        inlayHits * 35 +
        (w.length >= 4 && w.length <= 6 ? 15 : 0);
      candidates.push({ word: w, overlap: d, closeOverlap: closeD, inlayHits, rank });
    }
  }

  if (candidates.length === 0) {
    return {
      text: `No direct closing word from "${prev}" — try Undo to choose another tail!`,
      word: null,
    };
  }

  candidates.sort((a, b) => b.rank - a.rank);
  const pick = candidates[0];
  const jointSeg = pick.word.slice(0, pick.overlap);
  const clue = pick.closeOverlap > 0
    ? `Try a ${pick.word.length}-letter word starting with "${jointSeg}" that closes into "${endWord.slice(0, pick.closeOverlap)}" (e.g. ${pick.word[0]}${'·'.repeat(pick.word.length - 2)}${pick.word[pick.word.length - 1]}).`
    : `Try a ${pick.word.length}-letter word starting with "${jointSeg}" (${jointTier(pick.overlap).name} ×${jointTier(pick.overlap).mult}), e.g. ${jointSeg}${'·'.repeat(pick.word.length - pick.overlap - 1)}${pick.word[pick.word.length - 1]}.`;
  state.hint = { text: clue, word: pick.word, seg: jointSeg };
  return state.hint;
}

export function applyShotPreset(shotName, store) {
  const preset = SHOT_PRESETS[shotName];
  if (!preset) return null;
  const state = createRoundState(preset.blueprintIndex, store, { showRules: preset.showRules });
  for (const w of preset.planks) {
    state.draft = w;
    submitDraft(state);
  }
  if (preset.finished && !state.finished) {
    lockBridge(state);
  }
  if (preset.draft) {
    state.draft = preset.draft;
  }
  state.showRules = preset.showRules;
  return state;
}
