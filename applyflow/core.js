const SECTIONS = [
  { id: 'personal', title: 'Personal & Contact' },
  { id: 'links', title: 'Online Profiles & Links' },
  { id: 'summary', title: 'Professional Summary' },
  { id: 'skills', title: 'Technical Skills & Languages' },
  { id: 'experience', title: 'Work Experience & Internships', repeatable: 'experiences' },
  { id: 'projects', title: 'Projects', repeatable: 'projects' },
  { id: 'education', title: 'Education (College, 12th & 10th)' },
  { id: 'achievements', title: 'Leadership, Achievements & Certifications' },
  { id: 'preferences', title: 'Application Preferences' },
  { id: 'customQA', title: 'Custom Q&A Answer Bank', repeatable: 'customQA' }
];

// [key, label, aliases, excluded context, sectionId, inputType]
const F = [
  ['fullName', 'Full name', 'full name|name|candidate name|applicant name|name of applicant|student name|name as per records|your name|पूरा नाम|नाम', '', 'personal', 'text'],
  ['firstName', 'First name', 'first name|given name|fname', '', 'personal', 'text'],
  ['middleName', 'Middle name', 'middle name|mname', '', 'personal', 'text'],
  ['lastName', 'Last name', 'last name|surname|family name|lname', '', 'personal', 'text'],
  ['headline', 'Headline / Target role', 'headline|professional headline|profile title|target role|desired role|preferred role|role applying for|position applying for|job title', 'experience|employment|work history|current role|latest role', 'personal', 'text'],
  ['email', 'Email', 'email|email address|email id|mail id|e mail|e mail address|personal email|contact email|ईमेल', 'college|official|work email|alternate|secondary|university', 'personal', 'email'],
  ['phone', 'Phone', 'phone|phone number|mobile|mobile no|mobile number|contact number|contact no|telephone|whatsapp|मोबाइल नंबर', 'alternate|emergency|parent|father|mother', 'personal', 'tel'],
  ['city', 'Current city', 'city|current city|hometown|town', 'preferred|job location|work location|10th|12th|school|college|university', 'personal', 'text'],
  ['state', 'State / Province', 'state|province|region', 'united states|status', 'personal', 'text'],
  ['country', 'Country', 'country|nation|nationality', '', 'personal', 'text'],
  ['location', 'Full location', 'current location|location|city state|address line', 'preferred|job location|work location|experience|company|10th|12th|school|college', 'personal', 'text'],
  ['postalCode', 'Postal / PIN code', 'postal code|zip code|zip|pin code|pincode', '', 'personal', 'text'],
  ['address', 'Street address', 'street address|address|residential address|permanent address|current address|correspondence address', 'email|mail|ip|mac|web|url|github|linkedin', 'personal', 'text'],

  ['linkedin', 'LinkedIn URL', 'linkedin|linkedin url|linkedin profile|linkedin profile link|linkedin id|linkedin link', 'username', 'links', 'url'],
  ['github', 'GitHub URL', 'github|github url|github profile|github account|github link', 'username|project|repo|repository', 'links', 'url'],
  ['githubUser', 'GitHub username', 'github username|github handle|github user', '', 'links', 'text'],
  ['portfolio', 'Portfolio / Website URL', 'portfolio|portfolio url|portfolio link|personal website|website|website url|personal site|blog url', 'company|employer|college|university|project', 'links', 'url'],
  ['otherUrl', 'Other profile URL', 'other url|leetcode|hackerrank|tryhackme|kaggle|coding profile|other link', '', 'links', 'url'],

  ['summary', 'Professional summary', 'professional summary|summary|about me|about yourself|profile summary|career summary|bio|short bio|introduce yourself|tell us about yourself', 'experience|project|company', 'summary', 'textarea'],
  ['objective', 'Career objective', 'career objective|objective|statement of purpose', '', 'summary', 'textarea'],

  ['skills', 'All technical skills', 'skills|technical skills|key skills|core skills|skill set|skills and competencies|top skills|all technical skills', 'soft|languages|cyber|cybersecurity|cloud|programming|tools', 'skills', 'textarea'],
  ['skillsSecurity', 'Cybersecurity skills', 'cybersecurity skills|security skills|domain skills|cybersecurity', '', 'skills', 'text'],
  ['skillsCloud', 'Cloud & platforms', 'cloud skills|cloud platforms|cloud technologies|cloud', '', 'skills', 'text'],
  ['skillsTools', 'Tools & technologies', 'tools|tools and frameworks|security tools|developer tools|dev tools|software tools', '', 'skills', 'text'],
  ['skillsProgramming', 'Programming languages', 'programming languages|programming|coding languages|languages known programming', '', 'skills', 'text'],
  ['skillsOther', 'AI, data & other skills', 'other skills|ai skills|data skills|analytics skills', '', 'skills', 'text'],
  ['languages', 'Spoken languages', 'spoken languages|languages known|languages', 'programming|coding', 'skills', 'text'],

  ['currentRole', 'Current / Latest role', 'current role|current title|current designation|latest role|latest job title|most recent role|designation', 'preferred|desired|expected', 'experience', 'text'],
  ['currentCompany', 'Current / Latest company', 'current company|latest company|recent company|present company|current organization|employer|employer name|organization name|previous company|last company', 'preferred', 'experience', 'text'],
  ['totalExperience', 'Total experience', 'total experience|years of experience|work experience years|experience years|total work experience|yoe', '', 'experience', 'text'],
  ['experienceSummary', 'Work experience summary', 'work experience|experience summary|experience details|internships|internship details|relevant experience|describe your experience|professional experience|employment history', '', 'experience', 'textarea'],

  ['featuredProject', 'Featured project', 'featured project|top project|key project|project name|project title', 'github|url|link', 'projects', 'text'],
  ['projectsSummary', 'Key projects summary', 'projects|key projects|projects summary|project details|describe your projects|academic projects|personal projects', '', 'projects', 'textarea'],

  ['university', 'College / University', 'college name|university name|university|college|institution|institute name|name of college', 'school|10th|12th|email|mail|phone|mobile|city|address|percentage|cgpa|roll|id', 'education', 'text'],
  ['degree', 'Degree', 'degree|qualification|course|program|education level|highest qualification', '10th|12th|school', 'education', 'text'],
  ['branch', 'Branch / Specialization', 'branch|stream|department|discipline|specialization|major|field of study', '10th|12th|school', 'education', 'text'],
  ['eduStartYear', 'College start year', 'college start year|start year|admission year|enrollment year|year of joining', '10th|12th|experience|work', 'education', 'text'],
  ['graduationYear', 'Graduation year', 'year of passing|passing year|graduation year|expected graduation|expected year of graduation|yop|passout year|completion year', '10th|12th|class 10|class 12|school|join|joining|enrol|enrollment|start|admission', 'education', 'text'],
  ['cgpa', 'CGPA', 'cgpa|current cgpa|gpa|grade point', 'percent|percentage|10th|12th|school', 'education', 'text'],
  ['percentage', 'College percentage', 'college percentage|degree percentage|aggregate percentage|b tech percentage|graduation percentage', '10th|12th|school', 'education', 'text'],
  ['coursework', 'Relevant coursework', 'relevant coursework|coursework|subjects studied|core subjects|key courses', '', 'education', 'textarea'],

  ['class12School', '12th School name', '12th school|12th school name|class 12 school|senior secondary school|higher secondary school|hsc school|intermediate school', '', 'education', 'text'],
  ['class12Board', '12th Board', '12th board|class 12 board|hsc board|senior secondary board|xii board', '', 'education', 'text'],
  ['class12Stream', '12th Stream / Subjects', '12th stream|class 12 stream|12th subjects|xii stream', '', 'education', 'text'],
  ['class12Year', '12th Passing year', '12th year|12th passing year|12th yop|class 12 year|xii year|hsc year|senior secondary year', '', 'education', 'text'],
  ['class12Score', '12th Percentage / CGPA', '12th percentage|12th marks|12th score|12th cgpa|class 12 percentage|class 12 marks|xii percentage|hsc percentage', '', 'education', 'text'],

  ['class10School', '10th School name', '10th school|10th school name|class 10 school|high school name|secondary school|matric school|ssc school', 'senior secondary|higher secondary|12th', 'education', 'text'],
  ['class10Board', '10th Board', '10th board|class 10 board|ssc board|matric board|x board', '12th|xii|senior|higher', 'education', 'text'],
  ['class10Year', '10th Passing year', '10th year|10th passing year|10th yop|class 10 year|x year|ssc year|matric year', '12th|xii|senior|higher', 'education', 'text'],
  ['class10Score', '10th Percentage / CGPA', '10th percentage|10th marks|10th score|10th cgpa|class 10 percentage|class 10 marks|ssc percentage|matric percentage', '12th|xii|senior|higher', 'education', 'text'],

  ['leadership', 'Leadership & Extracurriculars', 'leadership|leadership roles|extracurricular|extracurricular activities|positions of responsibility|por|club roles|volunteering', '', 'achievements', 'textarea'],
  ['achievements', 'Achievements & Awards', 'achievements|awards|honors|honours|hackathons|accomplishments|awards and achievements|competitions', '', 'achievements', 'textarea'],
  ['certifications', 'Certifications & Trainings', 'certifications|certificates|licenses|trainings|courses and certifications|licenses and certifications', '', 'achievements', 'textarea'],

  ['availability', 'Availability / Notice period', 'availability|notice period|joining time|when can you start|available to join|earliest start date|start immediately', '', 'preferences', 'text'],
  ['workModePref', 'Preferred work mode', 'preferred work mode|work mode|work arrangement|work preference|remote or onsite', '', 'preferences', 'text'],
  ['preferredLocation', 'Preferred location', 'preferred location|preferred job location|preferred city|preferred work location|location preference', '', 'preferences', 'text'],
  ['workAuthorization', 'Work authorization', 'work authorization|visa status|authorized to work|citizenship|legally authorized', '', 'preferences', 'text'],
  ['willingToRelocate', 'Willing to relocate', 'willing to relocate|relocate|open to relocation|relocation', '', 'preferences', 'text'],
  ['expectedSalary', 'Expected CTC / Stipend', 'expected ctc|expected salary|expected stipend|desired salary|compensation expectation', '', 'preferences', 'text'],
  ['whyHireMe', 'Why hire me / Additional info', 'why hire|why should we hire|cover letter|cover note|additional information|anything else|motivation', '', 'preferences', 'textarea']
];

const EXP_FIELD_MAP = [
  ['role', 'job title|role|title|designation|position|role title'],
  ['company', 'company|company name|organization|organization name|employer|employer name|firm'],
  ['employmentType', 'employment type|job type|engagement type|type'],
  ['workMode', 'work mode|mode|work arrangement'],
  ['location', 'location|city|work location'],
  ['startDate', 'start date|from date|from|start|start month|start year'],
  ['endDate', 'end date|to date|to|end|end month|end year'],
  ['current', 'currently working|currently work|current role|present|i currently work here'],
  ['description', 'description|responsibilities|summary|details|work done|key responsibilities|achievements']
];

const PROJ_FIELD_MAP = [
  ['title', 'project title|project name|title|name'],
  ['subtitle', 'subtitle|category|tagline|domain|project type'],
  ['techStack', 'tech stack|technologies|technologies used|tools|stack|built with|skills used'],
  ['url', 'project url|project link|github project url|repository url|repo url|live link|demo url|url|link'],
  ['duration', 'duration|date|timeline|year|period'],
  ['description', 'description|summary|details|highlights|about project|project description']
];

const norm = s => String(s || '')
  .replace(/github/gi, 'github')
  .replace(/linkedin/gi, 'linkedin')
  .replace(/b\.?\s?tech/gi, 'b tech')
  .replace(/m\.?\s?tech/gi, 'm tech')
  .replace(/([a-z])([A-Z])/g, '$1 $2')
  .toLowerCase()
  .replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ')
  .trim();

const SENSITIVE = /\b(otp|captcha|password|passcode|aadhaar|aadhar|pan|cvv|cvc|card number|ssn|secret|bank|account number|ifsc)\b/;
const THIRD_PARTY = /\b(father|mother|parent|guardian|spouse|emergency|reference|referral|referrer|nominee|kin|witness|recruiter)\b/;

function detectIndex(ctx, sectionIndex, kindRegex) {
  const m = ctx.match(new RegExp(`(?:${kindRegex})\\s*#?\\s*(\\d+)`, 'i'));
  if (m) return Math.max(0, Number(m[1]) - 1);
  if (typeof sectionIndex === 'number' && sectionIndex >= 0) return sectionIndex;
  return null;
}

function matchRepeatable(label, ctx, f, kind, idx, fieldMap) {
  let best = null;
  for (const [subKey, aliases] of fieldMap) {
    let score = 0;
    let reason = '';
    const set = (s, r) => { if (s > score) { score = s; reason = r; } };
    for (const rawAlias of aliases.split('|')) {
      const a = norm(rawAlias);
      if (label === a) set(95, `Exact ${kind} #${idx + 1} match`);
      else if ((' ' + label + ' ').includes(' ' + a + ' ')) set(82, `${kind} #${idx + 1} contains "${a}"`);
      if ([f.name, f.id, f.placeholder].some(x => norm(x) === a)) set(78, `${kind} #${idx + 1} attribute match`);
    }
    if (f.type === 'url' && subKey !== 'url') score -= 60;
    if (f.type === 'checkbox' && subKey !== 'current') score -= 60;
    if (score >= 60 && (!best || score > best.score)) {
      best = { key: `${kind}_${idx}_${subKey}`, score, reason };
    }
  }
  return best;
}

function match(f, customQA = []) {
  const rawLabel = norm(f.label).replace(/^(enter|select|choose|provide|write)?\s*(your )?/, '').replace(/\s*required$/, '').trim();
  const label = rawLabel;
  const secNorm = norm(f.section);
  const ctx = norm([f.label, f.section, f.name, f.id].join(' '));
  if (!ctx || SENSITIVE.test(ctx) || THIRD_PARTY.test(ctx)) return null;

  const expSection = /\b(experience|internship|employment|work history|career)\b/.test(secNorm) ||
    /\b(experience|internship)\s*#?\s*\d+/.test(ctx);
  if (expSection && !/\b(summary|total experience|years of experience)\b/.test(label)) {
    const idx = detectIndex(ctx, f.sectionIndex, 'experience|internship|employment|work|role');
    if (idx !== null) {
      const hit = matchRepeatable(label, ctx, f, 'exp', idx, EXP_FIELD_MAP);
      if (hit) return hit;
    }
  }

  const projSection = /\b(project|projects)\b/.test(secNorm) || /\bproject\s*#?\s*\d+/.test(ctx);
  if (projSection && !/\b(projects summary|key projects|describe your projects)\b/.test(label)) {
    const idx = detectIndex(ctx, f.sectionIndex, 'project');
    if (idx !== null) {
      const hit = matchRepeatable(label, ctx, f, 'proj', idx, PROJ_FIELD_MAP);
      if (hit) return hit;
    }
  }

  const AUTO = {
    name: 'fullName',
    'given-name': 'firstName',
    'additional-name': 'middleName',
    'family-name': 'lastName',
    email: 'email',
    tel: 'phone',
    'address-level2': 'city',
    'address-level1': 'state',
    'country-name': 'country',
    'postal-code': 'postalCode',
    'street-address': 'address',
    url: 'portfolio',
    'organization-title': 'currentRole',
    organization: 'currentCompany'
  };

  const labelCtx = norm([f.label, f.name, f.id].join(' '));
  const mixedEduSection = /\b(college|university)\b/.test(secNorm) && /\b(10th|12th|class 10|class 12)\b/.test(secNorm);
  const noCtx = mixedEduSection ? labelCtx : ctx;

  let best = null;
  for (const [key, , aliases, no] of F) {
    if (key === 'currentCompany') {
      const hasOrgCtx = /\b(current|latest|recent|present|previous|past|last|employer|experience|employment|internship|work)\b/.test(ctx);
      if (!hasOrgCtx) continue;
    }
    if (key === 'email' && /\b(college|official|work email|alternate|secondary|university)\b/.test(label)) continue;
    if (no && new RegExp(`\\b(${no})\\b`).test(noCtx)) continue;

    let score = 0;
    let reason = '';
    const set = (s, r) => { if (s > score) { score = s; reason = r; } };

    if (AUTO[f.autocomplete] === key) set(98, 'Autocomplete attribute');
    for (const rawAlias of aliases.split('|')) {
      const a = norm(rawAlias);
      if (!a) continue;
      if (label === a) set(95, 'Exact label match');
      else if (a !== 'name' && a !== 'नाम' && a !== 'title' && (' ' + label + ' ').includes(' ' + a + ' ')) {
        set(78, `Label contains "${a}"`);
      }
      if ([f.name, f.id, f.placeholder].some(x => norm(x) === a)) set(74, 'Field attribute match');
    }

    if (f.type === 'email' && key !== 'email') score -= 60;
    if (f.type === 'tel' && key !== 'phone') score -= 60;
    if (f.type === 'url' && !/^(linkedin|github|portfolio|otherUrl)$/.test(key)) score -= 60;

    if (score >= 55 && (!best || score > best.score)) {
      best = { key, score, reason };
    }
  }

  if (!best && Array.isArray(customQA) && customQA.length) {
    for (let i = 0; i < customQA.length; i++) {
      const q = norm(customQA[i]?.question);
      if (!q || !customQA[i]?.answer) continue;
      let score = 0;
      if (label === q) score = 95;
      else if (q.length >= 4 && (label.includes(q) || q.includes(label))) score = 82;
      if (score >= 60 && (!best || score > best.score)) {
        best = { key: `qa_${i}`, score, reason: 'Custom Q&A match' };
      }
    }
  }

  return best;
}

const formatExperienceEntry = e => {
  if (!e) return '';
  const head = [e.role, e.company].filter(Boolean).join(' at ');
  const meta = [e.workMode || e.location, [e.startDate, e.current ? 'Present' : e.endDate].filter(Boolean).join(' - ')].filter(Boolean).join(' | ');
  const header = [head, meta ? `(${meta})` : ''].filter(Boolean).join(' ');
  return [header, e.description].filter(Boolean).join('\n');
};

const formatExperiences = list => (Array.isArray(list) ? list : []).map(formatExperienceEntry).filter(Boolean).join('\n\n');

const formatProjectLine = p => {
  if (!p) return '';
  const head = [p.title, p.subtitle].filter(Boolean).join(' — ');
  const stack = p.techStack ? ` [${p.techStack}]` : '';
  return [head + stack, p.url, p.description].filter(Boolean).join('\n');
};

const formatProjects = list => (Array.isArray(list) ? list : []).map(formatProjectLine).filter(Boolean).join('\n\n');

function combineSkills(p) {
  const parts = [p.skillsSecurity, p.skillsCloud, p.skillsTools, p.skillsProgramming, p.skillsOther]
    .filter(Boolean)
    .flatMap(s => s.split(',').map(x => x.trim()).filter(Boolean));
  const seen = new Set();
  const out = [];
  for (const item of parts) {
    const k = item.toLowerCase();
    if (!seen.has(k)) {
      seen.add(k);
      out.push(item);
    }
  }
  return out.join(', ');
}

function getProfileValue(profile, key) {
  if (!profile || !key) return '';
  let m = key.match(/^exp_(\d+)_(.+)$/);
  if (m) {
    const item = profile.experiences?.[Number(m[1])];
    if (!item) return '';
    if (m[2] === 'current') return item.current ? 'Yes' : '';
    if (m[2] === 'endDate' && item.current && !item.endDate) return 'Present';
    return item[m[2]] || '';
  }
  m = key.match(/^proj_(\d+)_(.+)$/);
  if (m) {
    const item = profile.projects?.[Number(m[1])];
    return item?.[m[2]] || '';
  }
  m = key.match(/^qa_(\d+)$/);
  if (m) {
    return profile.customQA?.[Number(m[1])]?.answer || '';
  }
  if (key === 'currentRole') return profile.currentRole || profile.experiences?.[0]?.role || '';
  if (key === 'currentCompany') return profile.currentCompany || profile.experiences?.[0]?.company || '';
  if (key === 'experienceSummary') return profile.experienceSummary || formatExperiences(profile.experiences);
  if (key === 'projectsSummary') return profile.projectsSummary || formatProjects(profile.projects);
  if (key === 'featuredProject') return profile.featuredProject || formatProjectLine(profile.projects?.[0]);
  if (key === 'skills') return profile.skills || combineSkills(profile);
  if (key === 'location') return profile.location || [profile.city, profile.state, profile.country].filter(Boolean).join(', ');
  return profile[key] || '';
}

function smartTitleCase(name) {
  const words = name.trim().split(/\s+/);
  if (!words.every(w => w === w.toUpperCase() && /[A-Z]/.test(w))) return name.trim();
  return words.map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ');
}

function cleanBullet(line) {
  return line.replace(/^\s*[•\-*▪◦‣●]\s*/, '').trim();
}

function isBullet(line) {
  return /^\s*[•\-*▪◦‣●]\s+/.test(line);
}

const HEADING_MAP = [
  ['summary', /^(?:professional\s+summary|career\s+summary|executive\s+summary|summary|profile\s+summary|about\s+me|objective|career\s+objective)$/i],
  ['skills', /^(?:technical\s+skills|skills|core\s+skills|skills\s*&\s*competencies|key\s+skills|technologies)$/i],
  ['experience', /^(?:work\s+experience|professional\s+experience|experience|internships|work\s+history|employment(?:\s+history)?)$/i],
  ['projects', /^(?:projects|personal\s+projects|key\s+projects|academic\s+projects|selected\s+projects)$/i],
  ['education', /^(?:education|academic\s+background|qualifications|educational\s+qualifications)$/i],
  ['leadership', /^(?:leadership\s*(?:&|and)\s*achievements|leadership|positions\s+of\s+responsibility|extracurricular(?:\s+activities)?)$/i],
  ['achievements', /^(?:achievements|awards(?:\s*(?:&|and)\s*achievements)?|honors|honours|accomplishments)$/i],
  ['certifications', /^(?:certifications|certificates|licenses\s*(?:&|and)\s*certifications|trainings(?:\s*(?:&|and)\s*certifications)?)$/i],
  ['languages', /^(?:languages|spoken\s+languages)$/i]
];

function splitSections(rawLines) {
  const sections = { header: [] };
  let current = 'header';
  for (const line of rawLines) {
    const clean = line.replace(/[:\-–—_]+$/, '').trim();
    const hit = HEADING_MAP.find(([, rx]) => rx.test(clean));
    if (hit) {
      current = hit[0];
      if (!sections[current]) sections[current] = [];
    } else {
      if (!sections[current]) sections[current] = [];
      sections[current].push(line);
    }
  }
  return sections;
}

const DATE_RANGE_RX = /(?:^|[\s|,])((?:(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)[a-z]*\.?\s+)?20\d{2}|(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)[a-z]*\.?\s+\d{4})(?:\s*[-–—to]+\s*((?:(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)[a-z]*\.?\s+)?20\d{2}|Present|Current|Ongoing))?\s*$/i;

function parseExperienceLines(lines) {
  const entries = [];
  let pendingCompany = '';
  let current = null;

  const pushCurrent = () => {
    if (current) {
      current.description = current.bullets.join('\n');
      delete current.bullets;
      entries.push(current);
      current = null;
    }
  };

  for (const line of lines) {
    if (isBullet(line)) {
      if (current) current.bullets.push(cleanBullet(line));
      continue;
    }

    const dm = line.match(DATE_RANGE_RX);
    if (dm) {
      pushCurrent();
      const startDate = dm[1].trim();
      const endRaw = (dm[2] || '').trim();
      const isPresent = /^(present|current|ongoing)$/i.test(endRaw);
      const endDate = isPresent ? 'Present' : (endRaw || startDate);
      let head = line.slice(0, dm.index).replace(/[,\s|]+$/, '').trim();

      let workMode = '';
      let location = '';
      const parenMatch = head.match(/\(([^)]+)\)\s*$/);
      if (parenMatch && /\b(remote|on-?site|hybrid|india|punjab|delhi|bangalore|bengaluru|mumbai|hyderabad|pune|rupnagar|noida|gurgaon|chennai)\b/i.test(parenMatch[1])) {
        const inner = parenMatch[1].trim();
        const parts = inner.split(',').map(s => s.trim()).filter(Boolean);
        const modePart = parts.find(p => /^(remote|on-?site|hybrid)$/i.test(p));
        if (modePart) workMode = modePart;
        const locParts = parts.filter(p => !/^(remote|on-?site|hybrid)$/i.test(p));
        location = locParts.join(', ') || workMode;
        head = head.slice(0, parenMatch.index).trim();
      }

      let role = head;
      let company = '';
      const commaIdx = head.lastIndexOf(',');
      if (commaIdx > 0) {
        role = head.slice(0, commaIdx).trim();
        company = head.slice(commaIdx + 1).trim();
        pendingCompany = '';
      } else if (pendingCompany) {
        company = pendingCompany;
      }

      let employmentType = '';
      if (/\bintern\b/i.test(role)) employmentType = 'Internship';
      else if (/\bfreelance\b/i.test(role + ' ' + head)) employmentType = 'Freelance';
      else if (/\bambassador|lead\b/i.test(role)) employmentType = 'Leadership / Campus Role';

      current = {
        role,
        company,
        employmentType,
        workMode,
        location,
        startDate,
        endDate,
        current: isPresent,
        bullets: []
      };
      continue;
    }

    if (current && current.bullets.length > 0 && !/[.!?]$/.test(current.bullets[current.bullets.length - 1]) && !/\b(pvt\.?\s*ltd\.?|inc\.?|llc|corp\.?)\b/i.test(line)) {
      current.bullets[current.bullets.length - 1] += ' ' + line.trim();
      continue;
    }

    pushCurrent();
    pendingCompany = line.trim();
  }
  pushCurrent();
  return entries;
}

function parseProjectLines(lines) {
  const projects = [];
  let current = null;

  const pushCurrent = () => {
    if (current) {
      current.description = current.bullets.join('\n');
      delete current.bullets;
      projects.push(current);
      current = null;
    }
  };

  for (const line of lines) {
    if (isBullet(line)) {
      if (current) current.bullets.push(cleanBullet(line));
      continue;
    }

    if (current && current.bullets.length > 0 && !/[.!?]$/.test(current.bullets[current.bullets.length - 1]) && !/[|]/.test(line)) {
      current.bullets[current.bullets.length - 1] += ' ' + line.trim();
      continue;
    }

    pushCurrent();
    let raw = line.trim();
    let techStack = '';
    const pipeIdx = raw.indexOf('|');
    if (pipeIdx > 0) {
      techStack = raw.slice(pipeIdx + 1).trim();
      raw = raw.slice(0, pipeIdx).trim();
    }
    let title = raw;
    let subtitle = '';
    const splitMatch = raw.match(/^([^,–—:]+)[,–—:]\s*(.+)$/);
    if (splitMatch) {
      title = splitMatch[1].trim();
      subtitle = splitMatch[2].trim();
    }
    current = { title, subtitle, techStack, url: '', duration: '', bullets: [] };
  }
  pushCurrent();
  return projects;
}

function parseSkillLines(lines) {
  const text = lines.join('\n');
  const out = {
    skillsSecurity: '',
    skillsCloud: '',
    skillsTools: '',
    skillsProgramming: '',
    skillsOther: ''
  };
  const catRx = /\b(Cybersecurity|Security|Cloud|Tools|Programming|Languages|Frameworks|Databases|Frontend|Backend|AI|ML|Data|Other|DevOps|Platforms)\s*:\s*/gi;
  const matches = [...text.matchAll(catRx)];
  if (matches.length) {
    for (let i = 0; i < matches.length; i++) {
      const cat = matches[i][1].toLowerCase();
      const start = matches[i].index + matches[i][0].length;
      const end = i + 1 < matches.length ? matches[i + 1].index : text.length;
      const val = text.slice(start, end).replace(/,\s*\n\s*/g, ', ').replace(/\s*\n\s*/g, ', ').replace(/,\s*$/, '').trim();
      if (!val) continue;
      if (/cyber|security/.test(cat)) out.skillsSecurity = [out.skillsSecurity, val].filter(Boolean).join(', ');
      else if (/cloud|platform|devops/.test(cat)) out.skillsCloud = [out.skillsCloud, val].filter(Boolean).join(', ');
      else if (/tool/.test(cat)) out.skillsTools = [out.skillsTools, val].filter(Boolean).join(', ');
      else if (/program|language/.test(cat)) out.skillsProgramming = [out.skillsProgramming, val].filter(Boolean).join(', ');
      else out.skillsOther = [out.skillsOther, val].filter(Boolean).join(', ');
    }
  }
  const combined = combineSkills(out) || lines.map(l => cleanBullet(l)).join(', ');
  return { ...out, skills: combined };
}

function parseEducationLines(lines, fullText) {
  const res = {
    university: '',
    degree: '',
    branch: '',
    eduStartYear: '',
    graduationYear: '',
    cgpa: '',
    percentage: '',
    coursework: '',
    class12School: '',
    class12Board: '',
    class12Stream: '',
    class12Year: '',
    class12Score: '',
    class10School: '',
    class10Board: '',
    class10Year: '',
    class10Score: ''
  };

  const eduText = lines.length ? lines.join('\n') : fullText;
  const degMatch = eduText.match(/\b(Bachelor of Technology|Master of Technology|Bachelor of Engineering|Bachelor of Computer Applications|Master of Computer Applications|Bachelor of Science|Master of Science|B\.?\s?Tech|M\.?\s?Tech|BCA|MCA|B\.?\s?Sc|M\.?\s?Sc|MBA|B\.?\s?E\.?)(?:\s+in\s+([^\n,|()]+?))?(?=\s+(?:Expected\s+)?20\d{2}|\s*[-–|,\n]|$)/i);
  if (degMatch) {
    res.degree = degMatch[1].replace(/\s+/g, ' ').trim();
    if (degMatch[2]) res.branch = degMatch[2].trim();
  }

  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (/^coursework\s*:/i.test(l)) {
      res.coursework = l.replace(/^coursework\s*:\s*/i, '').trim();
      continue;
    }
    if (/\b(?:class\s*12|12th|xii|senior\s+secondary|higher\s+secondary|hsc)\b/i.test(l)) {
      const bm = l.match(/\b(CBSE|ICSE|ISC|IB|State Board|[A-Z]{2,6}\s+Board)\b/i);
      if (bm) res.class12Board = bm[1];
      const ym = l.match(/\b(19|20)\d{2}\b/g);
      if (ym) res.class12Year = ym.at(-1);
      const sm = l.match(/(\d{2,3}(?:\.\d+)?\s*%|\bCGPA\D{0,6}\d(?:\.\d+)?)/i);
      if (sm) res.class12Score = sm[1];
      let stream = l
        .replace(/.*?(?:class\s*12|12th|xii|senior\s+secondary|higher\s+secondary|hsc)/i, '')
        .replace(/\((?:CBSE|ICSE|ISC|IB|[^)]+)\)/gi, '')
        .replace(/\b(19|20)\d{2}\b/g, '')
        .replace(/^[\s,:-]+|[\s,:-]+$/g, '')
        .trim();
      if (stream) res.class12Stream = stream;
      continue;
    }
    if (/\b(?:class\s*10|10th|x\b|matric|ssc)\b/i.test(l) && !/\b(?:12|xii|senior|higher)\b/i.test(l)) {
      const bm = l.match(/\b(CBSE|ICSE|IB|State Board|[A-Z]{2,6}\s+Board)\b/i);
      if (bm) res.class10Board = bm[1];
      const ym = l.match(/\b(19|20)\d{2}\b/g);
      if (ym) res.class10Year = ym.at(-1);
      const sm = l.match(/(\d{2,3}(?:\.\d+)?\s*%|\bCGPA\D{0,6}\d(?:\.\d+)?)/i);
      if (sm) res.class10Score = sm[1];
      continue;
    }
    if (/\b(university|institute|college)\b/i.test(l) && !res.university) {
      res.university = l.trim();
      continue;
    }
    if (/\b(school|vidyalaya|academy|convent|public school|high school|kendriya)\b/i.test(l)) {
      if (!res.class12School) res.class12School = l.trim();
      if (!res.class10School) res.class10School = l.trim();
    }
  }

  if (!res.university) {
    res.university = fullText.split('\n').map(s => s.trim()).find(l => /\b(university|institute|college)\b/i.test(l)) || '';
  }

  const collegeLines = lines.filter(l => !/\b(class\s*1[02]|10th|12th|school|vidyalaya|cbse|icse|ssc|hsc)\b/i.test(l));
  const eduLineText = (collegeLines.length ? collegeLines : (fullText.match(/(?:graduat\w*|expected|passing|B\.?\s?Tech|M\.?\s?Tech|BCA|MCA|B\.?\s?Sc)[^\n]*/gi) || [])).join(' ');
  const years = eduLineText.match(/20\d\d/g);
  if (years && years.length) {
    res.graduationYear = String(Math.max(...years.map(Number)));
    if (years.length > 1) res.eduStartYear = String(Math.min(...years.map(Number)));
  }

  const cgpaM = eduText.match(/\bCGPA\D{0,10}(\d(?:\.\d+)?|10(?:\.0+)?)/i) || fullText.match(/\bCGPA\D{0,10}(\d(?:\.\d+)?|10(?:\.0+)?)/i);
  if (cgpaM) res.cgpa = cgpaM[1];

  return res;
}

function parseLeadershipAndAchievements(leadershipLines, achievementLines) {
  const all = [...leadershipLines, ...achievementLines];
  const merged = [];
  for (const line of all) {
    if (isBullet(line)) merged.push(cleanBullet(line));
    else if (merged.length && /^[a-z0-9(]/.test(line)) merged[merged.length - 1] += ' ' + line.trim();
    else merged.push(line.trim());
  }
  const lead = [];
  const ach = [];
  for (const item of merged) {
    const isLead = /\b(president|vice president|lead|head|coordinator|captain|founder|secretary|ambassador|club|volunteer|committee)\b/i.test(item);
    const isAch = /\b(winner|won|1st|2nd|3rd|first|second|third|cleared|finalist|hackathon|ctf|participant|awarded|prize|rank|scholar|medal)\b/i.test(item);
    if (isLead && !isAch) lead.push(item);
    else if (isAch && !isLead) ach.push(item);
    else if (isLead && isAch) {
      if (leadershipLines.some(l => l.includes(item.slice(0, 18)))) lead.push(item);
      else ach.push(item);
    } else if (achievementLines.length && !leadershipLines.length) {
      ach.push(item);
    } else {
      lead.push(item);
    }
  }
  return {
    leadership: lead.join('\n'),
    achievements: ach.join('\n')
  };
}

function extract(t) {
  const text = String(t || '').replace(/\r\n?/g, '\n');
  const rawLines = text.split('\n').map(s => s.trim()).filter(Boolean);
  const sections = splitSections(rawLines);
  const headerLines = sections.header || [];
  const headerText = headerLines.join('\n');
  const get = (rx, src = text) => (src.match(rx) || [])[0] || '';

  const nameRaw = rawLines.slice(0, 6).find(l => /^[A-Za-z.']+( [A-Za-z.']+){1,3}$/.test(l) && !/resume|curriculum/i.test(l)) || '';
  const fullName = nameRaw ? smartTitleCase(nameRaw) : '';
  const nameParts = fullName.split(' ').filter(Boolean);

  let headline = '';
  if (headerLines.length > 1) {
    const cand = headerLines.find(l => l !== nameRaw && !/@/.test(l) && !/\+?\d[\d\s-]{7,}/.test(l) && !/\b(linkedin|github|\.com|\.app|\.io|\.dev)\b/i.test(l) && /\|/.test(l));
    if (cand) headline = cand;
  }

  const email = get(/[\w.+-]+@[\w-]+(\.[\w-]+)+/, headerText) || get(/[\w.+-]+@[\w-]+(\.[\w-]+)+/);
  const phone = get(/(?<!\d)(\+91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}(?!\d)/, headerText) ||
    get(/\+\d[\d\s-]{8,15}\d/, headerText) ||
    get(/(?<!\d)(\+91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}(?!\d)/) ||
    get(/\+\d[\d\s-]{8,15}\d/);

  let location = '';
  let city = '';
  let state = '';
  let country = '';
  for (const l of headerLines) {
    if (l === nameRaw || l === headline) continue;
    for (const seg of l.split(/[|•·]/).map(s => s.trim()).filter(Boolean)) {
      if (!/@/.test(seg) && !/\d{5,}/.test(seg) && !/\.(com|in|org|io|dev|app|net)\b/i.test(seg) && /,/.test(seg)) {
        location = seg;
        const parts = seg.split(',').map(s => s.trim()).filter(Boolean);
        if (parts.length >= 3) {
          city = parts[0];
          state = parts[1];
          country = parts[2];
        } else if (parts.length === 2) {
          city = parts[0];
          country = parts[1];
          if (/punjab|delhi|maharashtra|karnataka|telangana|tamil nadu|uttar pradesh|haryana|rajasthan|gujarat|kerala|west bengal/i.test(parts[0])) {
            state = parts[0];
          }
        }
        break;
      }
    }
    if (location) break;
  }

  const liRaw = get(/(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/[\w%-]+/i);
  const linkedin = liRaw ? (/^https?:\/\//i.test(liRaw) ? liRaw : 'https://' + liRaw.replace(/^www\./i, '')) : '';
  const ghRaw = get(/(?:https?:\/\/)?(?:www\.)?github\.com\/[\w-]+/i);
  const ghClean = ghRaw.replace(/^https?:\/\/(www\.)?/i, '');
  const github = ghClean ? 'https://' + ghClean : '';
  const githubUser = ghClean ? (ghClean.split('/')[1] || '') : '';

  let portfolio = '';
  const urlCandidates = text.match(/(?:https?:\/\/)?(?:www\.)?[a-z0-9-]+(?:\.[a-z0-9-]+)+\.(?:app|dev|io|me|site|tech|xyz|vercel\.app|netlify\.app|github\.io|com|in|org)(?:\/[\w./?%&=+#-]*)?/gi) || [];
  for (const u of urlCandidates) {
    const idx = text.indexOf(u);
    if (idx > 0 && text[idx - 1] === '@') continue;
    if (/linkedin\.com|github\.com|gmail\.com|yahoo\.com|outlook\.com|hotmail\.com|edu\.in/i.test(u)) continue;
    portfolio = /^https?:\/\//i.test(u) ? u : 'https://' + u;
    break;
  }

  const summary = (sections.summary || []).join(' ').replace(/\s+/g, ' ').trim();
  const skillData = sections.skills?.length
    ? parseSkillLines(sections.skills)
    : { skillsSecurity: '', skillsCloud: '', skillsTools: '', skillsProgramming: '', skillsOther: '', skills: (text.match(/skills\s*:?\s*\n?([^\n]+)/i) || [])[1] || '' };

  const experiences = parseExperienceLines(sections.experience || []);
  const projects = parseProjectLines(sections.projects || []);
  const eduData = parseEducationLines(sections.education || [], text);
  const { leadership, achievements } = parseLeadershipAndAchievements(sections.leadership || [], sections.achievements || []);
  const certifications = (sections.certifications || []).map(l => cleanBullet(l)).join('\n');
  const languages = (sections.languages || []).map(l => cleanBullet(l)).join(', ');

  return {
    fullName,
    firstName: nameParts[0] || '',
    middleName: nameParts.length > 2 ? nameParts.slice(1, -1).join(' ') : '',
    lastName: nameParts.length > 1 ? nameParts.at(-1) : '',
    headline,
    email,
    phone,
    city,
    state,
    country,
    location,
    postalCode: '',
    address: '',
    linkedin,
    github,
    githubUser,
    portfolio,
    otherUrl: '',
    summary,
    objective: '',
    ...skillData,
    languages,
    currentRole: experiences[0]?.role || '',
    currentCompany: experiences[0]?.company || '',
    totalExperience: experiences.length ? `${experiences.length} role(s) / internships` : '',
    experienceSummary: formatExperiences(experiences),
    experiences,
    featuredProject: formatProjectLine(projects[0]),
    projectsSummary: formatProjects(projects),
    projects,
    ...eduData,
    leadership,
    achievements,
    certifications,
    availability: '',
    workModePref: '',
    preferredLocation: '',
    workAuthorization: '',
    willingToRelocate: '',
    expectedSalary: '',
    whyHireMe: '',
    customQA: []
  };
}

if (typeof module !== 'undefined') {
  module.exports = {
    SECTIONS,
    F,
    match,
    extract,
    norm,
    getProfileValue,
    combineSkills,
    formatExperiences,
    formatProjects
  };
}
