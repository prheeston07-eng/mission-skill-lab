const $ = (selector) => document.querySelector(selector);
const STORAGE_KEY = 'extreme-athlete-lab-progress-v1';
const form = $('#builder');
const track = $('#track');
const result = $('#result');
const skillFields = $('#skillFields');
const jumpFields = $('#jumpFields');

const skillPlans = {
  'front lever': { type: 'pull', warm: 'Scapular depression, active hangs, and hollow-body preparation', base: 'Tuck front-lever holds with a clean shoulder position', support: 'Rows or tuck lever raises without losing the body line', cue: 'Keep elbows locked; shorten the lever if your hips sag.' },
  'one-arm pull-up': { type: 'pull', warm: 'Wrist, elbow, and shoulder prep plus easy strict pull-ups', base: 'Archer pulls or band-assisted one-arm pulls with smooth control', support: 'Scapular pulls and submaximal strict pull-ups', cue: 'Use low effort and low reps. Skip painful eccentrics; tendon loading needs patience.' },
  'bar muscle-up': { type: 'pull', warm: 'Scapular pulls, strict pull-ups, and straight-bar support', base: 'High chest-to-bar pulls plus low-bar transition practice', support: 'Straight-bar dips and hollow-to-arch control', cue: 'Build pull height and transition control before attempting repeated full reps.' },
  'back lever': { type: 'pull', warm: 'Wrist prep, shoulder extension mobility, and controlled support', base: 'Tuck back-lever holds only in a comfortable shoulder range', support: 'Scapular control and safe skin-the-cat transitions', cue: 'Do not force shoulder range. Use a safe exit and stop for joint pain.' },
  'planche': { type: 'push', warm: 'Wrist preparation, scapular push-ups, and plank protraction', base: 'Planche leans or frog/tuck planche holds', support: 'Pseudo-planche push-ups or tuck support lifts', cue: 'Keep elbows locked and shoulders forward; use a shorter lean when form changes.' },
  '90-degree push-up': { type: 'push', warm: 'Wrist prep, wall handstand line, and pike-push-up warm-up', base: 'Feet-assisted negative to a padded target or partial-range press', support: 'Wall handstand push-ups and planche-lean strength', cue: 'Use a padded, open area and a safe way to exit each attempt.' },
  'handstand push-up': { type: 'push', warm: 'Wrist preparation, wall walks, and chest-to-wall line drills', base: 'Elevated pike push-ups or controlled wall handstand push-up range', support: 'Shoulder taps or a manageable handstand hold', cue: 'Increase range before adding deficit; keep a controlled exit.' },
  'one-arm push-up': { type: 'push', warm: 'Scapular push-ups, trunk bracing, and easy push-ups', base: 'Archer or elevated one-arm push-ups', support: 'Strict push-ups with a slow controlled lower', cue: 'Keep hips and shoulders square; lower the hand support when reps stay clean.' },
  'one-arm handstand': { type: 'balance', warm: 'Wrist prep, wall-facing holds, and controlled shoulder shifts', base: 'Freestanding handstand line and supported weight shifts', support: 'Finger-pressure drills and safe cartwheel-style exits', cue: 'Treat balance as technical practice, not a fatigue test; use padding and a spotter.' },
  'human flag': { type: 'balance', warm: 'Shoulder prep, side-plank bracing, and active hangs', base: 'Vertical flag support or tuck flag with a secure grip', support: 'Side planks and controlled pulling/pressing', cue: 'Use a stable structure and stop if the shoulder or wrist hurts.' },
  'L-sit to V-sit': { type: 'core', warm: 'Wrist support prep, compression lifts, and hollow-body holds', base: 'Tuck support lifts or one-leg L-sit holds', support: 'Seated pike compression lifts', cue: 'Keep shoulders depressed and build compression gradually.' },
  'elbow lever': { type: 'balance', warm: 'Wrist prep, plank support, and gentle tripod balance', base: 'Knee-supported or tuck elbow-lever holds', support: 'Hollow-body control and scapular protraction', cue: 'Practice on a padded surface; keep the exit simple and controlled.' }
};

const milestones = {
  'front lever': ['Active hang and scapular pull controlled', 'Tuck hold for 8–10 seconds', 'Advanced tuck or one-leg hold for 5–8 seconds', 'Straddle hold with level hips', 'Full front lever hold'],
  'one-arm pull-up': ['8 strict full-range pull-ups with no swing', 'Controlled archer pull-ups on both sides', 'Band or towel-assisted one-arm reps', 'Pain-free controlled partial reps', 'Full-range one-arm pull-up'],
  'bar muscle-up': ['10 strict pull-ups and 10 straight-bar dips', 'High chest-to-bar pull-ups', 'Controlled low-bar transition drills', 'Smooth assisted muscle-up singles', 'Strict muscle-up without a large kip'],
  'back lever': ['Pain-free skin-the-cat with safe exit', 'Tuck back lever for 8 seconds', 'Advanced tuck or one-leg hold', 'Straddle hold with level hips', 'Full back lever hold'],
  'planche': ['Wrist prep and planche lean with protraction', 'Frog stand or tuck planche for 8 seconds', 'Advanced tuck hold for 5 seconds', 'Straddle planche hold', 'Full planche hold'],
  '90-degree push-up': ['Stable wall handstand and pike-push-up base', 'Controlled wall handstand push-up range', 'Feet-assisted 90-degree negative to pad', 'Partial 90-degree rep with clean control', 'Full-range 90-degree push-up'],
  'handstand push-up': ['Chest-to-wall handstand hold for 30 seconds', 'Elevated pike push-up through full range', 'Controlled partial wall HSPU', 'Full-range wall HSPU', 'Freestanding HSPU or controlled deficit rep'],
  'one-arm push-up': ['20 strict push-ups with a rigid body line', 'Controlled archer push-ups each side', 'Elevated one-arm push-up each side', 'Floor negative with square hips', 'Full-range floor one-arm push-up'],
  'one-arm handstand': ['Chest-to-wall line for 30 seconds', 'Freestanding hold with safe exit', 'Wall-supported weight shifts', 'Brief fingertip-assisted one-arm balance', 'One-arm handstand balance'],
  'human flag': ['Side-plank hold for 30 seconds each side', 'Secure vertical flag support', 'Tuck flag hold', 'One-leg then straddle flag', 'Full human flag hold'],
  'L-sit to V-sit': ['Active support hold for 20 seconds', 'Tuck support lifts', 'One-leg L-sit each side', 'Full L-sit for 10 seconds', 'V-sit hold with controlled compression'],
  'elbow lever': ['Comfortable wrist prep and tripod balance', 'Knee-supported lever balance', 'Tuck elbow lever for 8 seconds', 'One-leg lever hold', 'Full elbow lever hold'],
  '40-inch vertical': ['Record a baseline with the same test method', 'Demonstrate quiet, balanced landing on submaximal jumps', 'Complete two low-volume jump sessions with full recovery', 'Retest best of three under the same conditions', 'Reach a verified 40-inch result (ambitious, not guaranteed)']
};

track.addEventListener('change', () => {
  const jumping = track.value === 'jump';
  skillFields.hidden = jumping;
  jumpFields.hidden = !jumping;
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const minutes = Number($('#time').value);
  const equipment = $('#equipment').value;
  let title;
  let blocks;
  let note;

  if (track.value === 'skill') {
    const skill = $('#skill').value;
    const level = $('#level').value;
    const plan = skillPlans[skill];
    const reps = level === 'foundation' ? '3–4 rounds' : level === 'building' ? '4 rounds' : '4–5 rounds';
    const dose = level === 'foundation' ? '5–8 seconds or 2–3 controlled reps' : level === 'building' ? '6–10 seconds or 3–4 controlled reps' : '3–6 seconds or 1–3 high-quality reps';
    title = `${skill.replace(/\b\w/g, (letter) => letter.toUpperCase())} · ${level} practice`;
    blocks = [
      `Warm-up: ${plan.warm}.`,
      `Skill practice: ${reps} of ${dose} on your hardest repeatable ${plan.type} variation. Rest 2–3 minutes; stop before shape breaks.`,
      `Strength support: 3 sets of ${plan.support.toLowerCase()}. Keep 2–3 good reps in reserve.`,
      `Technique cue: ${plan.cue}`
    ];
    if (equipment === 'minimal' && ['front lever', 'one-arm pull-up', 'bar muscle-up', 'back lever'].includes(skill)) {
      blocks[1] = 'Skill practice: if you do not have a secure bar or rings, use floor-based bodyline and scapular preparation today. Do not improvise an unsafe anchor.';
    }
    note = 'This is a sample session, not a guaranteed fastest route. Repeat the same progression until you can show clean, stable reps across sessions.';
  } else {
    const squat = Number($('#squat').value);
    const experience = $('#jumpLevel').value;
    const vertical = $('#vertical').value;
    if (!Number.isFinite(squat) || squat < 2) {
      result.innerHTML = '<p class="eyebrow">ENTRY CHECK</p><h2>Build the base first.</h2><p>This advanced track is intended for athletes who already back squat at least 2× bodyweight. Your entry is below that threshold. Develop strength and basic landing skill before high-intensity plyometrics.</p><p class="mb-0">A squat number does not confirm readiness; consider qualified coaching.</p>';
      return;
    }
    title = 'Vertical jump · low-volume power practice';
    blocks = experience === 'base'
      ? ['Warm-up: 8–10 minutes of mobility and progressive easy jumps.', 'Landing skill: snap-downs, 3 × 3; pause and reset between reps.', 'Jump practice: countermovement jumps, 4 × 2 at crisp submaximal-to-high effort; rest 2–3 minutes.', 'Cool down and record jump quality; end if height or landing control falls.']
      : ['Warm-up: 10 minutes, from easy skips to progressive jumps.', 'Approach jumps: 4 × 2 high-quality attempts; rest 2–3 minutes between sets.', 'Pogo jumps or low bounds: 3 × 4–6 contacts only if landings stay quiet and controlled.', 'Cool down and record the best consistent test; stop if jump height or landing quality drops.'];
    note = `Squat entry: ${squat}× bodyweight.${vertical ? ` Reported vertical: ${vertical} inches.` : ''} Begin with one or two weekly sessions separated by at least 48 hours. Count sports practices as jump load; a 40-inch jump is never guaranteed.`;
  }

  if (minutes <= 20) blocks = blocks.slice(0, 2);
  else if (minutes <= 35) blocks = blocks.slice(0, 3);
  result.innerHTML = `<p class="eyebrow">YOUR SESSION · ${minutes} MIN</p><h2>${title}</h2><ol>${blocks.map((block) => `<li class="mb-2">${block}</li>`).join('')}</ol><p>${note}</p><p class="mb-0 text-secondary">Log the variation and quality. Stop if pain, loss of control, or unusual fatigue appears.</p>`;
});

function emptyStore() { return { milestones: {}, logs: [] }; }
function readStore() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (!parsed || typeof parsed !== 'object') return emptyStore();
    return { milestones: parsed.milestones && typeof parsed.milestones === 'object' ? parsed.milestones : {}, logs: Array.isArray(parsed.logs) ? parsed.logs : [] };
  } catch { return emptyStore(); }
}
function writeStore(data) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); return true; }
  catch { return false; }
}
function selectedTarget() { return $('#trackerTarget').value; }
function renderMilestones() {
  const target = selectedTarget();
  const list = $('#milestoneList');
  const data = readStore();
  const checked = new Set(Array.isArray(data.milestones[target]) ? data.milestones[target] : []);
  list.replaceChildren();
  (milestones[target] || []).forEach((label, index) => {
    const wrapper = document.createElement('label');
    wrapper.className = 'milestone-item';
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = checked.has(index);
    checkbox.addEventListener('change', () => {
      const latest = readStore();
      const current = new Set(Array.isArray(latest.milestones[target]) ? latest.milestones[target] : []);
      checkbox.checked ? current.add(index) : current.delete(index);
      latest.milestones[target] = [...current].sort((a, b) => a - b);
      const saved = writeStore(latest);
      $('#trackerStatus').textContent = saved ? 'Milestone saved on this browser.' : 'Browser storage is full; export or clear entries to continue.';
      renderMilestones();
    });
    const text = document.createElement('span');
    text.textContent = label;
    wrapper.append(checkbox, text);
    list.append(wrapper);
  });
  const complete = checked.size;
  const total = (milestones[target] || []).length;
  $('#milestoneCount').textContent = `${complete} / ${total}`;
  $('#milestoneBar').style.width = `${total ? Math.round((complete / total) * 100) : 0}%`;
  renderHistory();
}
function renderHistory() {
  const target = selectedTarget();
  const data = readStore();
  const entries = data.logs.filter((entry) => entry.target === target).sort((a, b) => b.date.localeCompare(a.date) || b.created - a.created);
  const best = entries[0];
  const bestPanel = $('#bestResult');
  bestPanel.replaceChildren();
  const eyebrow = document.createElement('p'); eyebrow.className = 'eyebrow'; eyebrow.textContent = 'LATEST RESULT';
  const summary = document.createElement('p'); summary.className = 'mb-0';
  summary.textContent = best ? `${best.result} · ${best.date}` : 'No result logged yet for this goal.';
  bestPanel.append(eyebrow, summary);

  const list = $('#logList');
  list.replaceChildren();
  const recent = data.logs.slice().sort((a, b) => b.date.localeCompare(a.date) || b.created - a.created).slice(0, 20);
  if (!recent.length) {
    const empty = document.createElement('p'); empty.className = 'text-secondary mb-0'; empty.textContent = 'Your saved sessions and tests will appear here.'; list.append(empty); return;
  }
  recent.forEach((entry) => {
    const card = document.createElement('article'); card.className = 'log-entry';
    const heading = document.createElement('div'); heading.className = 'd-flex flex-wrap justify-content-between gap-1';
    const targetText = document.createElement('strong'); targetText.textContent = entry.target;
    const date = document.createElement('time'); date.dateTime = entry.date; date.textContent = entry.date;
    heading.append(targetText, date);
    const resultText = document.createElement('p'); resultText.className = 'mb-1'; resultText.textContent = entry.result;
    card.append(heading, resultText);
    if (entry.notes) { const notes = document.createElement('p'); notes.className = 'small text-secondary mb-0'; notes.textContent = entry.notes; card.append(notes); }
    list.append(card);
  });
}

$('#trackerTarget').addEventListener('change', renderMilestones);
$('#logForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const data = readStore();
  data.logs.push({ target: selectedTarget(), date: $('#logDate').value, result: $('#logResult').value.trim(), notes: $('#logNotes').value.trim(), created: Date.now() });
  const saved = writeStore(data);
  if (!saved) { $('#trackerStatus').textContent = 'Could not save. Export or clear tracker entries to free browser storage.'; return; }
  $('#logResult').value = '';
  $('#logNotes').value = '';
  $('#trackerStatus').textContent = 'Entry saved on this browser.';
  renderHistory();
});
$('#exportLog').addEventListener('click', () => {
  const data = readStore();
  const escapeCsv = (value) => `"${String(value ?? '').replaceAll('"', '""')}"`;
  const rows = [['date', 'goal', 'result', 'notes'], ...data.logs.map((entry) => [entry.date, entry.target, entry.result, entry.notes])];
  const csv = rows.map((row) => row.map(escapeCsv).join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a'); link.href = url; link.download = 'extreme-athlete-laboratory-training-log.csv'; link.click(); URL.revokeObjectURL(url);
});
$('#clearLog').addEventListener('click', () => {
  if (!window.confirm('Clear all locally saved milestones and training entries? Export a CSV first if you want a backup.')) return;
  localStorage.removeItem(STORAGE_KEY);
  $('#trackerStatus').textContent = 'Local tracker cleared.';
  renderMilestones();
});
$('#logDate').value = new Date().toISOString().slice(0, 10);
renderMilestones();
