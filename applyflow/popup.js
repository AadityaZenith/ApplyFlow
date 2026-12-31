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
  }
};
const hasExtensionTabs = Boolean(globalThis.chrome?.tabs && globalThis.chrome?.scripting);

let tab = null;
let url = '';
let rows = [];
let activeProfile = null;
let profiles = {};
let activeProfileId = 'default';
let savedMappings = {};

const say = (text, tone = '') => {
  const el = $('msg');
  el.textContent = text;
  el.className = 'status-bar' + (tone ? ' ' + tone : '');
};

const run = async (func, args = []) =>
  (await chrome.scripting.executeScript({ target: { tabId: tab }, func, args }))[0].result;

function fieldSig(f) {
  return norm([f.section, f.label, f.name].filter(Boolean).join(' '));
}

function getHostname(rawUrl) {
  try { return new URL(rawUrl).hostname || 'local'; } catch { return 'local'; }
}

function buildOptionCatalog(profile) {
  const groups = [];
  for (const sec of SECTIONS) {
    if (sec.id === 'customQA') continue;
    const items = [];
    for (const [key, label, , , sectionId] of F) {
      if (sectionId === sec.id) {
        const val = getProfileValue(profile, key);
        if (val) items.push({ key, label, val });
      }
    }
    if (sec.id === 'experience' && Array.isArray(profile.experiences)) {
      profile.experiences.forEach((exp, idx) => {
        const prefix = `Exp #${idx + 1}`;
        for (const [subKey, subLabel] of [
          ['role', 'Role'], ['company', 'Company'], ['employmentType', 'Type'],
          ['workMode', 'Work Mode'], ['location', 'Location'],
          ['startDate', 'Start Date'], ['endDate', 'End Date'],
          ['current', 'Currently Working'], ['description', 'Description']
        ]) {
          const k = `exp_${idx}_${subKey}`;
          const v = getProfileValue(profile, k);
          if (v) items.push({ key: k, label: `${prefix} · ${subLabel}`, val: v });
        }
      });
    }
    if (sec.id === 'projects' && Array.isArray(profile.projects)) {
      profile.projects.forEach((proj, idx) => {
        const prefix = `Project #${idx + 1}`;
        for (const [subKey, subLabel] of [
          ['title', 'Title'], ['subtitle', 'Subtitle'], ['techStack', 'Tech Stack'],
          ['url', 'URL'], ['duration', 'Duration'], ['description', 'Description']
        ]) {
          const k = `proj_${idx}_${subKey}`;
          const v = getProfileValue(profile, k);
          if (v) items.push({ key: k, label: `${prefix} · ${subLabel}`, val: v });
        }
      });
    }
    if (items.length) groups.push({ title: sec.title, items });
  }
  if (Array.isArray(profile.customQA) && profile.customQA.length) {
    const qaItems = profile.customQA
      .map((qa, idx) => ({ key: `qa_${idx}`, label: qa.question || `Q&A #${idx + 1}`, val: qa.answer }))
      .filter(x => x.val);
    if (qaItems.length) groups.push({ title: 'Custom Q&A', items: qaItems });
  }
  return groups;
}

function renderLinkedInSafeMode(profile) {
  $('list').textContent = '';
  $('list').className = 'copy-grid';
  $('fill').disabled = true;
  $('ow').hidden = true;
  say('LinkedIn detected: ApplyFlow stays read-only here. Click any item to copy.', 'warn');

  const catalog = buildOptionCatalog(profile);
  for (const grp of catalog) {
    for (const item of grp.items) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'copy-chip';
      const left = document.createElement('span');
      left.textContent = `${item.label}: ${item.val.replace(/\s+/g, ' ')}`;
      const tag = document.createElement('span');
      tag.className = 'badge accent';
      tag.textContent = 'Copy';
      btn.append(left, tag);
      btn.onclick = async () => {
        await navigator.clipboard.writeText(item.val);
        tag.textContent = 'Copied ✓';
        tag.className = 'badge ok';
        setTimeout(() => { tag.textContent = 'Copy'; tag.className = 'badge accent'; }, 1400);
      };
      $('list').append(btn);
    }
  }
}

async function scanPage() {
  if (!activeProfile) {
    $('fill').disabled = true;
    return say('No profile found. Open Profile Studio and upload/save your resume.', 'warn');
  }
  if (!hasExtensionTabs) {
    $('fill').disabled = true;
    return say('Localhost preview mode: load ApplyFlow as an unpacked Chrome extension to scan & fill browser tabs, or test live via the Hub (index.html).', 'warn');
  }
  try {
    const [t] = await chrome.tabs.query({ active: true, currentWindow: true });
    tab = t.id;
    url = t.url || '';
    rows = [];
    $('list').textContent = '';
    $('list').className = 'pop-list';

    if (/^https:\/\/([\w-]+\.)?linkedin\.com\//.test(url)) {
      renderLinkedInSafeMode(activeProfile);
      return;
    }

    await chrome.scripting.executeScript({ target: { tabId: tab }, files: ['page.js'] });
    const fields = await run(() => window.__af.scan());
    const host = getHostname(url);
    const hostMap = savedMappings[host] || {};
    const catalog = buildOptionCatalog(activeProfile);

    let readyCount = 0;
    for (const f of fields) {
      const sig = fieldSig(f);
      const savedKey = hostMap[sig];
      let m = null;
      if (savedKey && getProfileValue(activeProfile, savedKey)) {
        m = { key: savedKey, score: 99, reason: 'Saved mapping' };
      } else {
        m = match(f, activeProfile.customQA || []);
      }

      const row = document.createElement('div');
      row.className = 'row';

      const c = document.createElement('input');
      c.type = 'checkbox';

      const head = document.createElement('div');
      head.className = 'row-head';
      const lblSpan = document.createElement('span');
      lblSpan.textContent = f.label || 'Unlabelled field';
      head.append(lblSpan);

      if (f.section) {
        const secBadge = document.createElement('span');
        secBadge.className = 'badge';
        secBadge.textContent = f.section.slice(0, 26);
        head.append(secBadge);
      }

      const scoreBadge = document.createElement('span');
      const matchedVal = m ? getProfileValue(activeProfile, m.key) : '';
      if (m && matchedVal) {
        scoreBadge.className = 'badge ok';
        scoreBadge.textContent = `${m.score}%`;
      } else if (m) {
        scoreBadge.className = 'badge warn';
        scoreBadge.textContent = 'Empty in profile';
      } else {
        scoreBadge.className = 'badge';
        scoreBadge.textContent = 'No match';
      }

      const s = document.createElement('select');
      s.add(new Option('— Leave empty —', ''));
      for (const grp of catalog) {
        const og = document.createElement('optgroup');
        og.label = grp.title;
        for (const item of grp.items) {
          const preview = item.val.replace(/\s+/g, ' ').slice(0, 48);
          og.append(new Option(`${item.label}: ${preview}`, item.key));
        }
        s.append(og);
      }

      if (m && matchedVal) s.value = m.key;
      const shouldCheck = Boolean(s.value) && (!f.filled || $('over').checked);
      c.checked = shouldCheck;
      if (shouldCheck) readyCount++;

      const n = document.createElement('small');
      n.textContent = m
        ? `${m.reason}${matchedVal ? '' : ' · Add this detail in Profile Studio'}`
        : 'Pick a profile field manually to remember for this site';

      s.onchange = async () => {
        c.checked = Boolean(s.value);
        if (s.value && sig) {
          if (!savedMappings[host]) savedMappings[host] = {};
          savedMappings[host][sig] = s.value;
          await store.set({ savedMappings });
          n.textContent = 'Mapping saved for ' + host;
        }
        updateFillButtonState();
      };
      c.onchange = updateFillButtonState;

      row.append(c, head, scoreBadge, s, n);
      $('list').append(row);
      rows.push({ i: f.i, f, c, s, n, badge: scoreBadge });
    }

    $('ow').hidden = !fields.length;
    updateFillButtonState();
    if (!fields.length) {
      say('No fillable fields detected on this page.', 'warn');
    } else {
      say(`${fields.length} field(s) found · ${readyCount} ready for 1-click fill.`, readyCount ? 'ok' : '');
    }
  } catch (x) {
    $('fill').disabled = true;
    say('Cannot scan this page: ' + x.message, 'warn');
  }
}

function updateFillButtonState() {
  const count = rows.filter(r => r.c.checked && r.s.value).length;
  $('fill').disabled = count === 0;
  $('fill').textContent = count > 0
    ? `⚡ One-Click Fill All (${count} field${count === 1 ? '' : 's'})`
    : '⚡ One-Click Fill All Details';
}

async function fillAllOneClick() {
  try {
    const currentTab = await chrome.tabs.get(tab);
    if (currentTab.url !== url || !rows.length) {
      await scanPage();
    }
    const items = rows
      .filter(r => r.c.checked && r.s.value)
      .map(r => ({ i: r.i, value: getProfileValue(activeProfile, r.s.value) }))
      .filter(x => x.value !== '');

    if (!items.length) return say('No mapped fields selected to fill.', 'warn');

    const out = await run((a, b) => window.__af.fill(a, b), [items, $('over').checked]);
    for (const o of out) {
      const row = rows.find(r => r.i === o.i);
      if (row) {
        row.n.textContent = o.status;
        if (o.status === 'Filled') {
          row.badge.className = 'badge ok';
          row.badge.textContent = 'Filled ✓';
        } else if (/Skipped|Review/i.test(o.status)) {
          row.badge.className = 'badge warn';
          row.badge.textContent = 'Check';
        }
      }
    }
    const filledCount = out.filter(o => o.status === 'Filled').length;
    say(`${filledCount} of ${items.length} field(s) filled. Review the page before submitting.`, filledCount ? 'ok' : 'warn');
    $('undo').hidden = false;
  } catch (x) {
    say('Fill failed — rescanning may help: ' + x.message, 'warn');
  }
}

async function loadProfiles() {
  const stored = await store.get(['profile', 'profiles', 'activeProfileId', 'savedMappings']);
  savedMappings = stored.savedMappings || {};
  profiles = stored.profiles || {};
  activeProfileId = stored.activeProfileId || 'default';

  if (Object.keys(profiles).length) {
    if (!profiles[activeProfileId]) activeProfileId = Object.keys(profiles)[0];
    activeProfile = profiles[activeProfileId].data;
  } else {
    activeProfile = stored.profile || null;
  }

  const sel = $('profileSelect');
  const pill = $('profilePill');
  const keys = Object.keys(profiles);
  if (keys.length > 1) {
    sel.hidden = false;
    pill.hidden = true;
    sel.textContent = '';
    for (const id of keys) {
      sel.add(new Option(profiles[id].name || profiles[id].data?.fullName || id, id));
    }
    sel.value = activeProfileId;
  } else {
    sel.hidden = true;
    pill.hidden = false;
    pill.textContent = activeProfile?.fullName
      ? `${activeProfile.fullName}${activeProfile.experiences?.length ? ` · ${activeProfile.experiences.length} exp` : ''}`
      : 'No profile saved';
  }
}

$('edit').onclick = () => {
  if (globalThis.chrome?.runtime?.openOptionsPage) chrome.runtime.openOptionsPage();
  else window.open('options.html', '_blank');
};
$('scan').onclick = scanPage;
$('fill').onclick = fillAllOneClick;
$('over').onchange = () => {
  for (const r of rows) {
    if (r.s.value) r.c.checked = !r.f.filled || $('over').checked;
  }
  updateFillButtonState();
};
$('profileSelect').onchange = async e => {
  activeProfileId = e.target.value;
  activeProfile = profiles[activeProfileId]?.data || null;
  if (activeProfile) {
    await store.set({ profile: activeProfile, activeProfileId });
  }
  await scanPage();
};
$('undo').onclick = async () => {
  try {
    const n = await run(() => window.__af.undo());
    say(`${n} field(s) restored.`, 'ok');
  } catch {
    say('Nothing to undo on this page.', 'warn');
  }
};

(async () => {
  await loadProfiles();
  await scanPage();
})();
