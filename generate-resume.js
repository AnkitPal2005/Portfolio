// Generates public/resume/Ankit_Pal_Resume.pdf
// Run with: npm run resume
//
// One-page, single-column, ATS-friendly layout. Edit the content
// objects below and re-run the script to regenerate the PDF.

import fs from 'fs';
import path from 'path';
import PDFDocument from 'pdfkit';

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const profile = {
  name: 'Ankit Pal',
  title: 'Software Engineer  ·  Full Stack Developer',
  contacts: [
    { text: 'ap70232789@gmail.com', link: 'mailto:ap70232789@gmail.com' },
    { text: '+91 88180 65531', link: 'tel:+918818065531' },
    { text: 'Yamunanagar, Haryana, India' },
  ],
  links: [
    { text: 'github.com/AnkitPal2005', link: 'https://github.com/AnkitPal2005' },
    { text: 'linkedin.com/in/ankit-pal-971859280', link: 'https://www.linkedin.com/in/ankit-pal-971859280' },
    { text: 'Portfolio', link: 'https://resilient-tartufo-4cc27d.netlify.app' },
  ],
};

const summary =
  'Software Engineer at WottaCore Digital Solutions building production web applications with ASP.NET Core, ' +
  'Angular, React and Node.js. Experienced across the stack: frontend, REST APIs, SQL Server and PostgreSQL ' +
  'database design, authentication and role-based authorization, and testing of live applications.';

const skills = [
  ['Programming', 'C#, JavaScript, TypeScript, C/C++, SQL'],
  ['Frontend', 'Angular, React.js, HTML5, CSS3, Bootstrap, jQuery, Razor Views'],
  ['Backend', '.NET, ASP.NET Core MVC, ASP.NET Core Web API, Node.js, Express.js, REST APIs'],
  ['Databases', 'SQL Server, PostgreSQL, MongoDB, Dapper'],
  ['Security', 'ASP.NET Core Identity, JWT, Role-Based Authorization'],
  ['Tools & Practices', 'Git, GitHub, VS Code, Manual Testing, Bug Tracking, Agile'],
  ['Spoken Languages', 'English (professional), Hindi (native)'],
];

const experience = [
  {
    role: 'Software Engineer',
    company: 'WottaCore Digital Solutions',
    period: 'Mar 2026 – Present',
    points: [
      'Build enterprise web applications with ASP.NET Core and Angular.',
      'Design secure REST APIs, role-based authentication and database schemas.',
      'Optimise SQL Server and PostgreSQL queries for production workloads.',
      'Ship features with product and development teams in an Agile workflow.',
    ],
  },
  {
    role: 'Software Developer Intern',
    company: 'WottaCore Digital Solutions',
    period: 'Jan 2026 – Mar 2026',
    points: [
      'Developed Angular components and pages for dynamic user portals.',
      'Worked on ASP.NET Core backend services and database design.',
      'Handled API integration, feature enhancements and manual testing on production applications.',
    ],
  },
  {
    role: 'Industrial Trainee – Web Development',
    company: 'CodeQuotient',
    period: 'Jul 2025 – Sep 2025',
    points: [
      'Built full stack applications with Node.js, Express.js and MongoDB.',
      'Developed responsive interfaces and REST APIs on sprint schedules.',
    ],
  },
  {
    role: 'Summer Trainee – Frontend Development',
    company: 'CodeQuotient',
    period: 'Jul 2024 – Aug 2024',
    points: [
      'Strengthened fundamentals in HTML5, CSS3 and modern JavaScript.',
      'Built mini projects including a stopwatch and an online code compiler.',
    ],
  },
];

const projects = [
  {
    name: 'School Management System',
    tech: 'ASP.NET Core MVC, Dapper, SQL Server, Identity',
    link: 'https://github.com/AnkitPal2005',
    text: 'Education ERP with admin, teacher and student portals, attendance and notes, dashboards and PDF reports.',
  },
  {
    name: 'Teacher Management System',
    tech: 'ASP.NET Core MVC, Dapper, SQL Server',
    link: 'https://github.com/AnkitPal2005',
    text: 'Teacher records manager with CRUD operations, server-side validation, search and filtering.',
  },
  {
    name: 'Resume Builder',
    tech: 'ASP.NET Core MVC, SQL Server, jQuery',
    link: 'https://github.com/AnkitPal2005',
    text: 'Template-based resume designer that turns user input into a formatted, downloadable PDF resume.',
  },
  {
    name: 'Text Editor',
    tech: 'React.js, Node.js, Express.js, MongoDB',
    link: 'https://github.com/AnkitPal2005/Text-Editor',
    text: 'Rich text editor with a formatting toolbar and secure, persistent document storage.',
  },
  {
    name: 'Schedule Sync',
    tech: 'Node.js, Express.js, MongoDB',
    link: 'https://github.com/AnkitPal2005/time-table-mng',
    text: 'Conflict-free staff timetable manager with a leave approval workflow and role-based access control.',
  },
];

const education = [
  {
    degree: 'BCA – Cloud Technology & Information Security',
    school: 'Kurukshetra University',
    period: '2023 – Present',
    grade: 'CGPA 8.67',
  },
  {
    degree: 'Senior Secondary (Non-Medical)',
    school: 'Govt Model Sanskriti Sr Sec School, Chhachhrauli',
    period: '2022 – 2023',
    grade: '60%',
  },
  {
    degree: 'Secondary Education',
    school: 'Guru Nanak Public School, Chhachhrauli',
    period: '2020 – 2021',
    grade: '93%',
  },
];


/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */

const C = {
  ink: '#111318',
  body: '#33363d',
  muted: '#6b6f78',
  accent: '#2563eb',
  rule: '#d9dce1',
};

const PAGE_W = 595.28;
const M = 46; // side margin
const W = PAGE_W - M * 2;

const outDir = path.join(process.cwd(), 'public', 'resume');
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, 'Ankit_Pal_Resume.pdf');

const doc = new PDFDocument({
  size: 'A4',
  margins: { top: 42, bottom: 36, left: M, right: M },
  info: {
    Title: 'Ankit Pal – Resume',
    Author: 'Ankit Pal',
    Subject: 'Software Engineer · Full Stack Developer',
    Keywords: 'ASP.NET Core, Angular, React, Node.js, C#, SQL Server, PostgreSQL, Full Stack',
  },
});
let pageCount = 1;
doc.on('pageAdded', () => { pageCount += 1; });
doc.pipe(fs.createWriteStream(outPath));

// Joins items with a separator on one line; items may be links.
function inlineList(items, { font = 'Helvetica', size = 9, color = C.body, linkColor = C.body } = {}) {
  const sep = '   |   ';
  doc.font(font).fontSize(size);
  const full = items.map((i) => i.text).join(sep);
  let x = M + (W - doc.widthOfString(full)) / 2;
  const y = doc.y;
  items.forEach((item, idx) => {
    const w = doc.widthOfString(item.text);
    doc.fillColor(item.link ? linkColor : color).text(item.text, x, y, { lineBreak: false });
    if (item.link) doc.link(x, y, w, size + 2, item.link);
    x += w;
    if (idx < items.length - 1) {
      doc.fillColor(C.rule).text(sep, x, y, { lineBreak: false });
      x += doc.widthOfString(sep);
    }
  });
  doc.x = M;
  doc.y = y + size + 5;
}

function section(title) {
  doc.moveDown(0.75);
  const y = doc.y;
  doc.font('Helvetica-Bold').fontSize(9.5).fillColor(C.accent)
    .text(title.toUpperCase(), M, y, { characterSpacing: 1.1 });
  const lineY = doc.y + 2;
  doc.moveTo(M, lineY).lineTo(M + W, lineY).lineWidth(0.6).strokeColor(C.rule).stroke();
  doc.y = lineY + 7;
  doc.x = M;
}

// Bold left title + optional muted middle + right-aligned date on one baseline.
function headingRow(left, right, { sub, size = 10 } = {}) {
  const y = doc.y;
  doc.font('Helvetica').fontSize(9).fillColor(C.muted)
    .text(right, M, y + 0.5, { width: W, align: 'right' });
  doc.font('Helvetica-Bold').fontSize(size).fillColor(C.ink)
    .text(left, M, y, { continued: Boolean(sub), lineBreak: true });
  if (sub) {
    doc.font('Helvetica').fontSize(size - 0.5).fillColor(C.body).text(`  ·  ${sub}`);
  }
  doc.x = M;
}

function bullet(text) {
  const y = doc.y + 1.5;
  doc.font('Helvetica').fontSize(9.2).fillColor(C.body);
  doc.circle(M + 4, y + 4.2, 1.3).fill(C.muted);
  doc.fillColor(C.body).text(text, M + 13, y, { width: W - 13, lineGap: 1 });
  doc.x = M;
}

/* Header ----------------------------------------------------------- */

doc.font('Helvetica-Bold').fontSize(24).fillColor(C.ink)
  .text(profile.name, M, 40, { width: W, align: 'center', characterSpacing: 0.3 });
doc.moveDown(0.15);
doc.font('Helvetica').fontSize(11).fillColor(C.accent)
  .text(profile.title, { width: W, align: 'center' });
doc.moveDown(0.55);
inlineList(profile.contacts);
inlineList(profile.links, { linkColor: C.accent });

/* Summary ---------------------------------------------------------- */

section('Summary');
doc.font('Helvetica').fontSize(9.5).fillColor(C.body)
  .text(summary, M, doc.y, { width: W, lineGap: 1.6, align: 'justify' });

/* Skills ----------------------------------------------------------- */

section('Technical Skills');
skills.forEach(([label, value]) => {
  const y = doc.y;
  doc.font('Helvetica-Bold').fontSize(9.2).fillColor(C.ink).text(label, M, y, { width: 100 });
  doc.font('Helvetica').fontSize(9.2).fillColor(C.body).text(value, M + 100, y, { width: W - 100, lineGap: 1 });
  doc.y += 2.5;
  doc.x = M;
});

/* Experience ------------------------------------------------------- */

section('Experience');
experience.forEach((job, i) => {
  if (i > 0) doc.moveDown(0.5);
  headingRow(job.role, job.period, { sub: job.company });
  doc.moveDown(0.15);
  job.points.forEach(bullet);
});

/* Projects --------------------------------------------------------- */

section('Projects');
projects.forEach((p, i) => {
  if (i > 0) doc.moveDown(0.45);
  const y = doc.y;
  doc.font('Helvetica-Bold').fontSize(10).fillColor(C.ink).text(p.name, M, y, { continued: true });
  doc.font('Helvetica-Oblique').fontSize(8.8).fillColor(C.muted).text(`   ${p.tech}`);
  // GitHub link at the right edge of the title row
  doc.font('Helvetica').fontSize(8.8);
  const label = 'GitHub';
  const lw = doc.widthOfString(label);
  doc.fillColor(C.accent).text(label, M + W - lw, y + 0.8, { lineBreak: false });
  doc.link(M + W - lw, y, lw, 11, p.link);
  doc.x = M;
  doc.y = y + 13;
  doc.font('Helvetica').fontSize(9.2).fillColor(C.body)
    .text(p.text, M, doc.y, { width: W, lineGap: 1 });
});

/* Education -------------------------------------------------------- */

section('Education');
education.forEach((e, i) => {
  if (i > 0) doc.moveDown(0.3);
  headingRow(e.degree, e.period, { sub: `${e.school}  ·  ${e.grade}`, size: 9.8 });
});

doc.end();

const pages = pageCount;
console.log(`Resume written to ${path.relative(process.cwd(), outPath)} (${pages} page${pages > 1 ? 's' : ''})`);
