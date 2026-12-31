const test = require('node:test');
const a = require('node:assert');
const { match, extract, getProfileValue } = require('../core.js');

test('matching safety and standard fields', () => {
  for (const [label, key, section, sectionIndex] of [
    ['Candidate Name', 'fullName'],
    ['Email ID *', 'email'],
    ['Mobile No.', 'phone'],
    ['YOP', 'graduationYear'],
    ['GitHub Username', 'githubUser'],
    ['Portfolio URL', 'portfolio'],
    ['Professional Summary', 'summary'],
    ['Cybersecurity Skills', 'skillsSecurity'],
    ['Relevant Coursework', 'coursework'],
    ['12th Board', 'class12Board'],
    ['12th Stream', 'class12Stream'],
    ['10th Passing Year', 'class10Year'],
    ['Leadership & Extracurriculars', 'leadership'],
    ['Achievements & Hackathons', 'achievements'],
    ['Preferred Location', 'preferredLocation'],
    ['Expected CTC', 'expectedSalary'],
    ['Role / Job Title', 'exp_0_role', 'Work Experience > Experience 1', 0],
    ['Company Name', 'exp_1_company', 'Work Experience > Experience 2', 1],
    ['Tech Stack', 'proj_0_techStack', 'Projects > Project 1', 0],
    ['Project URL', 'proj_1_url', 'Projects > Project 2', 1],
    ["Father's Name", null],
    ['Company Name', null],
    ['Name', null, 'Emergency Contact'],
    ['College Email', null],
    ['GitHub Project URL', null],
    ['School Name', null],
    ['Percentage', null],
    ['OTP', null],
    ['Aadhaar Number', null]
  ]) {
    a.equal(match({ label, section, sectionIndex, type: 'text' })?.key ?? null, key, label);
  }
});

test('matching custom Q&A fallback', () => {
  const qa = [{ question: 'How did you hear about us?', answer: 'LinkedIn' }];
  a.equal(match({ label: 'How did you hear about us?', type: 'text' }, qa)?.key, 'qa_0');
});

test('basic extraction', () => {
  const p = extract('Asha Verma\nasha@example.com | +91 98765 43210\nlinkedin.com/in/asha github.com/asha\nExample University\nB.Tech 2022 - 2026\nCGPA: 8.4');
  a.deepEqual(
    [p.fullName, p.phone, p.githubUser, p.graduationYear, p.cgpa],
    ['Asha Verma', '+91 98765 43210', 'asha', '2026', '8.4']
  );
});

test('full multi-section resume extraction', () => {
  const sampleResume = `
AADITYA KUMAR
Cybersecurity Analyst Intern | Microsoft Azure | Artificial Intelligence
Punjab, India | +91-8076884536 | adityakumar1215225@gmail.com
linkedin.com/in/aadityakumarvats | github.com/AadityaZenith | aaditya-kumar-portfolio.vercel.app
PROFESSIONAL SUMMARY
B.Tech Cybersecurity student (expected 2028) with hands-on experience in web application vulnerability assessment, log analysis and incident triage, plus technical training delivery on Microsoft Azure, cybersecurity and data analytics. Completed an AI internship (AICTE, IBM SkillsBuild) and built AI-based security and accessibility projects, including a deepfake detection system.
TECHNICAL SKILLS
Cybersecurity: Vulnerability Assessment, Web Application Security, Network Security, Log Analysis, Incident Triage, Packet Analysis, Security Reporting
Cloud: Microsoft Azure
Tools: Kali Linux, Nmap, Wireshark, Burp Suite, Git, GitHub, VS Code
Programming: Python (basic), JavaScript, HTML, CSS Other: Artificial Intelligence, Linux, Data Cleaning, Data Visualization
EXPERIENCE
RACE of Advance Computing Education Pvt. Ltd.
Technical Trainer & Operations Associate Intern Jul 2026 - Oct 2026
• Delivered technical training sessions on Microsoft Azure, cybersecurity and data analytics to students.
• Prepared training materials and supported certification preparation through hands-on practicals.
• Maintained training documentation and coordinated with trainers on session schedules.
Technical Trainer (Freelance / Independent Engagement) Feb 2026
• Trained students on Microsoft Azure, cybersecurity and data analytics through live, practical sessions for RACE client programs.
• Designed hands-on labs, workshops and project-based activities.
• Mentored learners on cloud security, threat analysis and data-driven problem solving.
Artificial Intelligence Intern, Edunet Foundation (Remote) May 2026 - Jun 2026
• Completed a 6-week Artificial Intelligence internship in collaboration with AICTE, implemented by Edunet Foundation with IBM
SkillsBuild.
• Applied Python and core AI concepts through the program's structured learning and practical work.
Cybersecurity Intern, RelyTask (Remote) Nov 2025
• Performed vulnerability assessments on web applications using security tools.
• Identified misconfigurations and documented remediation steps in structured reports.
• Assisted with log analysis, incident triage and threat investigation; wrote concise security summaries for analysts.
Google Campus Ambassador | Campus Tech Lead, Google (On-site, Rupnagar, Punjab) Apr 2025 - Jan 2026
• Drove tech awareness and innovation culture on campus; promoted AI tools and modern technologies among students.
• Organized student sessions on Google learning pathways, cloud programs and AI awareness, coordinating outreach to increase participation.
PROJECTS
PRATYAKSH AI, Deepfake Detection System
• Developed AI-based detection of manipulated images, video and audio, reaching over 90% accuracy in early pilot testing.
• Built a browser extension for real-time media authenticity verification; documented a scalable enterprise API roadmap.
Asha, Disaster Relief Platform
• Built a mobile platform for real-time disaster reporting and rescue coordination with AI-based risk mapping of safe zones and vulnerable areas.
• Implemented offline support using local storage and background synchronization.
VAANI, Thought-to-Speech AI System
• Led development of an assistive intent-to-speech system with a simulated EEG input pipeline, AI intent detection and real-time text-to-speech output.
HM Innovation, Corporate Website | HTML, CSS, JavaScript
• Developed a responsive corporate website with a clean UI/UX for professional branding.
EDUCATION
Bachelor of Technology in Cybersecurity Expected 2028
Lamrin Tech Skills University, Punjab, India
Coursework: Data Structures, Information Security Fundamentals, Networking, Operating Systems, Web Development
Class 12 (CBSE), PCM + Computer Science 2022
Class 10 (CBSE) 2020
Acharya Tulsi Sarvodaya Bal Vidyalaya, New Delhi, India
LEADERSHIP & ACHIEVEMENTS
• President, DevNest Club (2025 - Present); awarded Best Club, 2026
• Winner, Prototype Presentation, Engineering Day (2024); Smart India Hackathon, Internal Round Cleared (2024); CTF Pre-Screening Participant, EscalateX V2 (2024)
`;

  const p = extract(sampleResume);
  a.equal(p.fullName, 'Aaditya Kumar');
  a.equal(p.firstName, 'Aaditya');
  a.equal(p.lastName, 'Kumar');
  a.equal(p.headline, 'Cybersecurity Analyst Intern | Microsoft Azure | Artificial Intelligence');
  a.equal(p.city, 'Punjab');
  a.equal(p.country, 'India');
  a.equal(p.phone, '+91-8076884536');
  a.equal(p.email, 'adityakumar1215225@gmail.com');
  a.equal(p.linkedin, 'https://linkedin.com/in/aadityakumarvats');
  a.equal(p.github, 'https://github.com/AadityaZenith');
  a.equal(p.githubUser, 'AadityaZenith');
  a.equal(p.portfolio, 'https://aaditya-kumar-portfolio.vercel.app');
  a.match(p.summary, /B\.Tech Cybersecurity student/);
  a.match(p.skillsSecurity, /Vulnerability Assessment/);
  a.equal(p.skillsCloud, 'Microsoft Azure');
  a.match(p.skillsTools, /Burp Suite/);
  a.match(p.skillsProgramming, /Python \(basic\)/);
  a.match(p.skillsOther, /Data Visualization/);

  a.equal(p.experiences.length, 5);
  a.equal(p.experiences[0].company, 'RACE of Advance Computing Education Pvt. Ltd.');
  a.equal(p.experiences[0].role, 'Technical Trainer & Operations Associate Intern');
  a.equal(p.experiences[0].startDate, 'Jul 2026');
  a.equal(p.experiences[0].endDate, 'Oct 2026');
  a.equal(p.experiences[1].company, 'RACE of Advance Computing Education Pvt. Ltd.');
  a.equal(p.experiences[2].company, 'Edunet Foundation');
  a.equal(p.experiences[2].workMode, 'Remote');
  a.match(p.experiences[2].description, /IBM SkillsBuild\./);
  a.equal(p.experiences[4].company, 'Google');
  a.equal(p.experiences[4].location, 'Rupnagar, Punjab');

  a.equal(p.projects.length, 4);
  a.equal(p.projects[0].title, 'PRATYAKSH AI');
  a.equal(p.projects[0].subtitle, 'Deepfake Detection System');
  a.equal(p.projects[3].title, 'HM Innovation');
  a.equal(p.projects[3].techStack, 'HTML, CSS, JavaScript');

  a.equal(p.degree, 'Bachelor of Technology');
  a.equal(p.branch, 'Cybersecurity');
  a.equal(p.graduationYear, '2028');
  a.equal(p.university, 'Lamrin Tech Skills University, Punjab, India');
  a.match(p.coursework, /Data Structures/);
  a.equal(p.class12Board, 'CBSE');
  a.equal(p.class12Stream, 'PCM + Computer Science');
  a.equal(p.class12Year, '2022');
  a.equal(p.class10Board, 'CBSE');
  a.equal(p.class10Year, '2020');
  a.equal(p.class12School, 'Acharya Tulsi Sarvodaya Bal Vidyalaya, New Delhi, India');

  a.match(p.leadership, /President, DevNest Club/);
  a.match(p.achievements, /Smart India Hackathon/);

  a.equal(getProfileValue(p, 'exp_2_company'), 'Edunet Foundation');
  a.equal(getProfileValue(p, 'proj_3_techStack'), 'HTML, CSS, JavaScript');
});
