export type Project = {
  slug: string; number: string; title: string; summary: string; maturity: string; developer?: string;
  stack: string[]; systems?: string[]; folders: { name: string; purpose: string; access: string }[];
  setup: string[]; platforms: { name: string; steps: string[] }[];
  practices: string[]; links: { label: string; url: string }[];
};

export const projects: Project[] = [
  {
    slug: 'leadmaster-email-campaign-platform', number: '01', title: 'Internal Email System - LeadMASTER',
    summary: 'An integrated internal email and campaign operations system for announcements, recruitment and service correspondence, contact management, HTML email composition, validated bulk recipients, paced AWS SES SMTP delivery and recipient-level delivery tracking.',
    maturity: 'Live product showcase. Public portfolio content describes the internal email and campaign capabilities; private contacts, message content, sender credentials and operational configuration are excluded.',
    stack: ['Cloudflare Workers', 'Cloudflare Queues', 'Durable Objects', 'D1 Database', 'AWS SES SMTP', 'JavaScript'],
    systems: ['Internal announcements and employee lifecycle notifications','Recruitment, service and customer correspondence','Contact and lead organization','Reusable templates and HTML email composition and preview','Bulk recipient parsing and validation','Campaign review and queue submission','SMTP-only outbound email through AWS SES','Recipient-weighted sending limits and paced dispatch','Retry and dead-letter queue handling','SES delivery, bounce, complaint and delay event tracking','Campaign activity and recipient-level status reporting','Suppression, consent and responsible-sending controls'],
    folders: [
      { name: 'src/', purpose: 'Campaign preparation, recipient validation, queue coordination and SMTP transport modules.', access: 'Public repository' },
      { name: 'docs/', purpose: 'Architecture and operational guidance.', access: 'Public repository' }
    ],
    setup: ['Clone the public repository and inspect its README.', 'Configure AWS SES SMTP credentials as protected Worker secrets.', 'Test recipient validation and paced dispatch with controlled recipients.'],
    platforms: [
      { name: 'Cloudflare Workers', steps: ['Connect the repository.', 'Configure queues and D1.', 'Store SES SMTP secrets.', 'Deploy a preview before production.'] }
    ],
    practices: ['Use SMTP as the only outbound email transport.', 'Validate recipients before queue submission.', 'Keep SMTP credentials out of source control.'],
    links: [{ label: 'Open LeadMASTER', url: 'https://leadmaster.jelvan.pro/' }, { label: 'Public source repository', url: 'https://github.com/DevJel/LeadMASTER' }]
  },
  {
    slug: 'master-ai-multi-agent-workspace', number: '02', title: 'CEO Command — Dashboard & MCP',
    summary: 'Governed multi-agent executive platform: CEO Command dashboard client plus IM THE CEO MCP for department agents, dual report review, compliance, email-review workflows and CEO-private memory.',
    maturity: 'Source and UI implemented in part. MCP Worker health is published; full dashboard production readiness depends on Access, database readiness and dual-reviewer setup.',
    stack: ['Cloudflare Workers', 'MCP', 'Turso', 'Workers AI', 'TypeScript', 'Amazon SES'],
    systems: ['CEO Command executive dashboard','IM THE CEO MCP multi-agent governance','Department agent charters and policy stack','GM and WQC dual report review','Compliance reminders and high-risk decisions','CEO email handler path','CEO-private memory and audit trail'],
    folders: [
      { name: 'CEO_DASHBOARD-/', purpose: 'Executive dashboard presentation layer.', access: 'Public repository' },
      { name: 'IM_THE_CEO_MCP/', purpose: 'Authoritative MCP, departments, reports and compliance tools.', access: 'Public repository' }
    ],
    setup: ['Review CEO Command and IM THE CEO MCP repositories.', 'Configure Cloudflare Access and service credentials separately.', 'Verify /healthz and /readyz before treating the system as production-ready.'],
    platforms: [
      { name: 'Cloudflare Workers', steps: ['Deploy MCP Worker with Turso bindings.', 'Keep dashboard and MCP service identities separate.', 'Enable Access for the CEO surface.'] }
    ],
    practices: ['Dashboard is presentation; MCP is authoritative.', 'Require dual GM and WQC approval of the same report version hash.', 'Never fabricate readiness when Access or database checks fail.'],
    links: [
      { label: 'MCP source repository', url: 'https://github.com/DevJel/IM_THE_CEO_MCP' },
      { label: 'Dashboard source repository', url: 'https://github.com/DevJel/CEO_DASHBOARD-' },
      { label: 'MCP Worker health', url: 'https://im-the-ceo-mcp.imtheceomcp.workers.dev/healthz' }
    ]
  },
  {
    slug: 'proctorava-learning-management-system', number: '03', title: 'LEARNING MANAGEMENT SYSTEM - PROCTORAVA', developer: 'Jelvan R · Developer',
    summary: 'A secure learning, applicant assessment and remote proctoring experience from registration and identity checks through assessment and authorized review.',
    maturity: 'Private product showcase. Identity and assessment data are not public.',
    stack: ['Cloudflare Pages', 'Cloudflare Workers', 'D1 Database', 'Amazon SES', 'Turnstile'],
    systems: ['Applicant registration','Email OTP','Identity capture','Timed assessment','Admin review'],
    folders: [{ name: 'docs/', purpose: 'Architecture and proctoring policy.', access: 'Public-safe documentation only' }],
    setup: ['Use isolated development resources.', 'Never reuse live candidate data in development.'],
    platforms: [{ name: 'Cloudflare Pages and Workers', steps: ['Configure separate D1 databases for preview and production.'] }],
    practices: ['Separate applicant and administrator access.', 'Treat browser signals as review indicators only.'],
    links: [{ label: 'Explore Jels Kitchenwares', url: 'https://jels-kitchenwares.pages.dev/' }]
  },
  {
    slug: 'knowledge-center-system', number: '04', title: 'Knowledge Center System',
    summary: 'A structured technical learning library with topic pages, implementation walkthroughs, diagrams, examples and references.',
    maturity: 'Public source repository and live demonstration are available.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Cloudflare Pages', 'Markdown'],
    systems: ['Topic pages','Learning paths','Reference library'],
    folders: [{ name: 'content/', purpose: 'Learning chapters and samples.', access: 'Public repository' }],
    setup: ['Clone the public repository.', 'Open the entry page locally or deploy to Pages.'],
    platforms: [{ name: 'Cloudflare Pages', steps: ['Connect the public Git repository and deploy.'] }],
    practices: ['Keep chapters independently linkable.', 'Cite official vendor documentation.'],
    links: [{ label: 'Open Knowledge Center', url: 'https://app-bible.jelvan.pro/' }, { label: 'Public source repository', url: 'https://github.com/DevJel/knowledge-center-system' }]
  },
  {
    slug: 'hr-information-system', number: '05', title: 'Bolek HRIS',
    summary: 'Production-oriented Human Resource Information System with SQLite persistence, WebAuthn passkeys, GitHub and Cloudflare Access, directory bulk workflows, leave, travel, payroll calculations and transactional email.',
    maturity: 'Cloudflare Pages frontend is deployed at bolek-hris.pages.dev. Backend origin, mail and full auth paths must be verified in each environment before operational HR use.',
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Node.js', 'SQLite', 'WebAuthn', 'Cloudflare Pages'],
    systems: ['Public marketing landing','Passkey, GitHub and Cloudflare Access auth','Employee directory and bulk actions','Leave and travel workflows','Payroll calculations and attendance snapshots','Transactional SMTP / AWS SES email'],
    folders: [
      { name: 'src/', purpose: 'React SPA, landing, login and authenticated HR views.', access: 'Public repository' },
      { name: 'server/', purpose: 'Express origin, auth, HR API, passkeys, mailer and SQLite helpers.', access: 'Public repository' },
      { name: 'docs/', purpose: 'Architecture, bindings, secrets and deployment guides.', access: 'Public repository' }
    ],
    setup: ['Clone Bolek-HRIS and install dependencies.', 'Configure SESSION_SECRET, APP_URL and database path.', 'Configure GitHub OAuth, Cloudflare Access and/or Turnstile as required.', 'Configure SMTP or AWS SES for transactional mail.'],
    platforms: [
      { name: 'Cloudflare Pages', steps: ['Connect DevJel/Bolek-HRIS.', 'Set ORIGIN_URL for the Pages Function proxy.', 'Deploy the frontend and verify /landing and /login.'] }
    ],
    practices: ['Do not treat a successful Pages deploy as full production readiness.', 'Enforce requireAuth on every HR API route.', 'Keep real employee data out of public demos.'],
    links: [
      { label: 'Open Bolek HRIS preview', url: 'https://bolek-hris.pages.dev' },
      { label: 'Public source repository', url: 'https://github.com/DevJel/Bolek-HRIS' }
    ]
  },
  {
    slug: 'bolekpad-personal-workspace', number: '06', title: 'BolekPad — Project Workspace',
    summary: 'Multi-user project workspace with Kanban boards, list view, task collaboration, CRM contacts, calendar events and a private AI assistant on Cloudflare Pages Functions, D1, Workers AI and Amazon SES SMTP.',
    maturity: 'Live production on https://bolek-pad.pages.dev. Source repository is private. Preview uses a separate D1 database from production.',
    stack: ['Cloudflare Pages Functions', 'D1 Database', 'Workers AI', 'Amazon SES SMTP', 'HTML', 'CSS', 'JavaScript'],
    systems: ['Project selector and workspace snapshot','Kanban columns and drag-and-drop cards','List view with priority and due dates','Task comments, activity and notifications','CRM contacts with batch import','Workspace calendar events','Private AI assistant with confirm-before-apply'],
    folders: [
      { name: 'frontend static assets', purpose: 'Responsive workspace UI.', access: 'Private repository' },
      { name: 'functions/api/', purpose: 'Pages Functions API for auth, projects, tasks, CRM, calendar and assistant.', access: 'Private repository' }
    ],
    setup: ['Use the documented production URL for evaluation.', 'Do not bind preview to the production D1 database.', 'Configure SES SMTP only as encrypted Cloudflare secrets.'],
    platforms: [
      { name: 'Cloudflare Pages', steps: ['Production branch main deploys bolek-pad.', 'Bind DB to bolekpad_prod in production and bolekpad_preview in preview.', 'Verify /api/health after deploy.'] }
    ],
    practices: ['Keep production and preview databases separate.', 'Never expose SMTP credentials to the browser.', 'Require user confirmation before AI-proposed board changes.'],
    links: [
      { label: 'Open BolekPad', url: 'https://bolek-pad.pages.dev' }
    ]
  },
  {
    slug: 'jels-kitchenwares', number: '07', title: 'Jels Kitchenwares',
    summary: 'A responsive kitchenware storefront for discovering glass cookware, reviewing product information and browsing across desktop and mobile.',
    maturity: 'Live storefront showcase. The linked storefront is the primary destination for product browsing.',
    stack: ['Responsive storefront', 'E-commerce', 'Product presentation'],
    systems: ['Glass cookware catalogue','Product information','Responsive shopping experience'],
    folders: [{ name: 'showcase/', purpose: 'Jels Kitchenwares storefront preview and product presentation.', access: 'Public showcase' }],
    setup: ['Use the live Jels Kitchenwares storefront as the product and visual reference.'],
    platforms: [{ name: 'Cloudflare Pages', steps: ['Live storefront: https://jels-kitchenwares.pages.dev/.'] }],
    practices: ['Keep product claims, prices and availability consistent with the live storefront.'],
    links: [{ label: 'Explore Jels Kitchenwares', url: 'https://jels-kitchenwares.pages.dev/' }]
  },
  {
    slug: 'developers-playground-devai', number: '08', title: 'Developers Playground — DevAI',
    summary: 'An AI-assisted developer workspace that combines conversational coding support, project resources, connectors and media tools.',
    maturity: 'Live demonstration patterns exist; treat model routing and credentials as environment-specific.',
    stack: ['Cloudflare Workers', 'Workers AI', 'D1', 'R2', 'Turnstile', 'Amazon SES'],
    systems: ['AI chat','Connectors','Media tools','Usage limits'],
    folders: [{ name: 'proxy/', purpose: 'Authenticated model and tool proxy.', access: 'Server-side only' }],
    setup: ['Configure a server-side proxy for model calls.', 'Set per-user rate limits and authentication.'],
    platforms: [{ name: 'Cloudflare Workers', steps: ['Deploy the proxy with secrets for model providers.'] }],
    practices: ['Keep privileged model calls on the server.', 'Protect shared playgrounds with auth and rate limits.'],
    links: [{ label: 'Open xCoder', url: 'https://app.xcoder.jelvan.pro/' }]
  }
];
