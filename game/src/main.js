// Entry point for DOVETAIL: initializes state, `?shot=` staging, keyboard + mouse controls, and audio.

import {
  activeTailWord,
  applyShotPreset,
  computeHint,
  createRoundState,
  createSessionStore,
  currentCloseOverlap,
  lockBridge,
  submitDraft,
  tailOptions,
  undoPlank,
} from './engine.js';
import { buildKeyboard, renderBlueprintPicker, renderGame } from './render.js';
import {
  playHint,
  playKey,
  playLockBridge,
  playReject,
  playSelectTail,
  playSnap,
  playUndo,
  toggleMute,
} from './audio.js';

const dom = {
  bpTitle: document.getElementById('bp-title'),
  bpDiff: document.getElementById('bp-diff'),
  hudScore: document.getElementById('hud-score'),
  hudPlanks: document.getElementById('hud-planks'),
  hudInlays: document.getElementById('hud-inlays'),
  boardStartWord: document.getElementById('board-start-word'),
  boardEndWord: document.getElementById('board-end-word'),
  starTrack: document.getElementById('star-track'),
  bridgeStage: document.getElementById('bridge-stage'),
  endSocketsBar: document.getElementById('end-sockets-bar'),
  tailTabs: document.getElementById('tail-tabs'),
  feedbackBar: document.getElementById('feedback-bar'),
  draftBox: document.getElementById('draft-box'),
  keyboard: document.getElementById('keyboard'),
  btnPrevBp: document.getElementById('btn-prev-bp'),
  btnNextBp: document.getElementById('btn-next-bp'),
  btnBpMenu: document.getElementById('btn-bp-menu'),
  btnRules: document.getElementById('btn-rules'),
  btnSound: document.getElementById('btn-sound'),
  btnSubmit: document.getElementById('btn-submit'),
  btnLock: document.getElementById('btn-lock'),
  btnUndo: document.getElementById('btn-undo'),
  btnClear: document.getElementById('btn-clear'),
  btnHint: document.getElementById('btn-hint'),
  btnStartPlay: document.getElementById('btn-start-play'),
  btnNextRound: document.getElementById('btn-next-round'),
  btnReplayRound: document.getElementById('btn-replay-round'),
  btnInspectBoard: document.getElementById('btn-inspect-board'),
  btnClosePicker: document.getElementById('btn-close-picker'),
  rulesOverlay: document.getElementById('rules-overlay'),
  endOverlay: document.getElementById('end-overlay'),
  endKicker: document.getElementById('end-kicker'),
  endHeading: document.getElementById('end-heading'),
  endStars: document.getElementById('end-stars'),
  endSubstats: document.getElementById('end-substats'),
  endBridgeRecap: document.getElementById('end-bridge-recap'),
  endLedger: document.getElementById('end-ledger'),
  pickerOverlay: document.getElementById('picker-overlay'),
  pickerProgress: document.getElementById('picker-progress'),
  pickerGrid: document.getElementById('picker-grid'),
};

const store = createSessionStore();
const params = new URLSearchParams(window.location.search);
const shotParam = params.get('shot');

let state = shotParam
  ? (applyShotPreset(shotParam, store) ?? createRoundState(0, store, { showRules: true }))
  : createRoundState(0, store, { showRules: true });

let pickerOpen = false;

function refresh() {
  renderGame(state, dom, handlers);
  dom.pickerOverlay.classList.toggle('hidden', !pickerOpen);
  if (pickerOpen) {
    renderBlueprintPicker(state, dom, (idx) => {
      pickerOpen = false;
      state = createRoundState(idx, store, { showRules: false });
      playKey();
      refresh();
    });
  }
}

function appendLetter(letter) {
  if (state.showRules || state.finished || pickerOpen) return;
  if (state.draft.length >= 9) return;
  state.draft += letter.toUpperCase();
  state.feedback = null;
  playKey();
  refresh();
}

function removeLetter() {
  if (state.showRules || state.finished || pickerOpen) return;
  if (state.draft.length === 0) return;
  state.draft = state.draft.slice(0, -1);
  state.feedback = null;
  playUndo();
  refresh();
}

function clearDraft() {
  if (state.finished || state.draft.length === 0) return;
  state.draft = '';
  state.feedback = null;
  playUndo();
  refresh();
}

function selectTail(seg) {
  if (state.showRules || state.finished || pickerOpen) return;
  state.draft = seg;
  state.feedback = null;
  playSelectTail();
  refresh();
}

function handleSubmit() {
  if (state.showRules || state.finished || pickerOpen) return;
  const res = submitDraft(state);
  if (res.ok) {
    if (res.autoClosed) playLockBridge();
    else playSnap(res.plank.overlap);
  } else {
    playReject();
  }
  refresh();
}

function handleLock() {
  if (state.showRules || state.finished || pickerOpen) return;
  const res = lockBridge(state);
  if (res.ok) playLockBridge();
  else playReject();
  refresh();
}

function handleUndo() {
  if (state.showRules || pickerOpen) return;
  if (undoPlank(state)) {
    playUndo();
    refresh();
  }
}

function handleHint() {
  if (state.showRules || state.finished || pickerOpen) return;
  computeHint(state);
  playHint();
  refresh();
}

function switchBlueprint(delta) {
  pickerOpen = false;
  state = createRoundState(state.blueprintIndex + delta, store, { showRules: false });
  playKey();
  refresh();
}

const handlers = {
  onLetter: appendLetter,
  onBackspace: removeLetter,
  onSubmit: handleSubmit,
  onSelectTail: selectTail,
};

buildKeyboard(dom.keyboard, handlers);

// Button listeners
dom.btnSubmit.addEventListener('click', handleSubmit);
dom.btnLock.addEventListener('click', handleLock);
dom.btnUndo.addEventListener('click', handleUndo);
dom.btnClear.addEventListener('click', clearDraft);
dom.btnHint.addEventListener('click', handleHint);

dom.btnRules.addEventListener('click', () => {
  pickerOpen = false;
  state.showRules = !state.showRules;
  playKey();
  refresh();
});

dom.btnStartPlay.addEventListener('click', () => {
  state.showRules = false;
  playSnap(2);
  refresh();
});

dom.btnSound.addEventListener('click', () => {
  toggleMute();
  refresh();
});

dom.btnPrevBp.addEventListener('click', () => switchBlueprint(-1));
dom.btnNextBp.addEventListener('click', () => switchBlueprint(1));

dom.btnBpMenu.addEventListener('click', () => {
  state.showRules = false;
  pickerOpen = !pickerOpen;
  playKey();
  refresh();
});

dom.btnClosePicker.addEventListener('click', () => {
  pickerOpen = false;
  refresh();
});

dom.rulesOverlay.addEventListener('click', (ev) => {
  if (ev.target === dom.rulesOverlay) {
    state.showRules = false;
    refresh();
  }
});

dom.pickerOverlay.addEventListener('click', (ev) => {
  if (ev.target === dom.pickerOverlay) {
    pickerOpen = false;
    refresh();
  }
});

dom.btnNextRound.addEventListener('click', () => switchBlueprint(1));
dom.btnReplayRound.addEventListener('click', () => {
  state = createRoundState(state.blueprintIndex, store, { showRules: false });
  playKey();
  refresh();
});
dom.btnInspectBoard.addEventListener('click', () => {
  undoPlank(state);
  playUndo();
  refresh();
});

// Physical keyboard controls
window.addEventListener('keydown', (ev) => {
  if (ev.metaKey || ev.altKey) return;

  if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'z') {
    ev.preventDefault();
    handleUndo();
    return;
  }
  if (ev.ctrlKey) return;

  if (pickerOpen) {
    if (ev.key === 'Escape') {
      pickerOpen = false;
      refresh();
    }
    return;
  }

  if (state.showRules) {
    if (ev.key === 'Enter' || ev.key === ' ' || ev.key === 'Escape') {
      ev.preventDefault();
      state.showRules = false;
      playSnap(2);
      refresh();
    }
    return;
  }

  if (state.finished) {
    if (ev.key === 'Enter') {
      ev.preventDefault();
      switchBlueprint(1);
    } else if (ev.key === 'Escape') {
      ev.preventDefault();
      undoPlank(state);
      refresh();
    }
    return;
  }

  if (ev.key === 'Tab') {
    if (currentCloseOverlap(state) > 0) {
      ev.preventDefault();
      handleLock();
    }
    return;
  }

  if (ev.key === 'Enter') {
    ev.preventDefault();
    handleSubmit();
    return;
  }

  if (ev.key === 'Backspace') {
    ev.preventDefault();
    removeLetter();
    return;
  }

  if (ev.key === 'Escape') {
    ev.preventDefault();
    clearDraft();
    return;
  }

  if (ev.key === '1' || ev.key === '2' || ev.key === '3') {
    const idx = Number(ev.key) - 1;
    const opts = tailOptions(activeTailWord(state));
    if (opts[idx]) {
      ev.preventDefault();
      selectTail(opts[idx].seg);
    }
    return;
  }

  if (/^[a-zA-Z]$/.test(ev.key)) {
    const ch = ev.key.toUpperCase();
    if (state.draft.length === 0 && ch === 'H' && !activeTailWord(state).endsWith('H')) {
      ev.preventDefault();
      handleHint();
      return;
    }
    if (state.draft.length === 0 && ch === 'U' && state.planks.length > 0 && !activeTailWord(state).endsWith('U')) {
      ev.preventDefault();
      handleUndo();
      return;
    }
    ev.preventDefault();
    appendLetter(ch);
  }
});

window.addEventListener('resize', refresh);

// Initial paint
refresh();
