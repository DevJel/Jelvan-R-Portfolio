export type ProjectShowcaseMeta = {
  cover: string;
  backgroundColor: string;
  description: string;
  purpose: string;
  languages: string[];
  features: string[];
  advantages: string[];
};

export const projectShowcaseBySlug: Record<string, ProjectShowcaseMeta> = {
  'leadmaster-email-campaign-platform': {
    cover: '/assets/portfolio/projects/internal-email-system-leadmaster-desktop.svg',
    backgroundColor: '#ffffff',
    description: 'An integrated internal email and campaign operations system for announcements, recruitment and service correspondence, contact management, HTML email composition, validated bulk recipients, paced AWS SES SMTP delivery and recipient-level delivery tracking.',
    purpose: 'Bring internal communications and controlled email campaigns into one workspace, with validated recipients, reviewed content, paced SMTP dispatch and traceable delivery outcomes.',
    languages: ['JavaScript (ES modules)', 'SQL', 'HTML', 'CSS', 'JSON', 'Markdown'],
    features: [
      'Internal announcements and employee lifecycle communications',
      'Recruitment, service and customer correspondence',
      'Contact and lead organization',
      'Bulk recipient parsing and validation',
      'HTML email composition and preview',
      'Campaign review and queue management',
      'AWS SES SMTP-only outbound delivery',
      'Rate-limited dispatch with retry and dead-letter handling',
      'Delivery, bounce, complaint and delay event tracking'
    ],
    advantages: [
      'Centralizes email campaign preparation and execution',
      'Validates recipient lists before queue submission',
      'Controls sending pace to protect sender reputation',
      'Connects accepted messages with downstream delivery events',
      'Combines internal email workflows and campaign operations'
    ]
  },

  'master-ai-multi-agent-workspace': {
    cover: '/assets/multi_ai_agent_laptop_view.png',
    backgroundColor: '#fff7f0',
    description: 'CEO Command pairs a private executive dashboard with IM THE CEO MCP — multi-agent department governance, dual report review, compliance tooling, email-review workflows and CEO-private memory. Agents draft and route work; humans approve consequential actions.',
    purpose: 'Provide a governed executive surface for verified organization data, department agent outputs, approvals, compliance items and email review cases, with the MCP as the authoritative boundary.',
    languages: ['TypeScript', 'JavaScript', 'SQL', 'YAML', 'Markdown', 'JSON'],
    features: [
      'CEO Command executive dashboard modules',
      'IM THE CEO MCP multi-agent department charters',
      'GM and Work Quality Checker dual report review',
      'Compliance reminders and high-risk decision gates',
      'CEO email handler integration path',
      'CEO-private memory and audit trail',
      'Cloudflare Worker HTTP MCP transport',
      'Human approval before consequential actions'
    ],
    advantages: [
      'Separates presentation (dashboard) from authority (MCP)',
      'Scopes specialist agents to department operating models',
      'Enforces dual review before report publication',
      'Surfaces compliance and high-risk decisions to the CEO',
      'Avoids claiming readiness when backends are incomplete'
    ]
  },
  'proctorava-learning-management-system': {
    cover: '/assets/portfolio/projects/desktopview-proctorava.png',
    backgroundColor: '#ffffff',
    description: 'PROCTORAVA is a learning and assessment management platform focused on secure candidate and learner assessment journeys, combining registration, profile completion, identity verification, assessment delivery and proctoring workflows.',
    purpose: 'Provide a consistent, auditable assessment journey from registration and identity checks through assessment completion and authorized review, while protecting candidate privacy and restricting sensitive verification data.',
    languages: ['TypeScript', 'JavaScript', 'HTML', 'CSS', 'SQL', 'JSON'],
    features: [
      'Applicant and learner registration with structured profiles',
      'Email one-time-password verification',
      'Phone-based identity capture and liveness workflow',
      'Assessment instructions, readiness checks and session delivery',
      'Microphone and screen permission checks before monitored sessions',
      'Browser focus-change signals and configurable review handling',
      'Separate applicant and recruitment administrator experiences',
      'Assessment status, reviewer workflow and outcome organization',
      'Server-side email notifications and candidate communications'
    ],
    advantages: [
      'Connects registration, verification and assessment in one guided journey',
      'Improves consistency of candidate readiness checks',
      'Helps reviewers organize sessions and assessment evidence',
      'Supports remote assessment with transparent candidate instructions',
      'Keeps sensitive identity and assessment records behind restricted access'
    ]
  },
  'knowledge-center-system': {
    cover: '/assets/portfolio/projects/02-knowledge-center-dashboard.webp',
    backgroundColor: '#ffffff',
    description: 'An organizational knowledge and learning platform for policies, SOPs, process maps, role-based learning paths, technical references, onboarding materials and operational playbooks.',
    purpose: 'Give employees and managers one trusted place to find current policies, procedures, training and operational knowledge, reducing repeated questions and inconsistent practices.',
    languages: ['HTML', 'CSS', 'JavaScript', 'Python', 'Markdown', 'JSON'],
    features: [
      'Standalone topic and chapter pages',
      'Searchable and shareable learning content',
      'Step-by-step implementation guidance',
      'Architecture and process diagrams',
      'Examples, checklists and official references',
      'Reference update and page maintenance guides'
    ],
    advantages: [
      'Makes technical knowledge easier to discover',
      'Supports self-paced learning',
      'Connects related topics into learning paths',
      'Encourages verification against official sources'
    ]
  },

  'hr-information-system': {
    cover: '/assets/portfolio/projects/04-hris-dashboard.webp',
    backgroundColor: '#ffffff',
    description: 'Bolek HRIS is a production-oriented Human Resource Information System with SQLite persistence, WebAuthn passkeys, GitHub and Cloudflare Access authentication, employee directory bulk workflows, leave and travel, payroll calculations, attendance snapshots and SMTP / AWS SES transactional email.',
    purpose: 'Give people operations one governed system for directory, leave, travel, payroll snapshots and authenticated HR workflows with real persistence when the origin is configured.',
    languages: ['TypeScript', 'TSX / React', 'JavaScript', 'SQL', 'HTML', 'CSS'],
    features: [
      'Public marketing landing and walkthrough inquiry',
      'WebAuthn passkeys, GitHub OAuth and Cloudflare Access',
      'Work email OTP and secure sessions',
      'Employee directory with bulk actions',
      'CSV import/export and leave requests',
      'Travel itineraries and approvals',
      'Payroll calculations and attendance snapshots',
      'SMTP or AWS SES v2 transactional email',
      'Responsive liquid-glass navigation'
    ],
    advantages: [
      'Replaces the earlier prototype HRIS with the Bolek product line',
      'Stronger authentication including passkeys and Zero Trust',
      'Documented deployment, bindings and secrets matrix',
      'Clear public landing versus authenticated app boundary',
      'Live Cloudflare Pages preview available'
    ]
  },
  'bolekpad-personal-workspace': {
    cover: '/assets/portfolio/projects/05-bolekpad-dashboard.webp',
    backgroundColor: '#fff7f0',
    description: 'BolekPad is a multi-user project workspace with Kanban boards, list view, task collaboration, CRM contacts, calendar events, account preferences and a private AI assistant on Cloudflare Pages Functions, D1, Workers AI and Amazon SES SMTP.',
    purpose: 'Give teams one responsive workspace for projects, tasks, contacts and calendar work, with explicit confirmation on destructive and AI-proposed changes.',
    languages: ['JavaScript', 'HTML', 'CSS', 'SQL', 'JSON'],
    features: [
      'Kanban drag-and-drop with configurable columns',
      'Task details, labels, assignees and due dates',
      'List view with filters and priority',
      'Comments, activity timeline and notifications',
      'CRM contacts with batch import',
      'Workspace calendar events',
      'Private AI assistant with confirm-before-apply actions',
      'Allowlisted authentication and session cookies'
    ],
    advantages: [
      'Latest BolekPad production release on Cloudflare Pages',
      'Project-scoped boards rather than a notes-only concept',
      'AI mutations require confirmation and ownership checks',
      'Separate production and preview databases',
      'Responsive desktop, tablet and mobile layouts'
    ]
  },
  'online-printing-store': {
    cover: '/assets/portfolio/projects/06-printing-store-dashboard.webp',
    backgroundColor: '#ffffff',
    description: 'A digital commerce and service-ordering system that can support organizations offering physical products or print services, from catalogue discovery and configuration to quotation, payment, production, delivery and after-sales support.',
    purpose: 'Digitize customer-facing order journeys and connect sales, inventory, production, finance and delivery operations through traceable order records.',
    languages: ['Not verified — source repository not linked'],
    features: [
      'Print product catalogue concept',
      'Product and finish selection flow',
      'Artwork or design submission concept',
      'Order details and quantity capture',
      'Request confirmation and order-status concept'
    ],
    advantages: [
      'Makes product options easier to compare',
      'Reduces incomplete order enquiries',
      'Creates a clearer customer request journey',
      'Can be extended with payment and order tracking integrations'
    ]
  },
  'developers-playground-devai': {
    cover: '/assets/portfolio/projects/07-devai-dashboard.webp',
    backgroundColor: '#fff7f0',
    description: 'An AI-assisted developer workspace designed to combine conversational coding support, project resources, connectors, media handling and development workflow tools in one browser-based environment.',
    purpose: 'Help technology teams standardize development workflows, improve delivery visibility and safely adopt AI-assisted engineering with approval gates, access controls and usage monitoring.',
    languages: ['JavaScript', 'TypeScript', 'HTML', 'CSS', 'SQL', 'Markdown', 'Shell'],
    features: [
      'Guest question and authenticated workspace flows',
      'AI chat and conversation history',
      'Connector and plugin management concepts',
      'Private media and resource handling',
      'Model and usage controls',
      'Review-before-send automation concepts'
    ],
    advantages: [
      'Brings common developer utilities together',
      'Supports AI-assisted exploration and drafting',
      'Provides a structured place for integrations',
      'Designed with review and access boundaries in mind'
    ]
  }
};
