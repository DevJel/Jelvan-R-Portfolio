const CHECK = '/assets/portfolio/check.svg';
const COMPANY_ICON = '/assets/portfolio/briefcase.svg';

/** CORE COMPETENCIES & TECHNICAL SKILLS */
export const strategicHrSkills: { text: string; iconUrl: string }[] = [
  { text: 'Strategic Workforce Planning', iconUrl: CHECK },
  { text: 'End-to-End Talent Acquisition', iconUrl: CHECK },
  { text: 'Employee Relations & Onboarding', iconUrl: CHECK },
  { text: 'HR Compliance & Policy Documentation', iconUrl: CHECK },
  { text: 'Payroll Coordination & Employee Records', iconUrl: CHECK },
  { text: 'HRIS & ATS Administration', iconUrl: CHECK },
];

export const digitalStrategySkills: { text: string; iconUrl: string }[] = [
  { text: 'Meta Developer Products & Platform Support', iconUrl: CHECK },
  { text: 'API Troubleshooting & Application Configuration', iconUrl: CHECK },
  { text: 'Facebook Pixel & Content-Sharing Workflows', iconUrl: CHECK },
  { text: 'Digital Campaign & Platform Strategy', iconUrl: CHECK },
  { text: 'Website & Domain Management', iconUrl: CHECK },
  { text: 'Client Advisory & Technical Support', iconUrl: CHECK },
];

export const aiAutomationSkills: { text: string; iconUrl: string }[] = [
  { text: 'AI-Powered Applications & Assistants', iconUrl: CHECK },
  { text: 'Full-Stack Development (Frontend & Backend)', iconUrl: CHECK },
  { text: 'System Architecture & Database Management', iconUrl: CHECK },
  { text: 'API Development & Secure Integrations', iconUrl: CHECK },
  { text: 'Cloud Infrastructure & Deployment', iconUrl: CHECK },
  { text: 'Workflow Automation & Model Context Protocol (MCP)', iconUrl: CHECK },
];

/** KEY HIGHLIGHTS */
export const keyHighlights: { value: string; label: string }[] = [
  { value: '30K+', label: 'Employees Supported' },
  { value: '6+', label: 'Years International Experience' },
  { value: '30+', label: 'Projects Completed' },
  { value: '100%', label: 'Compliance Rate' },
];

/** PROFESSIONAL EXPERIENCE */
export const professionalExperience: IProfessionalExperience[] = [
  {
    variant: 'withResponsibilities',
    company: 'Freelance / Independent Contractor | Remote Globally',
    companyImg: COMPANY_ICON,
    role: 'Web Developer & AI Solutions Consultant',
    shortSummary:
      'Delivering project-based web development, AI consulting, and digital solutions for international clients.',
    timeFrame: 'November 2021 - Present',
    responsibilities: [
      { text: 'Built responsive websites, client portfolios, email marketing systems, and interactive support tools for international clients.', iconUrl: CHECK },
      { text: 'Developed AI assistants and automation workflows for inquiries, repetitive support, and connected business processes.', iconUrl: CHECK },
      { text: 'Integrated Model Context Protocol (MCP), secure APIs, access controls, and human oversight into practical business workflows.', iconUrl: CHECK },
    ],
  },
  {
    variant: 'withResponsibilities',
    company: 'Operava | Contract | Remote, Philippines',
    companyImg: COMPANY_ICON,
    role: 'AI Engineer / Full Stack Software Developer Lead',
    shortSummary:
      'Led the design and implementation of AI-powered applications, full-stack software solutions, and scalable digital platforms.',
    timeFrame: 'August 2025 - October 2026',
    responsibilities: [
      { text: 'Translated business requirements into functional systems and led end-to-end software delivery.', iconUrl: CHECK },
      { text: 'Integrated modern AI technologies, APIs, cloud infrastructure, and workflow automation.', iconUrl: CHECK },
      { text: 'Worked across frontend and backend engineering, database architecture, API development, deployment, and technical leadership.', iconUrl: CHECK },
    ],
  },
  {
    variant: 'withResponsibilities',
    company: 'Concentrix Malaysia | Full-time | Hybrid, Malaysia',
    companyImg: COMPANY_ICON,
    role: 'Meta Developers Support / English Advisor',
    shortSummary:
      'Provided technical support for Meta Developer products and platform integrations, with a focus on troubleshooting and client guidance.',
    timeFrame: 'July 2024 - October 2026',
    responsibilities: [
      { text: 'Supported Meta Developer products and integrations, including API troubleshooting and application configuration.', iconUrl: CHECK },
      { text: 'Assisted with Facebook Pixel and content-sharing workflows across Meta platform services.', iconUrl: CHECK },
      { text: 'Applied clear English advisory and client communication to support platform functionality.', iconUrl: CHECK },
    ],
  },
  {
    variant: 'withResponsibilities',
    company: 'Teleperformance USA | Remote',
    companyImg: COMPANY_ICON,
    role: 'Offshore, Shared Services HR Specialist',
    shortSummary:
      'Supported HR operations and employee service delivery for a global workforce of more than 30,000 employees.',
    timeFrame: 'January 2022 - May 2024',
    responsibilities: [
      { text: 'Managed end-to-end employee tickets supporting a 30,000+ global workforce.', iconUrl: CHECK },
      { text: 'Coordinated high-volume onboarding of 70+ agents weekly and maintained a 100% audit record.', iconUrl: CHECK },
      { text: 'Administered employee service requests for payroll, recruiting, and operations while improving ticketing and onboarding workflows.', iconUrl: CHECK },
    ],
  },
  {
    variant: 'withResponsibilities',
    company: 'Alorica Performance | Amazon US/UK Account | Manila, Philippines',
    companyImg: COMPANY_ICON,
    role: 'Customer Experience Agent',
    shortSummary:
      'Delivered customer support for Amazon US and UK campaigns under strict service-level requirements.',
    timeFrame: 'July 2019 - October 2021',
    responsibilities: [
      { text: 'Resolved customer concerns involving orders, modifications, billing, cancellations, disputes, and fulfillment delays.', iconUrl: CHECK },
      { text: 'Handled customer cases in line with campaign service-level requirements.', iconUrl: CHECK },
    ],
  },
];

/** EDUCATION */
export const education: {
  degree: string;
  timeFrame: string;
  school: string;
  description: string;
}[] = [
  {
    degree: 'Master in Artificial Intelligence',
    timeFrame: 'January 2024 - 2026',
    school: 'Universidad Isabel I',
    description:
      'Grade: 3.8. Specialization in Business and in Human Resources and Talent Management.',
  },
  {
    degree: 'Master of Business Administration (MBA)',
    timeFrame: 'October 2026 - 2028',
    school: 'Currently enrolled',
    description: 'Started October 2026; expected completion in 2028.',
  },
  {
    degree: 'Bachelor of Science in Information Systems',
    timeFrame: 'March 2019 - March 2021',
    school: 'Institute of Creative Computer Technology (ICCT Colleges)',
    description: 'Undergraduate degree in Information Systems.',
  },
  {
    degree: 'Bachelor of Business Administration, Human Resources Development',
    timeFrame: '2014 - 2018',
    school: 'University of Northern Philippines',
    description: 'Undergraduate degree focused on Human Resources Development.',
  },
  {
    degree: 'Full Stack Software Developer Professional Certificate',
    timeFrame: 'Latest',
    school: 'IBM Course Series | 18 ACE US Semester Credits',
    description: 'Professional certificate in full-stack software development.',
  },
];

/** PROFESSIONAL CERTIFICATIONS & DEVELOPMENT */
export const certifications: { title: string; issuer: string }[] = [
  { title: 'Full Stack Software Developer Professional Certificate', issuer: 'IBM' },
  { title: 'AWS Certified Artificial Intelligence Practitioner', issuer: 'AWS' },
  { title: 'AI Fundamentals for Non-Data Scientists', issuer: 'IBM' },
  { title: 'Certified Human Resource Associate (CHRA)', issuer: 'HREA Philippines' },
  { title: 'Program Management for IT', issuer: 'SHRM Verified' },
  { title: 'Corporate Recruiting Certificate', issuer: 'American Staffing Association (ASA)' },
  { title: 'Generative AI Primer', issuer: 'SHRM Verified' },
  { title: 'Generative AI for HR Professionals', issuer: 'SHRM Verified' },
  { title: 'Six Sigma: Black Belt Certification', issuer: 'NASBA CPE' },
  { title: 'Strategy and Operations Expert', issuer: 'IBM' },
  { title: 'Full Stack Software Developer Assessment', issuer: 'IBM' },
  { title: 'Plan & Prepare to Build AI Solutions on Azure', issuer: 'Microsoft' },
  { title: 'Getting Started as a Full-Stack Web Developer', issuer: 'LinkedIn Learning' },
  { title: 'Leading with Finance', issuer: 'Wharton Online' },
  { title: 'Succeeding as a First-Time Manager', issuer: 'LinkedIn Learning' },
  { title: 'Master Class on Essentials of Kaizen', issuer: 'WARD' },
  { title: 'TEFL / TESOL Pedagogy & Applied Linguistics', issuer: '120-hour certificate' },
];

export type IProfessionalExperience =
  | {
      variant: 'withResponsibilities';
      company: string;
      companyImg: string;
      role: string;
      timeFrame: string;
      shortSummary: string;
      responsibilities: { text: string; iconUrl: string; url?: string }[];
    }
  | {
      variant: 'simple';
      role: string;
      company: string;
      companyImg: string;
      timeFrame: string;
      shortSummary: string;
    };
