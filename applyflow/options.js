const $ = id => document.getElementById(id);

const store = globalThis.chrome?.storage?.local || {
  async get(keys) {
    const out = {};
    for (const k of (Array.isArray(keys) ? keys : [keys])) {
      const raw = localStorage.getItem('af_' + k);
      if (raw !== null) out[k] = JSON.parse(raw);
    }
    return out;
  },
  async set(obj) {
    for (const [k, v] of Object.entries(obj)) localStorage.setItem('af_' + k, JSON.stringify(v));
  },
  async clear() {
    ['profile', 'profiles', 'activeProfileId', 'savedMappings'].forEach(k => localStorage.removeItem('af_' + k));
  }
};

let profiles = {};
let activeProfileId = 'default';
let saveTimer = null;

function emptyProfile() {
  const base = {};
  for (const [k] of F) base[k] = '';
  base.experiences = [];
  base.projects = [];
  base.customQA = [];
  return base;
}

function getActiveData() {
  if (!profiles[activeProfileId]) {
    profiles[activeProfileId] = { id: activeProfileId, name: 'Default Profile', data: emptyProfile() };
  }
  const d = profiles[activeProfileId].data;
  if (!Array.isArray(d.experiences)) d.experiences = [];
  if (!Array.isArray(d.projects)) d.projects = [];
  if (!Array.isArray(d.customQA)) d.customQA = [];
  return d;
}

function showMsg(text, tone = '') {
  const el = $('msg');
  el.textContent = text;
  el.className = 'status-bar' + (tone ? ' ' + tone : '');
  el.hidden = !text;
}

async function persistNow(label = 'Saved ✓') {
  clearTimeout(saveTimer);
  const data = getActiveData();
  if (data.fullName && profiles[activeProfileId].name === 'Default Profile') {
    profiles[activeProfileId].name = data.fullName;
    renderProfileSelect();
  }
  await store.set({
    profile: data,
    profiles,
    activeProfileId
  });
  $('saveState').textContent = label;
}

function scheduleSave() {
  $('saveState').textContent = 'Saving…';
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => persistNow('Saved ✓'), 400);
}

function renderProfileSelect() {
  const sel = $('profileSelect');
  sel.textContent = '';
  for (const p of Object.values(profiles)) {
    const label = p.data?.fullName ? `${p.name} (${p.data.fullName})` : p.name;
    sel.add(new Option(p.data?.fullName && p.name === p.data.fullName ? p.name : label, p.id));
  }
  sel.value = activeProfileId;
}

function updateStats() {
  const d = getActiveData();
  const keyChecks = [
    'fullName', 'email', 'phone', 'location', 'linkedin', 'github', 'portfolio',
    'summary', 'skills', 'university', 'degree', 'graduationYear', 'leadership', 'achievements'
  ];
  let filled = keyChecks.filter(k => Boolean(getProfileValue(d, k))).length;
  let total = keyChecks.length + 2;
  if (d.experiences.length > 0) filled++;
  if (d.projects.length > 0) filled++;
  const pct = Math.round((filled / total) * 100);
  $('pctLabel').textContent = pct + '%';
  $('pctFill').style.width = pct + '%';
  $('statsLine').textContent = `${d.experiences.length} experience(s) · ${d.projects.length} project(s) · ${d.customQA.length} custom Q&A`;
  renderNav();
}

function sectionBadge(secId) {
  const d = getActiveData();
  if (secId === 'experience') return String(d.experiences.length);
  if (secId === 'projects') return String(d.projects.length);
  if (secId === 'customQA') return String(d.customQA.length);
  const fields = F.filter(f => f[4] === secId);
  const count = fields.filter(([k]) => Boolean(d[k])).length;
  return `${count}/${fields.length}`;
}

function renderNav() {
  const nav = $('sectionNav');
  nav.textContent = '';
  for (const sec of SECTIONS) {
    const a = document.createElement('a');
    a.href = '#sec_' + sec.id;
    a.className = 'nav-item';
    const title = document.createElement('span');
    title.textContent = sec.title;
    const badge = document.createElement('span');
    badge.className = 'badge';
    badge.textContent = sectionBadge(sec.id);
    a.append(title, badge);
    nav.append(a);
  }
}

function makeFieldInput(key, labelText, type = 'text', opts = {}) {
  const d = getActiveData();
  const lbl = document.createElement('label');
  lbl.className = 'field' + (opts.span2 ? ' span-2' : '');
  lbl.textContent = labelText;
  const ctrl = document.createElement(type === 'textarea' ? 'textarea' : 'input');
  if (type !== 'textarea') ctrl.type = type === 'email' || type === 'url' || type === 'tel' ? type : 'text';
  ctrl.id = 'p_' + key;
  ctrl.value = d[key] || '';
  if (opts.placeholder) ctrl.placeholder = opts.placeholder;
  ctrl.oninput = () => {
    d[key] = ctrl.value;
    updateStats();
    scheduleSave();
  };
  lbl.append(ctrl);

  if (opts.chips?.length) {
    const chips = document.createElement('div');
    chips.className = 'chips';
    for (const val of opts.chips) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip-btn';
      b.textContent = val;
      b.onclick = () => {
        ctrl.value = val;
        d[key] = val;
        updateStats();
        scheduleSave();
      };
      chips.append(b);
    }
    lbl.append(chips);
  }
  return lbl;
}

function makeCardSection(sec) {
  const card = document.createElement('section');
  card.className = 'card';
  card.id = 'sec_' + sec.id;
  const head = document.createElement('div');
  head.className = 'section-head';
  const h2 = document.createElement('h2');
  h2.textContent = sec.title;
  head.append(h2);
  card.append(head);
  return { card, head };
}

function moveItem(arr, idx, dir) {
  const target = idx + dir;
  if (target < 0 || target >= arr.length) return;
  [arr[idx], arr[target]] = [arr[target], arr[idx]];
}

function renderExperienceSection() {
  const d = getActiveData();
  const { card, head } = makeCardSection(SECTIONS.find(s => s.id === 'experience'));

  const btns = document.createElement('div');
  btns.className = 'mini-actions';
  const syncBtn = document.createElement('button');
  syncBtn.type = 'button';
  syncBtn.className = 'sm';
  syncBtn.textContent = 'Sync Summary';
  syncBtn.onclick = () => {
    d.currentRole = d.experiences[0]?.role || d.currentRole;
    d.currentCompany = d.experiences[0]?.company || d.currentCompany;
    d.experienceSummary = formatExperiences(d.experiences);
    if (!d.totalExperience && d.experiences.length) d.totalExperience = `${d.experiences.length} role(s) / internships`;
    renderForm();
    scheduleSave();
  };
  const addBtn = document.createElement('button');
  addBtn.type = 'button';
  addBtn.className = 'sm main';
  addBtn.textContent = '+ Add Experience';
  addBtn.onclick = () => {
    d.experiences.unshift({
      role: '', company: '', employmentType: 'Internship', workMode: '',
      location: '', startDate: '', endDate: '', current: false, description: ''
    });
    renderForm();
    scheduleSave();
  };
  btns.append(syncBtn, addBtn);
  head.append(btns);

  const grid = document.createElement('div');
  grid.className = 'grid-2';
  grid.append(
    makeFieldInput('currentRole', 'Current / Latest Role'),
    makeFieldInput('currentCompany', 'Current / Latest Company'),
    makeFieldInput('totalExperience', 'Total Experience', 'text', { span2: true, placeholder: 'e.g. 1+ year (Internships & Training)' }),
    makeFieldInput('experienceSummary', 'Combined Experience Summary (for single-box forms)', 'textarea', { span2: true })
  );
  card.append(grid);

  const list = document.createElement('div');
  list.className = 'repeat-list';
  d.experiences.forEach((exp, idx) => {
    const item = document.createElement('div');
    item.className = 'repeat-card';
    const rh = document.createElement('div');
    rh.className = 'repeat-card-head';
    const title = document.createElement('span');
    title.className = 'repeat-title';
    title.textContent = `#${idx + 1} ${[exp.role || 'Role', exp.company].filter(Boolean).join(' · ')}`;
    const acts = document.createElement('div');
    acts.className = 'mini-actions';

    const up = document.createElement('button'); up.type = 'button'; up.className = 'sm'; up.textContent = '↑';
    up.disabled = idx === 0;
    up.onclick = () => { moveItem(d.experiences, idx, -1); renderForm(); scheduleSave(); };

    const dn = document.createElement('button'); dn.type = 'button'; dn.className = 'sm'; dn.textContent = '↓';
    dn.disabled = idx === d.experiences.length - 1;
    dn.onclick = () => { moveItem(d.experiences, idx, 1); renderForm(); scheduleSave(); };

    const rm = document.createElement('button'); rm.type = 'button'; rm.className = 'sm danger'; rm.textContent = 'Remove';
    rm.onclick = () => { d.experiences.splice(idx, 1); renderForm(); scheduleSave(); };

    acts.append(up, dn, rm);
    rh.append(title, acts);
    item.append(rh);

    const g = document.createElement('div');
    g.className = 'grid-2';
    const addSub = (prop, lbl, type = 'text', span2 = false, placeholder = '') => {
      const l = document.createElement('label');
      l.className = 'field' + (span2 ? ' span-2' : '');
      l.textContent = lbl;
      const inp = document.createElement(type === 'textarea' ? 'textarea' : 'input');
      if (type !== 'textarea') inp.type = 'text';
      inp.value = exp[prop] || '';
      if (placeholder) inp.placeholder = placeholder;
      inp.oninput = () => {
        exp[prop] = inp.value;
        if (prop === 'role' || prop === 'company') {
          title.textContent = `#${idx + 1} ${[exp.role || 'Role', exp.company].filter(Boolean).join(' · ')}`;
        }
        updateStats();
        scheduleSave();
      };
      l.append(inp);
      g.append(l);
    };

    addSub('role', 'Role / Title');
    addSub('company', 'Company / Organization');
    addSub('employmentType', 'Employment Type', 'text', false, 'Internship, Freelance, Full-time');
    addSub('workMode', 'Work Mode', 'text', false, 'Remote, On-site, Hybrid');
    addSub('location', 'Location');
    addSub('startDate', 'Start Date', 'text', false, 'e.g. Jul 2026');
    addSub('endDate', 'End Date', 'text', false, 'e.g. Oct 2026 or Present');

    const curLbl = document.createElement('label');
    curLbl.className = 'inline-check';
    const curChk = document.createElement('input');
    curChk.type = 'checkbox';
    curChk.checked = !!exp.current;
    curChk.onchange = () => { exp.current = curChk.checked; scheduleSave(); };
    curLbl.append(curChk, 'Currently working here');
    g.append(curLbl);

    addSub('description', 'Responsibilities & Highlights', 'textarea', true);
    item.append(g);
    list.append(item);
  });
  card.append(list);
  return card;
}

function renderProjectsSection() {
  const d = getActiveData();
  const { card, head } = makeCardSection(SECTIONS.find(s => s.id === 'projects'));

  const btns = document.createElement('div');
  btns.className = 'mini-actions';
  const syncBtn = document.createElement('button');
  syncBtn.type = 'button';
  syncBtn.className = 'sm';
  syncBtn.textContent = 'Sync Summary';
  syncBtn.onclick = () => {
    d.featuredProject = d.projects[0] ? [d.projects[0].title, d.projects[0].subtitle].filter(Boolean).join(' — ') : d.featuredProject;
    d.projectsSummary = formatProjects(d.projects);
    renderForm();
    scheduleSave();
  };
  const addBtn = document.createElement('button');
  addBtn.type = 'button';
  addBtn.className = 'sm main';
  addBtn.textContent = '+ Add Project';
  addBtn.onclick = () => {
    d.projects.push({ title: '', subtitle: '', techStack: '', url: '', duration: '', description: '' });
    renderForm();
    scheduleSave();
  };
  btns.append(syncBtn, addBtn);
  head.append(btns);

  const grid = document.createElement('div');
  grid.className = 'grid-2';
  grid.append(
    makeFieldInput('featuredProject', 'Featured / Top Project', 'text', { span2: true }),
    makeFieldInput('projectsSummary', 'Combined Projects Summary (for single-box forms)', 'textarea', { span2: true })
  );
  card.append(grid);

  const list = document.createElement('div');
  list.className = 'repeat-list';
  d.projects.forEach((proj, idx) => {
    const item = document.createElement('div');
    item.className = 'repeat-card';
    const rh = document.createElement('div');
    rh.className = 'repeat-card-head';
    const title = document.createElement('span');
    title.className = 'repeat-title';
    title.textContent = `#${idx + 1} ${proj.title || 'Project'}`;
    const acts = document.createElement('div');
    acts.className = 'mini-actions';

    const up = document.createElement('button'); up.type = 'button'; up.className = 'sm'; up.textContent = '↑';
    up.disabled = idx === 0;
    up.onclick = () => { moveItem(d.projects, idx, -1); renderForm(); scheduleSave(); };

    const dn = document.createElement('button'); dn.type = 'button'; dn.className = 'sm'; dn.textContent = '↓';
    dn.disabled = idx === d.projects.length - 1;
    dn.onclick = () => { moveItem(d.projects, idx, 1); renderForm(); scheduleSave(); };

    const rm = document.createElement('button'); rm.type = 'button'; rm.className = 'sm danger'; rm.textContent = 'Remove';
    rm.onclick = () => { d.projects.splice(idx, 1); renderForm(); scheduleSave(); };

    acts.append(up, dn, rm);
    rh.append(title, acts);
    item.append(rh);

    const g = document.createElement('div');
    g.className = 'grid-2';
    const addSub = (prop, lbl, type = 'text', span2 = false, placeholder = '') => {
      const l = document.createElement('label');
      l.className = 'field' + (span2 ? ' span-2' : '');
      l.textContent = lbl;
      const inp = document.createElement(type === 'textarea' ? 'textarea' : 'input');
      if (type !== 'textarea') inp.type = prop === 'url' ? 'url' : 'text';
      inp.value = proj[prop] || '';
      if (placeholder) inp.placeholder = placeholder;
      inp.oninput = () => {
        proj[prop] = inp.value;
        if (prop === 'title') title.textContent = `#${idx + 1} ${proj.title || 'Project'}`;
        updateStats();
        scheduleSave();
      };
      l.append(inp);
      g.append(l);
    };

    addSub('title', 'Project Title');
    addSub('subtitle', 'Subtitle / Category');
    addSub('techStack', 'Tech Stack', 'text', false, 'e.g. Python, AI, HTML, CSS, JS');
    addSub('duration', 'Duration / Year');
    addSub('url', 'Project / Repo URL', 'url', true);
    addSub('description', 'Highlights & Architecture', 'textarea', true);
    item.append(g);
    list.append(item);
  });
  card.append(list);
  return card;
}

function renderCustomQASection() {
  const d = getActiveData();
  const { card, head } = makeCardSection(SECTIONS.find(s => s.id === 'customQA'));
  const addBtn = document.createElement('button');
  addBtn.type = 'button';
  addBtn.className = 'sm main';
  addBtn.textContent = '+ Add Q&A Rule';
  addBtn.onclick = () => {
    d.customQA.push({ question: '', answer: '' });
    renderForm();
    scheduleSave();
  };
  head.append(addBtn);

  const note = document.createElement('p');
  note.className = 'muted';
  note.textContent = 'Add custom question keywords (e.g. "How did you hear about us?", "Notice Period", "GitHub Handle") and answers for automatic 1-click fill.';
  card.append(note);

  const list = document.createElement('div');
  list.className = 'repeat-list';
  d.customQA.forEach((qa, idx) => {
    const item = document.createElement('div');
    item.className = 'repeat-card';
    const rh = document.createElement('div');
    rh.className = 'repeat-card-head';
    const t = document.createElement('span');
    t.className = 'repeat-title';
    t.textContent = `Q&A #${idx + 1}`;
    const rm = document.createElement('button');
    rm.type = 'button';
    rm.className = 'sm danger';
    rm.textContent = 'Remove';
    rm.onclick = () => { d.customQA.splice(idx, 1); renderForm(); scheduleSave(); };
    rh.append(t, rm);
    item.append(rh);

    const g = document.createElement('div');
    g.className = 'grid-2';
    const qL = document.createElement('label');
    qL.className = 'field';
    qL.textContent = 'Question / Field Keyword';
    const qIn = document.createElement('input');
    qIn.value = qa.question || '';
    qIn.placeholder = 'e.g. Why do you want to join?';
    qIn.oninput = () => { qa.question = qIn.value; scheduleSave(); };
    qL.append(qIn);

    const aL = document.createElement('label');
    aL.className = 'field';
    aL.textContent = 'Answer';
    const aIn = document.createElement('input');
    aIn.value = qa.answer || '';
    aIn.oninput = () => { qa.answer = aIn.value; scheduleSave(); };
    aL.append(aIn);

    g.append(qL, aL);
    item.append(g);
    list.append(item);
  });
  card.append(list);
  return card;
}

function renderEducationSection() {
  const { card } = makeCardSection(SECTIONS.find(s => s.id === 'education'));

  const collegePanel = document.createElement('div');
  collegePanel.className = 'sub-panel';
  collegePanel.innerHTML = '<div class="sub-panel-head"><h3>College / Higher Education</h3></div>';
  const cg = document.createElement('div');
  cg.className = 'grid-2';
  cg.append(
    makeFieldInput('university', 'College / University', 'text', { span2: true }),
    makeFieldInput('degree', 'Degree'),
    makeFieldInput('branch', 'Branch / Specialization'),
    makeFieldInput('eduStartYear', 'Start Year'),
    makeFieldInput('graduationYear', 'Expected / Passing Year'),
    makeFieldInput('cgpa', 'CGPA'),
    makeFieldInput('percentage', 'College Percentage'),
    makeFieldInput('coursework', 'Relevant Coursework', 'textarea', { span2: true })
  );
  collegePanel.append(cg);

  const c12Panel = document.createElement('div');
  c12Panel.className = 'sub-panel';
  c12Panel.innerHTML = '<div class="sub-panel-head"><h3>Class 12 / Senior Secondary</h3></div>';
  const g12 = document.createElement('div');
  g12.className = 'grid-2';
  g12.append(
    makeFieldInput('class12School', '12th School Name', 'text', { span2: true }),
    makeFieldInput('class12Board', '12th Board'),
    makeFieldInput('class12Stream', '12th Stream / Subjects'),
    makeFieldInput('class12Year', '12th Passing Year'),
    makeFieldInput('class12Score', '12th Percentage / CGPA')
  );
  c12Panel.append(g12);

  const c10Panel = document.createElement('div');
  c10Panel.className = 'sub-panel';
  c10Panel.innerHTML = '<div class="sub-panel-head"><h3>Class 10 / Secondary</h3></div>';
  const g10 = document.createElement('div');
  g10.className = 'grid-2';
  g10.append(
    makeFieldInput('class10School', '10th School Name', 'text', { span2: true }),
    makeFieldInput('class10Board', '10th Board'),
    makeFieldInput('class10Year', '10th Passing Year'),
    makeFieldInput('class10Score', '10th Percentage / CGPA')
  );
  c10Panel.append(g10);

  card.append(collegePanel, c12Panel, c10Panel);
  return card;
}

function renderForm() {
  const form = $('form');
  form.textContent = '';
  const d = getActiveData();

  const span2Keys = new Set(['headline', 'address', 'summary', 'objective', 'skills', 'leadership', 'achievements', 'certifications', 'whyHireMe']);
  const chipsByKey = {
    availability: ['Immediate', '15 Days', '1 Month', 'Available 6 Months'],
    workModePref: ['Remote', 'Hybrid', 'On-site', 'Any'],
    willingToRelocate: ['Yes', 'No'],
    workAuthorization: ['Indian Citizen / Authorized to work in India']
  };

  for (const sec of SECTIONS) {
    if (sec.id === 'experience') {
      form.append(renderExperienceSection());
      continue;
    }
    if (sec.id === 'projects') {
      form.append(renderProjectsSection());
      continue;
    }
    if (sec.id === 'education') {
      form.append(renderEducationSection());
      continue;
    }
    if (sec.id === 'customQA') {
      form.append(renderCustomQASection());
      continue;
    }

    const { card, head } = makeCardSection(sec);
    if (sec.id === 'skills') {
      const syncBtn = document.createElement('button');
      syncBtn.type = 'button';
      syncBtn.className = 'sm';
      syncBtn.textContent = 'Combine Categories';
      syncBtn.onclick = () => {
        d.skills = combineSkills(d);
        renderForm();
        scheduleSave();
      };
      head.append(syncBtn);
    }

    const grid = document.createElement('div');
    grid.className = 'grid-2';
    for (const [key, labelText, , , sectionId, inputType] of F) {
      if (sectionId !== sec.id) continue;
      grid.append(makeFieldInput(key, labelText, inputType || 'text', {
        span2: span2Keys.has(key) || inputType === 'textarea',
        chips: chipsByKey[key]
      }));
    }
    card.append(grid);
    form.append(card);
  }
  updateStats();
}

async function readPdfStructured(buffer) {
  const pdf = await import('./lib/pdf.min.mjs');
  pdf.GlobalWorkerOptions.workerSrc = 'lib/pdf.worker.min.mjs';
  const doc = await pdf.getDocument({ data: buffer, isEvalSupported: false }).promise;
  let fullText = '';
  const extraLinks = [];

  for (let n = 1; n <= doc.numPages; n++) {
    const page = await doc.getPage(n);
    const content = await page.getTextContent();
    const lines = [];

    for (const item of content.items) {
      if (!item.str) continue;
      const x = item.transform?.[4] ?? 0;
      const y = item.transform?.[5] ?? 0;
      const w = item.width ?? 0;
      let line = lines.find(l => Math.abs(l.y - y) <= 3);
      if (!line) {
        line = { y, items: [] };
        lines.push(line);
      }
      line.items.push({ str: item.str, x, w });
    }

    lines.sort((a, b) => b.y - a.y);
    for (const line of lines) {
      line.items.sort((a, b) => a.x - b.x);
      let row = '';
      let prevEnd = null;
      for (const it of line.items) {
        const s = it.str;
        if (!s.trim()) {
          if (row && !row.endsWith(' ')) row += ' ';
          prevEnd = it.x + it.w;
          continue;
        }
        if (prevEnd !== null) {
          const gap = it.x - prevEnd;
          if (gap > 10 && !row.endsWith(' ')) row += '  ';
          else if (gap > 1.5 && !row.endsWith(' ')) row += ' ';
        }
        row += s;
        prevEnd = it.x + it.w;
      }
      if (row.trim()) fullText += row.trim() + '\n';
    }
    fullText += '\n';

    for (const a of await page.getAnnotations()) {
      if (a.url && !fullText.includes(a.url)) extraLinks.push(a.url);
    }
  }
  return fullText + (extraLinks.length ? '\n' + extraLinks.join('\n') : '');
}

async function readResumeFile(f) {
  if (f.size > 5e6) throw Error('File is over 5 MB.');
  if (/\.txt$/i.test(f.name)) return f.text();
  if (/\.docx$/i.test(f.name)) return (await mammoth.extractRawText({ arrayBuffer: await f.arrayBuffer() })).value;
  return readPdfStructured(await f.arrayBuffer());
}

async function applyParsedResume(rawText) {
  if (!rawText.trim()) throw Error('No text found. Scanned image resumes are not supported yet.');
  const found = extract(rawText);
  const d = getActiveData();
  const replace = $('replaceAll').checked;
  let updated = 0;
  let kept = 0;

  for (const [k] of F) {
    const val = found[k];
    if (!val) continue;
    if (!d[k] || replace) {
      d[k] = val;
      updated++;
    } else if (d[k] !== val) {
      kept++;
    }
  }

  if (found.experiences?.length && (replace || !d.experiences.length)) {
    d.experiences = found.experiences;
    updated += found.experiences.length;
  }
  if (found.projects?.length && (replace || !d.projects.length)) {
    d.projects = found.projects;
    updated += found.projects.length;
  }

  renderForm();
  await persistNow('Imported & Saved ✓');
  showMsg(
    `Auto-filled ${updated} field(s)/entries (${found.experiences.length} experiences, ${found.projects.length} projects).` +
      (kept ? ` Kept ${kept} existing value(s) — check "Replace non-empty fields" to overwrite.` : ''),
    'ok'
  );
}

async function init() {
  const stored = await store.get(['profile', 'profiles', 'activeProfileId']);
  if (stored.profiles && Object.keys(stored.profiles).length) {
    profiles = stored.profiles;
    activeProfileId = stored.activeProfileId && profiles[stored.activeProfileId]
      ? stored.activeProfileId
      : Object.keys(profiles)[0];
  } else {
    const initial = Object.assign(emptyProfile(), stored.profile || {});
    profiles = {
      default: { id: 'default', name: initial.fullName || 'Default Profile', data: initial }
    };
    activeProfileId = 'default';
  }
  renderProfileSelect();
  renderForm();
}

$('file').onchange = async e => {
  const f = e.target.files[0];
  if (!f) return;
  try {
    showMsg('Reading and parsing resume…');
    const text = await readResumeFile(f);
    await applyParsedResume(text);
  } catch (x) {
    showMsg(x.name === 'PasswordException' ? 'This PDF has a password. Upload an unlocked copy.' : 'Could not read the file. ' + x.message, 'warn');
  } finally {
    e.target.value = '';
  }
};

const dz = $('dropZone');
dz.addEventListener('dragover', e => { e.preventDefault(); dz.classList.add('drag'); });
dz.addEventListener('dragleave', () => dz.classList.remove('drag'));
dz.addEventListener('drop', async e => {
  e.preventDefault();
  dz.classList.remove('drag');
  const f = e.dataTransfer?.files?.[0];
  if (!f) return;
  try {
    showMsg('Reading and parsing dropped resume…');
    const text = await readResumeFile(f);
    await applyParsedResume(text);
  } catch (x) {
    showMsg('Could not read the dropped file. ' + x.message, 'warn');
  }
});

$('togglePaste').onclick = () => { $('pastePanel').hidden = !$('pastePanel').hidden; };
$('closePasteBtn').onclick = () => { $('pastePanel').hidden = true; };
$('parsePasteBtn').onclick = async () => {
  try {
    await applyParsedResume($('pasteText').value);
    $('pastePanel').hidden = true;
  } catch (x) {
    showMsg(x.message, 'warn');
  }
};

$('save').onclick = async () => {
  await persistNow('Saved ✓');
  showMsg('Profile saved locally.', 'ok');
};

$('profileSelect').onchange = async e => {
  activeProfileId = e.target.value;
  renderForm();
  await persistNow('Switched ✓');
};

$('newProfile').onclick = async () => {
  const id = 'p_' + Date.now();
  const num = Object.keys(profiles).length + 1;
  profiles[id] = { id, name: `Profile ${num}`, data: emptyProfile() };
  activeProfileId = id;
  renderProfileSelect();
  renderForm();
  await persistNow('Created ✓');
  showMsg(`Created Profile ${num}. Upload a resume or edit fields below.`, 'ok');
};

$('exportJson').onclick = () => {
  const data = getActiveData();
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${(data.fullName || 'applyflow-profile').toLowerCase().replace(/\s+/g, '-')}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
};

$('importJsonBtn').onclick = () => $('importJsonFile').click();
$('importJsonFile').onchange = async e => {
  const f = e.target.files[0];
  if (!f) return;
  try {
    const parsed = JSON.parse(await f.text());
    profiles[activeProfileId].data = Object.assign(emptyProfile(), parsed);
    renderProfileSelect();
    renderForm();
    await persistNow('Imported JSON ✓');
    showMsg('Profile JSON imported and saved.', 'ok');
  } catch (x) {
    showMsg('Invalid JSON file: ' + x.message, 'warn');
  } finally {
    e.target.value = '';
  }
};

$('del').onclick = async () => {
  if ($('del').dataset.sure) {
    await store.clear();
    profiles = { default: { id: 'default', name: 'Default Profile', data: emptyProfile() } };
    activeProfileId = 'default';
    renderProfileSelect();
    renderForm();
    $('saveState').textContent = '';
    delete $('del').dataset.sure;
    $('del').textContent = 'Delete All';
    showMsg('All stored data deleted.', 'warn');
  } else {
    $('del').dataset.sure = '1';
    $('del').textContent = 'Click again to confirm';
    setTimeout(() => {
      if ($('del').dataset.sure) {
        delete $('del').dataset.sure;
        $('del').textContent = 'Delete All';
      }
    }, 4000);
  }
};

document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
    e.preventDefault();
    persistNow('Saved ✓');
  }
});

init();
