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
      { name: 'src/', purpose: 'Campaign preparation, recipient validation, queue coordination and SMTP transport modules.', access: 'Public repository — inspect source and deployment configuration before reuse' },
      { name: 'workers/', purpose: 'Queue consumer and background processing entry points.', access: 'Public repository — environment bindings are account-specific' },
      { name: 'migrations/', purpose: 'Versioned D1 schema for campaigns, message state and delivery events.', access: 'Public repository — never publish real recipient records' },
      { name: 'docs/', purpose: 'Architecture, operational guidance, sending limits and deployment notes.', access: 'Public repository' },
      { name: 'wrangler configuration', purpose: 'Worker bindings, queue configuration and non-secret environment settings.', access: 'Public repository — SMTP credentials remain protected secrets' }
    ],
    setup: ['Clone the public repository and inspect its README and package scripts.', 'Create isolated Cloudflare development resources and apply the documented D1 migrations.', 'Configure AWS SES SMTP credentials as protected Worker secrets; do not use SES API or alternate mail transports.', 'Verify the sender identity and event notification configuration in the intended SES region.', 'Test recipient validation, campaign review, idempotency, pacing, retries and delivery-event correlation with controlled test recipients.', 'Run the repository checks and verify queue backlog, bounce handling and suppression behavior before production use.'],
    platforms: [
      { name: 'Cloudflare Workers', steps: ['Connect the repository to the intended Cloudflare account.', 'Create separate development and production D1 databases and queues.', 'Configure the queue consumer, Durable Object bindings and deployment variables.', 'Store SES SMTP username and password only as Worker secrets.', 'Deploy a preview and test campaign validation, paced dispatch, retries and event correlation before promotion.'] },
      { name: 'Amazon SES SMTP', steps: ['Verify the sender identity in the intended AWS region.', 'Create and store SES SMTP credentials securely.', 'Configure the application to use the regional SES SMTP endpoint only.', 'Configure SES event publishing for delivery, bounce, complaint and delay notifications.', 'Monitor sending quotas, reputation, suppression events and delivery outcomes.'] }
    ],
    practices: ['Use SMTP as the only outbound email transport for this application.', 'Validate and normalize recipients before queue submission.', 'Apply recipient-weighted rate limits and honor the configured SES sending quota.', 'Use idempotency keys and avoid automatically resending accepted or uncertain messages.', 'Honor unsubscribe and suppression records before sending.', 'Keep SMTP credentials and recipient data out of source control and public logs.', 'Monitor bounce and complaint rates and pause campaigns when reputation thresholds are exceeded.'],
    links: [{ label: 'Open Internal Email System - LeadMASTER', url: 'https://leadmaster.jelvan.pro/' }, { label: 'Public source repository', url: 'https://github.com/DevJel/LeadMASTER' }]
  },
  {
    slug: 'master-ai-multi-agent-workspace', number: '02', title: 'Master AI — Multi-Agent Workspace',
    summary: 'A human-reviewed AI workspace pattern for coordinating specialist assistants, preparing drafts and organizing repeatable tasks.',
    maturity: 'Private product showcase. Operational code, prompts, credentials, model routing and internal integrations are not published.',
    stack: ['Cloudflare Workers', 'Workers AI', 'D1', 'Amazon SES SMTP', 'Turnstile', 'AI orchestration'],
    systems: ['HR service desk and employee help assistant','Finance and procurement request triage','Customer support knowledge assistant','IT incident classification and routing','Policy and SOP retrieval with source citations','Workflow orchestration with approval checkpoints','Management reporting and operational insights'],
    folders: [
      { name: 'src/ or app/', purpose: 'Application entry points, interface and user workflows.', access: 'Private source — not downloadable here' },
      { name: 'workers/ or functions/', purpose: 'Server-side request handling, model calls and policy enforcement.', access: 'Private source — sanitized example recommended' },
      { name: 'database/ or migrations/', purpose: 'Versioned schema and migration scripts. Never include real user records.', access: 'Private source — schema examples only' },
      { name: 'docs/', purpose: 'Architecture, prompt lifecycle, evaluation and operator runbooks.', access: 'Public-safe documentation can be shared' },
      { name: '.env.example', purpose: 'Names and descriptions of required variables with blank placeholder values.', access: 'Template only; never real secrets' }
    ],
    setup: ['Use a supported Node.js LTS release and the package manager declared by the project.', 'Copy the example environment file to a local environment file and supply your own development credentials.', 'Create a development database and apply only reviewed migrations.', 'Run linting, type checks, unit tests and model-evaluation fixtures before starting the application.', 'Start with mock model responses; enable a real model provider only after server-side secrets and usage limits are configured.'],
    platforms: [
      { name: 'Cloudflare Workers', steps: ['Create a Worker in your own Cloudflare account.', 'Configure compatibility date, bindings and non-secret variables in wrangler configuration.', 'Create a separate D1 database for development and production; apply migrations to the intended database.', 'Store API keys with Worker secrets, not in source control.', 'Deploy a preview, test authentication, rate limits, model errors and logs, then promote to production.'] },
      { name: 'Vercel', steps: ['Import the sanitized application repository and select the detected framework.', 'Set build and output settings from the project configuration.', 'Add environment variables separately for Preview and Production.', 'Use a protected server-side API route or external Worker for privileged model calls.', 'Deploy Preview, run smoke tests and promote only after review.'] }
    ],
    practices: ['Require human confirmation before external actions or irreversible changes.', 'Treat prompts, retrieved documents and tool outputs as untrusted input.', 'Use per-user authorization, rate limits, quotas and audit events.', 'Keep model credentials server-side and rotate them on a defined schedule.', 'Evaluate quality, refusal behavior, latency and cost using repeatable test sets.', 'Do not log secrets, private prompts or unnecessary personal data.'],
    links: []
  },
  {
    slug: 'proctorava-learning-management-system', number: '03', title: 'LEARNING MANAGEMENT SYSTEM - PROCTORAVA', developer: 'Jelvan R · Developer',
    summary: 'A secure learning, applicant assessment and remote proctoring experience designed to guide candidates from registration and identity checks through assessment and authorized review.',
    maturity: 'Private product showcase. This portfolio guide describes the intended product workflow and architecture; production availability, identity-provider coverage and proctoring controls must be verified against the current deployment before operational use.',
    stack: ['Cloudflare Pages', 'Cloudflare Workers / Pages Functions', 'D1 Database', 'Amazon SES SMTP', 'Cloudflare Turnstile', 'Identity verification integration', 'Browser MediaDevices and Screen Capture APIs'],
    systems: ['Applicant and learner registration','Candidate profile and assessment eligibility','Email OTP access and account verification','Phone-based identity capture and liveness workflow','Assessment scheduling and instruction delivery','Timed assessment sessions and response capture','Browser focus-change and session-integrity events','Recruitment administrator review and outcome management','Notification and candidate communication workflows'],
    folders: [
      { name: 'applicant-portal/', purpose: 'Registration, profile, email verification, assessment instructions and candidate session experience.', access: 'Private application — publish sanitized screenshots only' },
      { name: 'admin-portal/', purpose: 'Restricted recruitment administration, assessment configuration, candidate review and status management.', access: 'Private application — never publish administrator credentials or candidate records' },
      { name: 'functions/ or workers/', purpose: 'Server-side validation, authorization, assessment session handling and provider integrations.', access: 'Private source — share architecture examples only' },
      { name: 'identity-verification/', purpose: 'Phone handoff, identity capture, liveness and verification-provider adapter.', access: 'Sensitive workflow — no identity images or verification data in public examples' },
      { name: 'database/ or migrations/', purpose: 'Candidate, assessment, session and audit-event schema with strict access boundaries.', access: 'Private schema — use synthetic examples only' },
      { name: 'docs/', purpose: 'Candidate instructions, proctoring policy, architecture, operations and incident runbooks.', access: 'Public-safe documentation may be shared after privacy review' }
    ],
    setup: ['Use a supported Node.js LTS version and the package manager declared by the application.', 'Create isolated development and production Cloudflare resources; never reuse live candidate data in development.', 'Configure D1 migrations and test with synthetic applicant and assessment records.', 'Set email delivery and identity-provider credentials only as server-side secrets; do not put credentials in the browser bundle.', 'Configure Turnstile and allowed origins for the correct environment.', 'Test email OTP expiry, resend limits, session authorization, assessment timing and recovery behavior.', 'Test camera, microphone and screen-permission flows across supported browsers and mobile devices.', 'Run accessibility, privacy, security, load and end-to-end checks before any production assessment cohort.'],
    platforms: [
      { name: 'Cloudflare Pages and Workers', steps: ['Connect the authorized repository and configure a preview environment.', 'Create separate D1 databases and apply reviewed migrations independently for preview and production.', 'Bind only the required Worker services and environment-specific resources.', 'Store SES SMTP and identity-provider credentials as server-side secrets; never commit them.', 'Configure Turnstile hostnames, CORS and session protections.', 'Deploy a preview and test applicant, administrator, identity and assessment paths using synthetic records.', 'Promote only after security, privacy, proctoring policy and operational acceptance checks.'] },
      { name: 'Amazon SES', steps: ['Verify the sending domain and required sender identity in the intended AWS region.', 'Configure SMTP credentials as protected server-side secrets.', 'Set verified sender, reply handling, bounce and complaint processing.', 'Test OTP delivery, candidate notices and operational alerts using controlled test addresses.', 'Monitor sending reputation, suppression events and delivery failures.'] }
    ],
    practices: ['Collect only identity and assessment data required for a documented purpose; publish a clear privacy notice and retention schedule.', 'Obtain informed consent and explain camera, microphone, screen capture and focus-change behavior before a monitored session.', 'Request browser permissions only when needed and provide accessible fallback or support paths.', 'Treat focus changes and browser signals as review indicators, not automatic proof of misconduct.', 'Do not claim that browser-only monitoring can prevent all cheating or guarantee identity.', 'Separate applicant access from recruitment administration and enforce authorization on every server request.', 'Protect identity images, liveness results, assessment answers and recordings with encryption, least privilege and short retention.', 'Use audit trails for assessment configuration, reviewer decisions and access to sensitive evidence.', 'Provide reasonable accommodations and a documented process for technical interruptions and appeals.', 'Run cross-browser and mobile testing; do not assume desktop screen capture APIs are available on mobile.'],
    links: []
  },
  {
    slug: 'knowledge-center-system', number: '04', title: 'Knowledge Center System',
    summary: 'A structured technical learning library with topic pages, implementation walkthroughs, diagrams, examples and references.',
    maturity: 'Public source repository and live demonstration are available. Verify current dependencies and deployment configuration before production use.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Cloudflare Pages', 'Markdown'],
    systems: ['Enterprise policy and SOP library','Employee onboarding and role-based learning paths','Training and compliance knowledge hub','IT runbooks and service catalogue','Product and customer support knowledge base','Versioned document and records repository'],
    folders: [
      { name: 'index.html / pages/', purpose: 'Landing page and topic or chapter content.', access: 'Public repository' },
      { name: 'assets/', purpose: 'Stylesheets, scripts, diagrams, icons and images.', access: 'Public repository' },
      { name: 'content/ or docs/', purpose: 'Learning chapters, code samples and reference material.', access: 'Public repository if present' },
      { name: 'README.md', purpose: 'Project overview, prerequisites, local run and deployment instructions.', access: 'Public repository' },
      { name: '.gitignore', purpose: 'Excludes local dependencies, build output and local environment files.', access: 'Public repository' }
    ],
    setup: ['Download or clone the public repository.', 'Inspect package.json and README; install dependencies only if a package manifest exists.', 'For a static site, open the entry page locally or use a local static server.', 'Check every internal link, image path, code sample and responsive breakpoint.', 'Run the repository build command, if defined, before deploying.'],
    platforms: [
      { name: 'Cloudflare Pages', steps: ['Connect the public Git repository.', 'Choose the framework preset or None for a plain static site.', 'Set the build command and output directory to match the repository; do not guess these values.', 'Deploy a preview and check deep links, assets and 404 handling.', 'Attach a custom domain after the preview passes.'] },
      { name: 'Vercel', steps: ['Import the repository.', 'Choose the detected framework or Other for a static site.', 'Set the output directory based on the build configuration.', 'Deploy a preview and test direct navigation to nested chapter URLs.', 'Promote the verified deployment and configure the domain.'] }
    ],
    practices: ['Use semantic headings and accessible navigation.', 'Keep chapters focused, dated and independently linkable.', 'Cite official vendor documentation and mark version-sensitive guidance.', 'Validate code samples and links during content review.', 'Optimize images and avoid embedding credentials or private environment details.'],
    links: [{ label: 'Public source repository', url: 'https://github.com/DevJel/knowledge-center-system' }, { label: 'Open live demonstration', url: 'https://app-bible.jelvan.pro/' }]
  },
  {
    slug: 'hr-information-system', number: '05', title: 'HR Information System',
    summary: 'A modular HR application prototype for employee lifecycle workflows, directory views, onboarding, offboarding and administrative processes.',
    maturity: 'Public repository. Prototype or demo modules must not be treated as production HR, payroll or employee-record software without a full security and compliance review.',
    stack: ['Cloudflare Pages', 'Pages Functions', 'D1 Database', 'JavaScript', 'HTML & CSS'],
    systems: ['Workforce planning and position control','Applicant tracking and recruitment operations','Pre-employment screening and offer management','Onboarding and employee self-service','Employee records, org chart and document management','Time, attendance, shifts and leave management','Performance, learning and career development','Employee relations and case management','Compensation, benefits and payroll integrations','Offboarding, asset recovery and identity access revocation','HR analytics, audit and compliance reporting'],
    folders: [
      { name: 'src/', purpose: 'Application modules for employee and admin workflows.', access: 'Public repository — treat as prototype' },
      { name: 'functions/', purpose: 'Server-side authorization and data access.', access: 'Public repository' },
      { name: 'migrations/', purpose: 'Schema for people and workflow records using synthetic data only.', access: 'Public repository' },
      { name: 'docs/', purpose: 'Module map, security notes and setup.', access: 'Public repository' }
    ],
    setup: ['Clone the repository and install dependencies.', 'Create a development D1 database and apply migrations with synthetic records only.', 'Configure authentication for local development.', 'Run lint, typecheck and tests before starting the app.'],
    platforms: [
      { name: 'Cloudflare Pages', steps: ['Connect the repository.', 'Bind a separate D1 database for preview and production.', 'Store secrets as protected environment values.', 'Deploy preview and validate employee versus admin paths.'] }
    ],
    practices: ['Do not treat prototype modules as production payroll or legal systems.', 'Enforce authorization on every server request.', 'Keep personal data minimization and retention policies explicit.'],
    links: []
  },
  {
    slug: 'bolekpad-personal-workspace', number: '06', title: 'BOLEKpad — Personal Workspace',
    summary: 'A configurable digital workplace pattern for notes, tasks, calendars, documents and optional AI assistance.',
    maturity: 'Private application. The public showcase does not expose private source, account data, service endpoints or production configuration.',
    stack: ['Cloudflare Pages', 'Workers', 'D1', 'JavaScript'],
    systems: ['Personal knowledge capture','Team documentation','Task coordination','Calendar views','Document collaboration','Optional AI-assisted drafting'],
    folders: [
      { name: 'app/', purpose: 'Workspace UI and personal productivity flows.', access: 'Private source' },
      { name: 'workers/', purpose: 'API and persistence boundaries.', access: 'Private source' },
      { name: 'docs/', purpose: 'Local setup, architecture, backup and recovery procedures.', access: 'Public-safe documentation only' }
    ],
    setup: ['Use the package manager declared by the project.', 'Copy environment templates and supply development credentials only.', 'Initialize a development database with synthetic content.', 'Run checks before enabling optional AI features.'],
    platforms: [
      { name: 'Cloudflare Pages and Workers', steps: ['Create isolated preview resources.', 'Bind only required services.', 'Keep identity and retention policies aligned with the organization.'] }
    ],
    practices: ['Pair the workspace with organizational identity and retention policy.', 'Keep AI features optional and reviewable.', 'Avoid storing unnecessary personal data.'],
    links: []
  },
  {
    slug: 'online-printing-store', number: '07', title: 'Online Printing Store',
    summary: 'A digital commerce and service-ordering system for catalogue configuration, quotation, payment, production and fulfilment.',
    maturity: 'Concept showcase. The source repository and production stack have not been verified. This guide describes a recommended reference architecture, not a claim of an existing implementation.',
    stack: ['Next.js or static storefront', 'Server functions', 'Payment provider', 'Order database'],
    systems: ['Product catalogue and configurable print specifications','Customer accounts and organization purchasing profiles','Quotation and approval workflow','Artwork upload, proofing and revision management','Shopping cart, checkout and payment reconciliation','Inventory, materials and production scheduling','Order tracking, delivery and fulfilment','Customer support, returns and service recovery','Sales, finance and operational reporting'],
    folders: [
      { name: 'storefront/', purpose: 'Catalogue and checkout experience.', access: 'Reference structure' },
      { name: 'ops/', purpose: 'Production and fulfilment operations.', access: 'Reference structure' },
      { name: 'docs/', purpose: 'Architecture, payment threat model and deployment runbooks.', access: 'Recommended documentation structure' }
    ],
    setup: ['Treat this as a reference architecture until a verified repository is linked.', 'Select a payment provider and complete compliance review before handling real payments.', 'Model order states explicitly including failed payment and refund paths.'],
    platforms: [
      { name: 'Vercel or Cloudflare', steps: ['Deploy a preview storefront with synthetic catalogue data.', 'Configure payment webhooks in a sandbox environment only.', 'Validate order state transitions before production.'] }
    ],
    practices: ['Never claim production readiness without verified payment and inventory integrations.', 'Log payment and fulfilment events for audit.', 'Separate customer and operations roles.'],
    links: []
  },
  {
    slug: 'developers-playground-devai', number: '08', title: 'Developers Playground — DevAI',
    summary: 'An AI-assisted developer workspace that combines conversational coding support, project resources, connectors and media tools in one browser environment.',
    maturity: 'Live demonstration patterns exist; treat model routing, connectors and credentials as environment-specific.',
    stack: ['Browser workspace', 'Server-side model proxy', 'Project resource store', 'Optional connectors'],
    systems: ['Conversational coding assistance','Project file and resource access','Connector management','Media handling tools','Usage limits and audit'],
    folders: [
      { name: 'ui/', purpose: 'Developer workspace interface.', access: 'Depends on repository visibility' },
      { name: 'proxy/', purpose: 'Authenticated model and tool proxy.', access: 'Server-side only' },
      { name: 'docs/', purpose: 'Safety, rate limits and connector guidance.', access: 'Share public-safe guidance' }
    ],
    setup: ['Configure a server-side proxy for model calls.', 'Set per-user rate limits and authentication.', 'Start with mock providers before enabling paid models.'],
    platforms: [
      { name: 'Cloudflare Workers', steps: ['Deploy the proxy with secrets for model providers.', 'Enforce auth and quotas on every privileged route.', 'Log usage without storing private prompts unnecessarily.'] }
    ],
    practices: ['Keep privileged model calls on the server.', 'Protect shared playgrounds with auth and rate limits.', 'Review connector permissions carefully.'],
    links: [{ label: 'Open xCoder demonstration', url: 'https://app.xcoder.jelvan.pro/' }]
  }
];
