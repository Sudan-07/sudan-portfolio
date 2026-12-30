/**
 * Central portfolio config — edit this single file to update your site.
 */
export const PROFILE = {
  name: 'Sudan Poudel',
  initials: 'SP',
  handle: '@Sudan-07',
  domain: 'sudanpoudel.com.np',
  role: 'BCA Student & Full-Stack Web Developer',
  tagline: 'Building clean, practical web systems — from Nepal.',
  summary:
    'Pursuing a Bachelor in Computer Applications (BCA) under Tribhuvan University. I turn everyday operational problems into minimal, reliable full-stack applications using React, Node.js, and MySQL.',
  location: 'Nepal',
  timezone: 'Asia/Kathmandu',
  availability: 'Available for select projects',
  email: 'Sudanpoudel058@gmail.com',
  links: {
    github: 'https://github.com/Sudan-07',
    linkedin: 'https://www.linkedin.com/in/poudelsudan/',
    facebook: 'https://www.facebook.com/profile.php?id=61598205113768',
    hajirflow: 'https://github.com/Sudan-07/hajirflow',
  },
  // Web3Forms public access key (reads from .env -> VITE_WEB3FORMS_KEY).
  // Get a free key in 30 seconds at https://web3forms.com using Sudanpoudel058@gmail.com.
  web3formsKey: import.meta.env.VITE_WEB3FORMS_KEY || '',
};

export const TECH_STACK = [
  { name: 'React', category: 'Frontend', level: 'Core' },
  { name: 'Vite', category: 'Frontend', level: 'Core' },
  { name: 'Tailwind CSS', category: 'Frontend', level: 'Core' },
  { name: 'JavaScript', category: 'Language', level: 'Core' },
  { name: 'Node.js', category: 'Backend', level: 'Core' },
  { name: 'Express.js', category: 'Backend', level: 'Core' },
  { name: 'MySQL', category: 'Database', level: 'Core' },
  { name: 'REST APIs', category: 'Backend', level: 'Core' },
  { name: 'JWT Auth', category: 'Security', level: 'Core' },
  { name: 'Recharts', category: 'Frontend', level: 'UI' },
  { name: 'Git & GitHub', category: 'Workflow', level: 'Tools' },
  { name: 'HTML & CSS', category: 'Frontend', level: 'Core' },
];

export const FLAGSHIP_PROJECT = {
  id: 'hajirflow',
  badge: 'Flagship Project · TU BCA 4th Sem',
  title: 'HajirFlow',
  subtitle: 'Staff Attendance & HR Management System',
  description:
    'A full-stack HR and attendance platform built specifically for Nepali workplaces — combining GPS-geofenced check-ins, Nepal Labour Act 2074 leave policies, and automated 15-day semi-monthly NPR payroll.',
  repoUrl: 'https://github.com/Sudan-07/hajirflow',
  tech: [
    'React 18',
    'Vite',
    'Tailwind CSS',
    'Recharts',
    'Node.js',
    'Express.js',
    'MySQL',
    'JWT + bcrypt',
  ],
  highlights: [
    {
      label: 'GPS Geofencing',
      title: 'Haversine Distance Check',
      detail:
        'Validates staff check-in/out right from the browser against office coordinates (R = 6,371,000 m), rejecting out-of-range attempts and classifying Present, Late, or Half-Day.',
    },
    {
      label: 'Labour Act 2074',
      title: 'Nepal Leave Engine',
      detail:
        'Supports Home Leave (accrual & 90-day carry-forward), Sick Leave (12 days/yr), gender-based Maternity/Paternity, and Mourning (Kriya) leave workflows.',
    },
    {
      label: 'Semi-Monthly Payroll',
      title: 'H1 & H2 NPR Payslips',
      detail:
        'Processes completed H1 (1st–15th) and H2 (16th–End) cycles with 1.5x overtime, PF + Gratuity (10% + 10% + 8.33%) or SSF (11% + 20%), Dashain allowance, and printable A4 payslips.',
    },
    {
      label: 'Role-Based Access',
      title: 'Admin & Staff Portals',
      detail:
        'Separate JWT-protected dashboards for departments, staff records, live attendance monitoring, leave approvals, payroll generation, and office shift settings.',
    },
  ],
  architecture: [
    {
      layer: 'Client UI',
      stack: 'React 18 + Vite + Tailwind + Recharts',
      detail: 'Protected role routes, responsive portals, printable A4 payslip modal, CSV export.',
    },
    {
      layer: 'API & Auth',
      stack: 'Node.js + Express.js + JWT + bcryptjs',
      detail: 'RESTful routes for auth, departments, staff, attendance, leaves, payroll, and settings.',
    },
    {
      layer: 'Domain Engines',
      stack: 'haversine.js · leavePolicy.js · payrollEngine.js',
      detail: 'Pure JS modules handling great-circle radius checks, accrual rules, and NPR deductions.',
    },
    {
      layer: 'Database',
      stack: 'MySQL (mysql2/promise)',
      detail: '6 normalized tables with foreign keys and composite unique constraints.',
    },
  ],
  schema: [
    { name: 'departments', note: 'Org units & structure' },
    { name: 'users', note: 'FK dept_id → departments' },
    { name: 'office_settings', note: 'GPS coords, radius & shift rules' },
    { name: 'attendance', note: 'UNIQUE (user_id, att_date)' },
    { name: 'leaves', note: 'FK user_id, reviewed_by → users' },
    { name: 'payrolls', note: 'UNIQUE (user_id, pay_month, pay_period)' },
  ],
  coreRules: [
    { label: 'Earth Radius (R)', value: '6,371,000 m' },
    { label: 'Half-Day Threshold', value: '< 4 hrs' },
    { label: 'Overtime Rate', value: '1.5× after 8 hrs' },
    { label: 'Pay Cycles', value: 'H1 (1–15) · H2 (16–End)' },
    { label: 'PF + Gratuity', value: '10% + 10% + 8.33%' },
    { label: 'SSF Contribution', value: '11% + 20%' },
  ],
};

/**
 * Add more of your projects here anytime — they'll appear automatically.
 */
export const MORE_PROJECTS = [
  {
    title: 'Explore More on GitHub',
    tag: 'Open Source',
    description:
      'Browse my repositories, experiments, and coursework builds as I continue shipping new full-stack projects.',
    tech: ['JavaScript', 'Web Dev', 'SQL'],
    href: 'https://github.com/Sudan-07',
    cta: 'Visit github.com/Sudan-07',
  },
];

export const JOURNEY = [
  {
    period: 'Present',
    title: 'Launching Digital Presence',
    place: 'sudanpoudel.com.np',
    description:
      'Launching my personal portfolio and full-stack projects as fast, accessible web applications built for clarity and real-world use.',
  },
  {
    period: 'BCA 4th Sem',
    title: 'Built HajirFlow HR & Attendance System',
    place: 'Tribhuvan University · Full-Stack Project',
    description:
      'Engineered a GPS-geofenced attendance, Nepal Labour Act 2074 leave, and 15-day semi-monthly NPR payroll platform using React, Express, and MySQL.',
  },
  {
    period: 'Ongoing',
    title: 'Bachelor in Computer Applications (BCA)',
    place: 'Nepal · Tribhuvan University',
    description:
      'Strengthening fundamentals across software engineering, database systems, web technologies, and practical system design.',
  },
];
