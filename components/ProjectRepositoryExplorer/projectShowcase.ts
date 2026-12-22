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
    cover: '/assets/Meta_AI_01_LeadMASTER_GrayBlack_Transparent_6K_v2_20261222_185819.webp',
    backgroundColor: '#ECEDEF',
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
    cover: '/assets/Meta_AI_02_CEO_Command_NavyGold_Transparent_6K_20261222_185640.webp',
    backgroundColor: '#111827',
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
    cover: '/assets/Meta_AI_03_PROCTORAVA_TealEmerald_Transparent_6K_20261222_185636.webp',
    backgroundColor: '#E7F4F0',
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
    cover: '/assets/Meta_AI_04_KnowledgeCenter_AmberCream_Transparent_6K_20261222_185631.webp',
    backgroundColor: '#FFF3D9',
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
    cover: '/assets/Meta_AI_05_BolekHRIS_BlueCyan_Transparent_6K_20261222_185627.webp',
    backgroundColor: '#EAF5FF',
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
    cover: '/assets/Meta_AI_06_BolekPad_OrangeCoral_Transparent_6K_20261222_185624.webp',
    backgroundColor: '#FFF0E9',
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
  'jels-kitchenwares': {
    cover: '/assets/Meta_AI_07_JelsKitchenwares_SageCream_Transparent_6K_20261222_185619.webp',
    backgroundColor: '#F0F3E8',
    description: 'A responsive kitchenware storefront showcasing glass cookware with clear product information, visual merchandising and a mobile-friendly shopping experience.',
    purpose: 'Make kitchenware products easy to discover and compare while connecting the portfolio showcase to the live storefront.',
    languages: ['Responsive storefront', 'E-commerce', 'Product presentation'],
    features: [
      'Glass cookware product catalogue',
      'Product discovery and information',
      'Visual product merchandising',
      'Responsive desktop and mobile browsing',
      'Direct link to the live storefront'
    ],
    advantages: [
      'Makes cookware products easier to discover',
      'Keeps product information clear and accessible',
      'Supports a consistent shopping experience',
      'Connects visitors to the live Jels Kitchenwares storefront'
    ]
  },
  'developers-playground-devai': {
    cover: '/assets/Meta_AI_08_DevAI_VioletPurple_Transparent_6K_20261222_185612.webp',
    backgroundColor: '#F1ECFF',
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
