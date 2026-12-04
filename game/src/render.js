// DOM renderer for DOVETAIL: staggered overlapping timber bridge, brass joints,
// inlay pins, clickable tail tabs, on-screen keyboard, and overlays.

import { BLUEPRINTS } from './blueprints.js';
import {
  activeTailWord,
  closingBonus,
  collectedInlays,
  computeScoreSummary,
  currentCloseOverlap,
  evaluateDraft,
  getSessionStats,
  headOptions,
  jointTier,
  tailOptions,
} from './engine.js';
import { LETTER_POINTS } from './words.js';
import { isMuted } from './audio.js';

const KEYBOARD_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACK'],
];

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function jointClass(depth) {
  if (depth >= 3) return 'tile-joint-3';
  if (depth === 2) return 'tile-joint-2';
  if (depth === 1) return 'tile-joint-1';
  return '';
}

function rankTitle(stars, maxDepth) {
  if (stars === 3 && maxDepth >= 3) return 'Master Joiner';
  if (stars === 3) return 'Guild Artisan';
  if (stars === 2) return 'Skilled Cabinetmaker';
  return 'Apprentice Carpenter';
}

export function buildKeyboard(container, handlers) {
  container.innerHTML = '';
  for (const row of KEYBOARD_ROWS) {
    const rowEl = el('div', 'kb-row');
    for (const key of row) {
      const btn = el('button', 'kb-key');
      btn.type = 'button';
      btn.dataset.key = key;
      if (key === 'ENTER') {
        btn.classList.add('kb-wide');
        btn.textContent = 'LAY ↵';
        btn.addEventListener('click', handlers.onSubmit);
      } else if (key === 'BACK') {
        btn.classList.add('kb-wide');
        btn.textContent = '⌫ DEL';
        btn.addEventListener('click', handlers.onBackspace);
      } else {
        btn.textContent = key;
        const pts = el('span', 'kb-pts', String(LETTER_POINTS[key] ?? 2));
        btn.appendChild(pts);
        btn.addEventListener('click', () => handlers.onLetter(key));
      }
      rowEl.appendChild(btn);
    }
    container.appendChild(rowEl);
  }
}

export function renderGame(state, dom, handlers) {
  const bp = state.blueprint;
  const draftEval = evaluateDraft(state);
  const summary = computeScoreSummary(state);
  const inlays = collectedInlays(state);
  const draftInlays = collectedInlays(state, state.draft);
  const inlaySet = new Set(bp.inlays);
  const activeCloseDepth = currentCloseOverlap(state);

  // Header & HUD
  dom.bpTitle.textContent = `${bp.numeral}. ${bp.title}`;
  dom.bpDiff.textContent = bp.difficulty;
  dom.hudScore.textContent = String(summary.total);
  dom.hudPlanks.textContent = `${state.planks.length} / ${bp.maxPlanks}`;
  dom.boardStartWord.textContent = bp.start;
  dom.boardEndWord.textContent = bp.end;
  dom.btnSound.textContent = isMuted() ? 'Sound: Off' : 'Sound: On';
  dom.btnSound.setAttribute('aria-pressed', String(isMuted()));

  // Start button label in rules modal
  dom.btnStartPlay.textContent = state.planks.length > 0
    ? `Resume Blueprint ${bp.numeral}`
    : `Start Blueprint ${bp.numeral}`;

  // Brass Inlay Pins
  dom.hudInlays.innerHTML = '';
  for (let i = 0; i < inlays.length; i++) {
    const pin = el('span', 'inlay-pin', inlays[i].letter);
    if (inlays[i].hit) {
      pin.classList.add('hit');
      pin.title = `Inlay ${inlays[i].letter} woven (+35)`;
    } else if (draftInlays[i].hit) {
      pin.classList.add('preview');
      pin.title = `Draft weaves Inlay ${inlays[i].letter} (+35)`;
    } else {
      pin.title = `Weave letter ${inlays[i].letter} into any plank (+35)`;
    }
    dom.hudInlays.appendChild(pin);
  }

  // Star threshold bar
  dom.starTrack.innerHTML = '';
  bp.stars.forEach((pts, idx) => {
    const goal = el('span', 'star-goal', `${'★'.repeat(idx + 1)} ${pts}`);
    if (summary.total >= pts) goal.classList.add('reached');
    dom.starTrack.appendChild(goal);
  });

  // Compute staggered column offsets for the entire bridge
  const rows = [];
  let cursorEnd = bp.start.length;
  rows.push({
    kind: 'start',
    word: bp.start,
    col: 0,
    leftOverlap: 0,
    rightOverlap: 0,
    rightIsClose: false,
    meta: { label: 'Start Anchor', pill: 'tier-anchor', score: '' },
  });

  for (let i = 0; i < state.planks.length; i++) {
    const p = state.planks[i];
    const col = Math.max(0, cursorEnd - p.overlap);
    // Mark previous row's tail overlap so both halves of the joint glow together.
    rows[rows.length - 1].rightOverlap = p.overlap;
    rows.push({
      kind: 'plank',
      word: p.word,
      col,
      leftOverlap: p.overlap,
      rightOverlap: 0,
      rightIsClose: false,
      meta: {
        label: `${p.tier.short} ${p.tier.name} ×${p.tier.mult}`,
        pill: `tier-${p.tier.key}`,
        score: `+${p.score}`,
      },
    });
    cursorEnd = col + p.word.length;
  }

  // Live draft row (if typing and round is active)
  if (!state.finished && state.draft.length > 0) {
    const snap = draftEval.overlap;
    const col = snap > 0 ? Math.max(0, cursorEnd - snap) : cursorEnd;
    if (snap > 0) {
      rows[rows.length - 1].rightOverlap = snap;
    }
    let metaLabel = 'Drafting…';
    let metaPill = 'tier-butt';
    let metaScore = '';
    if (draftEval.closeOverlap > 0 && draftEval.canSubmit) {
      const seg = bp.end.slice(0, draftEval.closeOverlap);
      metaLabel = `${draftEval.tier.short} ×${draftEval.tier.mult} · Closes "${seg}" (+${closingBonus(draftEval.closeOverlap)})`;
      metaPill = 'tier-close';
      metaScore = `+${draftEval.previewScore}`;
    } else if (draftEval.overlap > 0) {
      metaLabel = `${draftEval.tier.short} ${draftEval.tier.name} ×${draftEval.tier.mult}`;
      metaPill = `tier-${draftEval.tier.key}`;
      metaScore = draftEval.validWord ? `+${draftEval.previewScore}` : '';
    } else if (draftEval.aimingFor) {
      metaLabel = `Aiming "${draftEval.aimingFor.seg}" ×${draftEval.aimingFor.mult}…`;
      metaPill = `tier-${draftEval.aimingFor.key}`;
    }
    rows.push({
      kind: 'draft',
      word: state.draft,
      col,
      leftOverlap: snap,
      rightOverlap: draftEval.closeOverlap,
      rightIsClose: draftEval.closeOverlap > 0,
      meta: { label: metaLabel, pill: metaPill, score: metaScore },
    });
    cursorEnd = col + state.draft.length;
  }

  // End Anchor row (snapped onto closing plank/draft if overlapping, else aligned at the far right)
  let endOverlap = 0;
  if (state.finished && state.closed) {
    endOverlap = state.closeOverlap;
  } else if (!state.finished && state.draft.length > 0 && draftEval.closeOverlap > 0) {
    endOverlap = draftEval.closeOverlap;
  } else if (!state.finished && state.draft.length === 0 && activeCloseDepth > 0) {
    endOverlap = activeCloseDepth;
  }

  if (endOverlap > 0) {
    rows[rows.length - 1].rightOverlap = endOverlap;
    rows[rows.length - 1].rightIsClose = true;
  }
  const endCol = endOverlap > 0 ? Math.max(0, cursorEnd - endOverlap) : cursorEnd + 1;
  rows.push({
    kind: 'end',
    word: bp.end,
    col: endCol,
    leftOverlap: endOverlap,
    leftIsClose: endOverlap > 0,
    rightOverlap: 0,
    rightIsClose: false,
    meta: endOverlap > 0
      ? {
          label: `Keystone Close (${endOverlap}L)`,
          pill: 'tier-close',
          score: `+${closingBonus(endOverlap)}`,
        }
      : { label: 'End Anchor', pill: 'tier-anchor', score: '' },
  });

  // Dynamic tile sizing so any valid bridge fits cleanly inside the workbench without overflow.
  const totalCols = Math.max(
    14,
    ...rows.map((r) => r.col + r.word.length),
  );
  const availWidth = Math.max(620, (dom.bridgeStage.clientWidth || 1060) - 245);
  const computedTile = Math.min(44, Math.max(26, Math.floor(availWidth / totalCols) - 4));
  dom.bridgeStage.style.setProperty('--tile', `${computedTile}px`);

  // Render bridge rows
  dom.bridgeStage.innerHTML = '';
  for (const row of rows) {
    const rowEl = el('div', 'bridge-row');
    const track = el('div', 'plank-track');
    track.style.setProperty('--col', String(row.col));

    for (let idx = 0; idx < row.word.length; idx++) {
      const ch = row.word[idx];
      const tile = el('div', 'tile', ch);
      if (row.kind === 'start' || row.kind === 'end') {
        tile.classList.add('tile-anchor');
      }
      if (row.kind === 'draft') {
        tile.classList.add('tile-draft');
      }

      const inLeft = row.leftOverlap > 0 && idx < row.leftOverlap;
      const inRight = row.rightOverlap > 0 && idx >= row.word.length - row.rightOverlap;

      if (inRight && row.rightIsClose) {
        tile.classList.add('tile-close', 'tile-seam-down');
      } else if (inLeft && row.leftIsClose) {
        tile.classList.add('tile-close');
      } else if (inLeft && inRight) {
        tile.classList.add(jointClass(Math.max(row.leftOverlap, row.rightOverlap)), 'tile-seam-down');
      } else if (inLeft) {
        tile.classList.add(jointClass(row.leftOverlap));
      } else if (inRight) {
        tile.classList.add(jointClass(row.rightOverlap), 'tile-seam-down');
      }

      if ((row.kind === 'plank' || row.kind === 'draft') && inlaySet.has(ch)) {
        tile.classList.add('tile-inlay');
      }

      if (row.kind === 'plank' || row.kind === 'draft') {
        tile.appendChild(el('span', 'tile-pts', String(LETTER_POINTS[ch] ?? 2)));
      }
      track.appendChild(tile);
    }

    rowEl.appendChild(track);

    const meta = el('div', 'row-meta');
    meta.appendChild(el('span', `tier-pill ${row.meta.pill}`, row.meta.label));
    if (row.meta.score) {
      meta.appendChild(el('span', 'score-delta', row.meta.score));
    }
    rowEl.appendChild(meta);
    dom.bridgeStage.appendChild(rowEl);
  }

  // End Anchor sockets footer
  dom.endSocketsBar.innerHTML = '';
  const leftNote = el(
    'span',
    '',
    `Active tail: ${activeTailWord(state)} · Remaining slots: ${Math.max(0, bp.maxPlanks - state.planks.length)}`,
  );
  const socketGroup = el('div', 'socket-group');
  socketGroup.appendChild(el('span', '', `Close into ${bp.end}:`));
  for (const h of headOptions(bp.end)) {
    const chip = el('span', 'socket-chip', `${h.seg} +${h.bonus}`);
    if (endOverlap === h.depth) chip.classList.add('active');
    socketGroup.appendChild(chip);
  }
  dom.endSocketsBar.appendChild(leftNote);
  dom.endSocketsBar.appendChild(socketGroup);

  // Clickable Tail-Joint Tabs
  dom.tailTabs.innerHTML = '';
  const activeWord = activeTailWord(state);
  const tails = tailOptions(activeWord);
  tails.forEach((opt, i) => {
    const btn = el('button', `tail-tab tab-${opt.depth}`);
    btn.type = 'button';
    btn.disabled = state.finished;
    btn.innerHTML = `<span class="tab-idx">${i + 1}</span><span>${opt.seg}</span><span class="tab-mult">×${opt.mult}</span>`;
    btn.title = `Pre-fill "${opt.seg}" (${opt.name} ×${opt.mult}) [Key ${i + 1}]`;
    btn.addEventListener('click', () => handlers.onSelectTail(opt.seg));
    dom.tailTabs.appendChild(btn);
  });

  // Feedback banner
  let bannerTone = draftEval.tone;
  let bannerText = draftEval.message;
  if (state.hint && !state.draft) {
    bannerTone = 'aiming';
    bannerText = `Hint: ${state.hint.text}`;
  } else if (state.feedback && !state.draft) {
    bannerTone = state.feedback.tone;
    bannerText = state.feedback.text;
  }
  dom.feedbackBar.className = `feedback-bar tone-${bannerTone}`;
  dom.feedbackBar.textContent = bannerText;

  // Draft readout box
  dom.draftBox.innerHTML = '';
  if (!state.draft) {
    dom.draftBox.appendChild(el('span', 'draft-placeholder', 'Type or click keys…'));
  } else {
    const o = draftEval.overlap;
    const c = draftEval.closeOverlap;
    for (let i = 0; i < state.draft.length; i++) {
      const sp = el('span', '', state.draft[i]);
      if (c > 0 && i >= state.draft.length - c) sp.classList.add('draft-close');
      else if (o > 0 && i < o) sp.classList.add('draft-joint');
      dom.draftBox.appendChild(sp);
    }
  }

  // Action buttons
  dom.btnSubmit.disabled = state.finished || !draftEval.canSubmit;
  dom.btnUndo.disabled = state.planks.length === 0;
  dom.btnClear.disabled = state.finished || state.draft.length === 0;
  dom.btnHint.disabled = state.finished;

  const showLock = !state.finished && activeCloseDepth > 0;
  dom.btnLock.classList.toggle('hidden', !showLock);
  if (showLock) {
    dom.btnLock.innerHTML = `Lock Bridge (+${closingBonus(activeCloseDepth)}) <kbd>Tab</kbd>`;
  }

  // Highlight inlay letters on keyboard
  for (const keyEl of dom.keyboard.querySelectorAll('.kb-key')) {
    const k = keyEl.dataset.key;
    keyEl.classList.toggle('kb-inlay', Boolean(k && k.length === 1 && inlaySet.has(k)));
  }

  // Overlays visibility
  dom.rulesOverlay.classList.toggle('hidden', !state.showRules);
  dom.endOverlay.classList.toggle('hidden', !state.finished);

  if (state.finished) {
    renderEndCertificate(state, summary, dom);
  }
}

function renderEndCertificate(state, summary, dom) {
  const bp = state.blueprint;
  dom.endKicker.textContent = `BLUEPRINT ${bp.numeral} · ${bp.title.toUpperCase()} COMPLETE`;
  dom.endHeading.textContent = rankTitle(summary.stars, summary.maxDepth);

  dom.endStars.innerHTML = '';
  for (let i = 1; i <= 3; i++) {
    const st = el('span', i <= summary.stars ? 'star-glyph lit' : 'star-glyph', '★');
    dom.endStars.appendChild(st);
  }

  const folio = getSessionStats(state.store);
  dom.endSubstats.innerHTML = '';
  dom.endSubstats.appendChild(el('span', 'substat-pill', `Longest Joint: ${summary.maxDepth}L ${jointTier(summary.maxDepth).name}`));
  dom.endSubstats.appendChild(el('span', 'substat-pill', `Planks Used: ${state.planks.length} / ${bp.maxPlanks}`));
  dom.endSubstats.appendChild(el('span', 'substat-pill', `Folio Stars: ★ ${folio.totalStars} / ${folio.maxStars}`));

  // Bridge chain recap
  dom.endBridgeRecap.innerHTML = '';
  dom.endBridgeRecap.appendChild(el('span', 'recap-word recap-anchor', bp.start));
  for (const p of state.planks) {
    dom.endBridgeRecap.appendChild(el('span', 'recap-joint', `${p.word.slice(0, p.overlap)} ×${p.tier.mult}`));
    dom.endBridgeRecap.appendChild(el('span', 'recap-word', p.word));
  }
  const closeSeg = bp.end.slice(0, state.closeOverlap);
  dom.endBridgeRecap.appendChild(el('span', 'recap-joint recap-close', `${closeSeg} +${summary.closeScore}`));
  dom.endBridgeRecap.appendChild(el('span', 'recap-word recap-anchor', bp.end));

  // Score ledger
  const inlays = collectedInlays(state);
  const hitLetters = inlays.filter((i) => i.hit).map((i) => i.letter).join(' · ') || 'None';
  const rows = [
    [`Plank Joinery (${state.planks.length} planks, ${summary.deepJoints} deep joints)`, `+${summary.plankScore}`],
    [`Brass Inlays (${summary.inlayCount} / 3: ${hitLetters})`, `+${summary.inlayScore}`],
    [`Closing Keystone ("${closeSeg}" · ${jointTier(state.closeOverlap).name})`, `+${summary.closeScore}`],
  ];
  if (summary.unusedPlanks > 0) {
    rows.push([`Lean Timber Bonus (${summary.unusedPlanks} unused plank${summary.unusedPlanks === 1 ? '' : 's'})`, `+${summary.leanScore}`]);
  }

  dom.endLedger.innerHTML = '';
  for (const [label, val] of rows) {
    dom.endLedger.appendChild(el('div', '', label));
    dom.endLedger.appendChild(el('div', 'ledger-val', val));
  }
  dom.endLedger.appendChild(el('div', 'ledger-total', 'Total Craft Score'));
  dom.endLedger.appendChild(el('div', 'ledger-total ledger-val', `${summary.total} pts`));
}

export function renderBlueprintPicker(state, dom, onSelect) {
  const folio = getSessionStats(state.store);
  if (dom.pickerProgress) {
    dom.pickerProgress.textContent = `Completed ${folio.completed} / ${folio.totalBlueprints} blueprints · ★ ${folio.totalStars} / ${folio.maxStars} stars`;
  }
  dom.pickerGrid.innerHTML = '';
  BLUEPRINTS.forEach((bp, idx) => {
    const rec = state.store.records.get(bp.id);
    const card = el('button', idx === state.blueprintIndex ? 'bp-card current' : 'bp-card');
    card.type = 'button';

    const head = el('div', 'bp-card-head');
    head.appendChild(el('span', '', `${bp.numeral}. ${bp.title}`));
    head.appendChild(el('span', '', rec ? '★'.repeat(rec.stars) : '☆☆☆'));

    const pair = el('div', 'bp-card-pair', `${bp.start} ⟶ ${bp.end}`);
    const meta = el('div', 'bp-card-meta');
    meta.appendChild(el('span', '', `${bp.difficulty} · Inlays ${bp.inlays.join('/')}`));
    meta.appendChild(el('span', '', rec ? `Best ${rec.score}` : `3★ ${bp.stars[2]}`));

    card.appendChild(head);
    card.appendChild(pair);
    card.appendChild(meta);
    card.addEventListener('click', () => onSelect(idx));
    dom.pickerGrid.appendChild(card);
  });
}
