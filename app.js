// ---- Constants ----

// Each entry: [variants, conjugation index in original 6-element arrays]
const PRONOUN_GROUPS = [
  [['yo'], 0],
  [['tú'], 1],
  [['él', 'ella', 'usted'], 2],
  [['nosotros'], 3],
  [['ellos', 'ellas', 'ustedes'], 5]
];

const TENSE_LABELS = {
  presente:       'presente',
  preterito:      'pretérito',
  imperfecto:     'imperfecto',
  futuro:         'futuro simple',
  condicional:    'condicional simple',
  subjuntivo:     'presente de subjuntivo',
  participio:     'participio',
  subjuntivo_imp: 'imperfecto de subjuntivo'
};

// ---- DOM ----

const setupScreen   = document.getElementById('setup');
const practiceScreen = document.getElementById('practice');
const startBtn       = document.getElementById('startBtn');
const backBtn        = document.getElementById('backBtn');
const card           = document.getElementById('card');
const promptEl       = document.getElementById('prompt');
const answerEl       = document.getElementById('answer');
const showPromptBtn  = document.getElementById('showPromptBtn');
const mainBtn        = document.getElementById('mainBtn');
const repeatBtn      = document.getElementById('repeatBtn');

let currentAnswer = '';
let currentPromptText = '';
let currentSpeechText = '';
let revealed = false;

// ---- Helpers ----

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function checkedValues(name) {
  return [...document.querySelectorAll(`input[name="${name}"]:checked`)].map(cb => cb.value);
}

let spanishVoice = null;

function initVoice() {
  const voices = speechSynthesis.getVoices();
  // Prefer: Paulina (macOS Mexican), Monica (macOS Castilian), Jorge, any es-MX, any es-*
  const preferred = ['Paulina'];
  for (const name of preferred) {
    const v = voices.find(v => v.name.includes(name) && v.lang.startsWith('es'));
    if (v) { spanishVoice = v; return; }
  }
  spanishVoice = voices.find(v => v.lang.startsWith('es-MX'))
    || voices.find(v => v.lang.startsWith('es'))
    || null;
}

speechSynthesis.onvoiceschanged = initVoice;
initVoice();

function speak(text) {
  speechSynthesis.cancel();
  const utt = new SpeechSynthesisUtterance(text);
  utt.lang = 'es-ES';
  utt.rate = 0.9;
  if (spanishVoice) utt.voice = spanishVoice;
  speechSynthesis.speak(utt);
}

// ---- Screen navigation ----

function goToPractice() {
  const tenses = checkedValues('tense');
  const types  = checkedValues('type');

  if (tenses.length === 0 || types.length === 0) {
    alert('Select at least one tense and one verb type.');
    return;
  }

  setupScreen.classList.add('hidden');
  practiceScreen.classList.remove('hidden');
  nextCard();
}

function goToSetup() {
  speechSynthesis.cancel();
  practiceScreen.classList.add('hidden');
  setupScreen.classList.remove('hidden');
}

// ---- Card logic ----

function nextCard() {
  const tenses = checkedValues('tense');
  const types  = checkedValues('type');
  const pool   = VERBS.filter(v => types.includes(v.type));

  const tense      = pick(tenses);
  const verb       = pick(pool);
  const tenseLabel = TENSE_LABELS[tense];

  if (tense === 'participio') {
    currentAnswer     = verb.conjugations[tense][0];
    currentPromptText = `${tenseLabel} \u2014 ${verb.infinitive}`;
    currentSpeechText = `${tenseLabel}, ${verb.infinitive}`;
  } else {
    const group   = pick(PRONOUN_GROUPS);
    const pronoun = pick(group[0]);
    const conjIdx = group[1];
    currentAnswer     = verb.conjugations[tense][conjIdx];
    currentPromptText = `${pronoun} \u2014 ${tenseLabel} \u2014 ${verb.infinitive}`;
    currentSpeechText = `${pronoun}, ${tenseLabel}, ${verb.infinitive}`;
  }

  // Reset card to audio-only state
  promptEl.textContent = 'Listen carefully\u2026';
  promptEl.className   = 'hidden-text';
  answerEl.textContent = '';
  revealed = false;
  mainBtn.textContent    = 'Reveal Answer';
  showPromptBtn.disabled = false;

  speak(currentSpeechText);
}

// ---- Events ----

startBtn.addEventListener('click', goToPractice);
backBtn.addEventListener('click', goToSetup);
repeatBtn.addEventListener('click', () => speak(currentSpeechText));

showPromptBtn.addEventListener('click', () => {
  promptEl.textContent = currentPromptText;
  promptEl.className   = 'revealed';
  showPromptBtn.disabled = true;
});

document.addEventListener('keydown', (e) => {
  if (e.code === 'Space' && !practiceScreen.classList.contains('hidden')) {
    e.preventDefault();
    mainBtn.click();
  }
});

mainBtn.addEventListener('click', () => {
  if (!revealed) {
    // First click: reveal the answer
    answerEl.textContent = currentAnswer;
    promptEl.textContent = currentPromptText;
    promptEl.className   = 'revealed';
    showPromptBtn.disabled = true;
    revealed = true;
    mainBtn.textContent = 'Next';
  } else {
    // Second click: advance to next card
    nextCard();
  }
});
