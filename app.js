const $ = (selector) => document.querySelector(selector);
const STORAGE_KEY = 'extreme-athlete-lab-progress-v1';
const form = $('#builderForm');
const track = $('#track');
const result = $('#result');
const skillFields = $('#skillFields');
const jumpFields = $('#jumpFields');

// These are conservative starter templates, not individualized prescriptions.
// Each goal gets its own transfer drills, effort, and pass criteria.
const skillPlans = {
  'front lever': { warm: 'Active hangs, scapular depressions, hollow-body holds', dose: 'A: tuck/one-leg/straddle front-lever holds, 5 × 6–10 sec, 2–3 min rest. B: weighted or strict pull-ups, 4 × 3–5, plus hollow-body work. C: easier lever holds, 4 × 5–8 sec, then front-lever rows 3 × 3–5.', progression: 'Use the hardest shape you can keep with locked elbows, depressed shoulders, and level hips. Advance only after all A sets reach 8–10 clean seconds on two sessions; change one lever variable, then rebuild hold time.' },
  'one-arm pull-up': { warm: 'Easy strict pulls, scapular depressions, forearm and elbow preparation', dose: 'A: strict pull-ups (add load only if appropriate), 4 × 3–5 leaving 2 reps in reserve. B: archer or band-assisted one-arm pulls, 3–4 × 2–4/side, 2–3 min rest. C: easy scapular pulls 2 × 6 and assisted technique reps at about half the B volume.', progression: 'Match range and assistance on both sides. Reduce assistance only after every rep is smooth and pain-free in two sessions. Avoid repeated maximal negatives; stop for elbow or shoulder pain.' },
  'bar muscle-up': { warm: 'Scapular pulls, strict pull-ups, straight-bar support, wrist prep', dose: 'A: high chest-to-bar pulls, 5 × 2–3. B: low-bar or band-assisted transition, 4 × 2–3, then straight-bar dips 4 × 4–6. C: assisted muscle-up singles, 5–8 total with full rest; stop when pull height or transition slows.', progression: 'Build strict pull-ups, high pull height, a stable straight-bar support and controlled dips first. Reduce assistance only when the transition stays smooth without a larger kip.' },
  'back lever': { warm: 'Wrist prep, gentle shoulder-extension mobility, support holds', dose: 'A: tuck or band-assisted back-lever holds, 4 × 5–8 sec. B: controlled skin-the-cat range, 3 × 2–4, plus scapular strength 3 × 6–8. C: easier lever holds, 3 × 5–8 sec; rest 2–3 min.', progression: 'Move deeper only in a comfortable shoulder range and with a controlled exit. Advance after four even holds with locked elbows and no discomfort; do not force end-range extension.' },
  'planche': { warm: 'Wrist loading progression, scapular push-ups, plank protraction', dose: 'A: measured planche leans, 4 × 8–12 sec, plus tuck/band-assisted planche holds 4 × 5–8 sec. B: pseudo-planche push-ups 4 × 4–6 and protraction push-ups 3 × 8–12. C: easier planche holds 4 × 5–8 sec; rest 2–3 min.', progression: 'Record hand position/lean. Keep elbows locked and scapulae protracted. Advance the lean or body shape—not both—after every set meets the hold standard twice.' },
  '90-degree push-up': { warm: 'Wrist prep, wall handstand line, pike pressing, controlled exits', dose: 'A: wall handstand push-up strength 4 × 3–5 and planche leans 4 × 8–12 sec. B: pike/wall HSPU 4 × 4–6 plus 5–8 min fresh handstand-line attempts. C: feet-assisted negative to a padded target, only 2–3 × 1, 2–3 min rest; use a spotter for unfamiliar inversions.', progression: 'Build pressing and inversion control first. Add a small range increment while keeping assistance; remove assistance only after every negative has the same controlled path and safe exit.' },
  'handstand push-up': { warm: 'Wrist preparation, wall walks, chest-to-wall line and shoulder activation', dose: 'A: wall HSPU at current range, 4 × 3–5. B: elevated pike push-ups, 4 × 5–8, plus wall-line holds 4 × 20–30 sec. C: controlled wall HSPU, 3 × 3–5; rest 2–3 min.', progression: 'Increase range in small steps before adding deficit. Keep head path and wall position consistent; progress when all reps are controlled and the exit is safe.' },
  'one-arm push-up': { warm: 'Scapular push-ups, trunk bracing, easy push-ups', dose: 'A: elevated one-arm push-ups, 4 × 3–6/side. B: archer push-ups, 4 × 4–6/side plus anti-rotation plank 3 × 20–30 sec. C: repeat one-arm reps at the same elevation for 3 × 3–5/side.', progression: 'Keep feet wide enough for balance but hips and shoulders square. Use the same range on both sides; lower hand elevation only after all sets are controlled.' },
  'one-arm handstand': { warm: 'Wrist prep, chest-to-wall line, shoulder shifts, safe cartwheel exits', dose: 'A: handstand line and kick-ups, 8–10 min in short fresh attempts. B: wall weight shifts, 4 × 3–5/side with 10–20 sec holds. C: freestanding balance practice, 5–8 min; stop when the line or entries fade.', progression: 'This is balance practice, not a fatigue test. Use a clear padded space and qualified spotter for advanced work. Increase only the controlled weight shift; do not rush unsupported one-arm attempts.' },
  'human flag': { warm: 'Shoulder preparation, side-plank brace, active hangs', dose: 'A: vertical flag support or band-assisted tuck flag, 4 × 5–8 sec/side. B: side plank 3 × 20–40 sec/side plus controlled push-pull rows 3 × 5–8. C: repeat tuck holds 3 × 5–8 sec/side; rest 2–3 min.', progression: 'Use a stable purpose-built structure and train both sides. Advance the leg shape only when shoulders stay stacked and the hold is steady; stop for shoulder or wrist pain.' },
  'L-sit to V-sit': { warm: 'Wrist/support preparation, seated compression lifts, hollow-body holds', dose: 'A: tuck or one-leg L-sit support, 5 × 8–15 sec. B: seated pike compression lifts, 4 × 8–12, plus active support holds 3 × 15–25 sec. C: one-leg L-sit or controlled leg-lift reps, 4 × 5–8; rest 90–120 sec.', progression: 'Keep shoulders depressed and knees/hips controlled. Extend one leg at a time; add V-sit height only when support and compression remain clean.' },
  'elbow lever': { warm: 'Wrist prep, plank support, gentle balance entry and exit practice', dose: 'A: knee-supported/tuck elbow lever, 5 × 5–10 sec. B: hollow-body hold 3 × 20–30 sec and scapular protraction push-ups 3 × 8–12. C: repeat the cleanest lever shape 4 × 5–8 sec on a padded surface.', progression: 'Find a repeatable balance point before extending a leg. Advance one leg at a time only if the wrist is comfortable and the exit remains controlled.' }
};

const stageNotes = {
  'front lever': ['Foundation: tuck holds with feet-assisted entry if needed. Building: advanced tuck or one-leg. Advanced: band-assisted straddle/full; use assistance to keep the line.', 'Foundation: tuck; building: advanced tuck/one-leg; advanced: straddle or lightly band-assisted full.', 'Advanced: use the next longer lever only if hips stay level; do not turn holds into failed max efforts.'],
  'one-arm pull-up': ['Foundation: strict pull-ups and assisted archer rows/pulls. Building: archer or band-assisted full-range singles. Advanced: reduce band assistance in small steps; avoid max negatives.', 'Foundation: strict pull-ups + assisted work. Building: archer/band reps. Advanced: lighter assistance, same range.', 'Advanced: use minimal assistance or a controlled partial only if pain-free; keep low reps.'],
  'bar muscle-up': ['Foundation: strict pull-ups, straight-bar support and dips; no full attempts yet. Building: high pulls + low-bar/band transitions. Advanced: assisted crisp singles, then unassisted singles only if clean.', 'Foundation: develop prerequisites. Building: transition drills. Advanced: lighter assistance on singles.', 'Advanced: full singles only; stop before kip or transition quality changes.'],
  'back lever': ['Foundation: support and skin-the-cat only through comfortable range. Building: tucked hold. Advanced: advanced tuck/one-leg or lightly assisted straddle.', 'Foundation: partial comfortable rotation. Building: tuck. Advanced: longer lever with same shoulder comfort.', 'Advanced: lengthen the lever gradually; never force shoulder extension.'],
  'planche': ['Foundation: planche lean and frog stand. Building: tuck planche. Advanced: advanced tuck, straddle, or band-assisted longer lever.', 'Foundation: measured lean/frog. Building: tuck holds. Advanced: advanced tuck or assisted straddle.', 'Advanced: add a small lean OR lengthen body shape; do not change both together.'],
  '90-degree push-up': ['Foundation: wall line, pike strength and partial-range control. Building: padded, feet-assisted negatives. Advanced: assisted partial press or low reps through more range.', 'Foundation: pressing base. Building: assisted negatives. Advanced: assisted partial reps.', 'Advanced: expand range with assistance before reducing support.'],
  'handstand push-up': ['Foundation: elevated pike push-ups. Building: partial wall HSPU. Advanced: full-range wall HSPU, then controlled deficit.', 'Foundation: pike. Building: partial wall range. Advanced: full range.', 'Advanced: increase range or load only after every rep keeps the same head path and safe exit.'],
  'one-arm push-up': ['Foundation: high incline one-arm push-up. Building: lower incline/archer. Advanced: floor partials then full range.', 'Foundation: elevated. Building: lower elevation/archer. Advanced: floor reps.', 'Advanced: lower the elevation only after equal clean range both sides.'],
  'one-arm handstand': ['Foundation: chest-to-wall line and shoulder taps. Building: wall weight shifts. Advanced: fingertip-assisted shifts with a spotter.', 'Foundation: line and balance. Building: supported shifts. Advanced: smaller support area, brief attempts.', 'Advanced: progress the weight shift, not attempt duration; remain spotter-assisted.'],
  'human flag': ['Foundation: side plank and vertical support. Building: tuck flag with assistance. Advanced: one-leg/straddle tuck.', 'Foundation: side support. Building: assisted tuck hold. Advanced: extend one leg.', 'Advanced: extend one leg at a time; maintain both push and pull shoulder positions.'],
  'L-sit to V-sit': ['Foundation: support holds and tuck lifts. Building: one-leg L-sit. Advanced: full L-sit plus active compression lifts.', 'Foundation: tuck. Building: one-leg/full L-sit. Advanced: higher leg lifts toward V-sit.', 'Advanced: increase leg height in small increments without losing shoulder depression.'],
  'elbow lever': ['Foundation: knee-supported balance. Building: tuck lever. Advanced: one-leg lever then full lever.', 'Foundation: supported. Building: tuck. Advanced: extend one leg.', 'Advanced: extend one leg at a time while maintaining a safe exit.']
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
    title = `${skill.replace(/\b\w/g, (letter) => letter.toUpperCase())} · ${level} practice`;
    blocks = [
      `Warm-up: ${plan.warm}. Spend 5–8 minutes ramping up; no painful stretches or max-effort warm-up sets.`,
      `Three-day template: ${plan.dose}`,
      `Stage-specific variation: ${stageNotes[skill][level === 'foundation' ? 0 : level === 'building' ? 1 : 2]}`,
      `Progression gate: ${plan.progression}`
    ];
    if (equipment === 'minimal' && ['front lever', 'one-arm pull-up', 'bar muscle-up', 'back lever', 'human flag'].includes(skill)) {
      blocks[1] = `Equipment adjustment: ${plan.warm}. If you lack a securely mounted bar/rings, skip the goal-specific lever/pull drills and use the listed warm-up only. Do not improvise an anchor.`;
    }
    const timePlan = minutes <= 20
      ? '20-minute version: spend 4–5 minutes warming up, perform 2–3 priority skill sets, then one brief support drill. Rotate A/B/C over separate workouts.'
      : minutes <= 35
        ? '35-minute version: spend 5–8 minutes warming up, complete the day’s main skill block, then one accessory. Rotate A/B/C over separate workouts.'
        : '50-minute version: warm up 5–8 minutes, complete the main skill block and listed strength support, then optional low-fatigue technique work. Keep full rests.';
    note = `${timePlan} Space the three exposures across the week, with at least one rest or low-load day between hard work for the same joints. If you train another hard push or pull skill, reduce overlapping sets. These templates draw on skill specificity and athlete demonstrations; no study establishes a guaranteed fastest route.`;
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

  // Preserve the progression gate and technique notes at every time setting.
  const resultLabel = track.value === 'skill' ? `YOUR WEEKLY TEMPLATE · ABOUT ${minutes} MIN/SESSION` : `YOUR SESSION · ${minutes} MIN`;
  result.innerHTML = `<p class="eyebrow">${resultLabel}</p><h2>${title}</h2><ol>${blocks.map((block) => `<li class="mb-2">${block}</li>`).join('')}</ol><p>${note}</p><p class="mb-0 text-secondary">Log the variation and quality. Stop if pain, loss of control, or unusual fatigue appears.</p>`;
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
if (window.location.hash === '#jump') {
  track.value = 'jump';
  track.dispatchEvent(new Event('change'));
  $('#builder').scrollIntoView({ block: 'start' });
}
