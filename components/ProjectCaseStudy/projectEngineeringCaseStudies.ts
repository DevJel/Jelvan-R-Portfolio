export type ProjectEngineeringCaseStudy = {
  problem: string;
  designApproach: string;
  engineeringDecisions: string[];
  securityAndReliability: string[];
  validation: string[];
  outcome: string;
};

/**
 * Project-specific engineering narratives for the public portfolio.
 * These describe documented design intent and known boundaries; they do not
 * imply that private integrations or production controls have been independently audited.
 */
export const projectEngineeringCaseStudies: Record<string, ProjectEngineeringCaseStudy> = {
  'leadmaster-email-campaign-platform': {
    problem: 'Internal teams need a dependable way to prepare announcements and customer or recruitment correspondence without manually handling large recipient lists or losing visibility after a message is submitted.',
    designApproach: 'Separate campaign composition and recipient preparation from asynchronous delivery. Validate and normalize addresses before enqueueing work, then use queue consumers and pacing controls to manage outbound SMTP traffic and record provider events.',
    engineeringDecisions: [
      'Use AWS SES SMTP as the outbound transport and keep credentials in Worker secrets.',
      'Move delivery work into Cloudflare Queues rather than blocking the user request.',
      'Apply rate-aware pacing and retry handling around the sending path.',
      'Persist campaign and recipient state so delivery outcomes can be inspected.'
    ],
    securityAndReliability: [
      'Normalize, deduplicate and validate recipients before dispatch.',
      'Keep suppression and consent checks in the sending workflow.',
      'Treat bounce and complaint events as operational feedback.',
      'Keep SMTP credentials and private contact data out of public portfolio content.'
    ],
    validation: [
      'Test address parsing with mixed separators, duplicates and invalid values.',
      'Exercise queue retry and dead-letter behavior with controlled test recipients.',
      'Verify delivery, bounce and complaint event correlation.',
      'Confirm provider limits and sender-domain authentication before production campaigns.'
    ],
    outcome: 'A documented internal campaign workflow that connects recipient preparation, paced SMTP dispatch and delivery visibility. Actual throughput and deliverability depend on SES account limits and live configuration.'
  },
  'master-ai-multi-agent-workspace': {
    problem: 'Executive teams need a single view of departmental work while retaining clear authority boundaries, review accountability and separation between a dashboard and the services that govern agent actions.',
    designApproach: 'Use CEO Command as the executive presentation layer and IM THE CEO MCP as the authoritative tool and policy layer. Department agents submit work through the MCP; publication and consequential actions are gated by explicit review and CEO approval.',
    engineeringDecisions: [
      'Keep dashboard presentation separate from MCP authority and policy enforcement.',
      'Model department agents with scoped charters and tool permissions.',
      'Require GM and Work Quality Checker approval of the same report version before publication.',
      'Keep executive memory and audit context separate from general department context.'
    ],
    securityAndReliability: [
      'Authenticate dashboard-to-MCP requests and scope service credentials.',
      'Preserve approval state and version identity in the audit trail.',
      'Do not expose CEO-private memory or secrets in public documentation.',
      'Treat health checks as component signals, not proof of full production readiness.'
    ],
    validation: [
      'Verify /healthz and /readyz independently.',
      'Test denied, pending, mismatched-version and dual-approved report states.',
      'Confirm department tools cannot bypass MCP policy gates.',
      'Validate Cloudflare Access, database connectivity and service identity in the target environment.'
    ],
    outcome: 'A governed executive operating-platform architecture with explicit review boundaries. Production readiness remains dependent on live Access, database, MCP and reviewer configuration.'
  },
  'proctorava-learning-management-system': {
    problem: 'Remote learning and applicant assessment require a consistent journey from registration and identity checks to timed assessment, while protecting sensitive candidate records and providing reviewers with meaningful session context.',
    designApproach: 'Separate candidate-facing assessment journeys from administrator configuration and review. Use server-mediated identity and session workflows, with email verification, readiness checks and auditable assessment state.',
    engineeringDecisions: [
      'Keep applicant and administrator experiences under separate authorization boundaries.',
      'Use server-side verification and session persistence for consequential state changes.',
      'Treat browser focus, microphone and screen signals as evidence for review rather than automatic proof of misconduct.',
      'Restrict identity media and assessment responses to authorized roles.'
    ],
    securityAndReliability: [
      'Protect OTP issuance, verification and session transitions against replay and abuse.',
      'Apply least-privilege access to identity media and candidate records.',
      'Provide clear permission and recording notices before monitored sessions.',
      'Keep development and production candidate data isolated.'
    ],
    validation: [
      'Test OTP expiry, resend throttling and one-time use.',
      'Verify applicant/admin access separation on every protected route.',
      'Exercise assessment pause, resume and review states.',
      'Confirm privacy notices, retention rules and media access controls before live use.'
    ],
    outcome: 'A documented assessment and proctoring workflow that connects identity checks, candidate readiness, assessment delivery and authorized review. Proctoring signals are decision support, not standalone evidence.'
  },
  'knowledge-center-system': {
    problem: 'Technical guidance and operational procedures become difficult to maintain when knowledge is scattered across files, chat threads and inconsistent copies.',
    designApproach: 'Organize content into independently addressable chapters and topic pages, with a static publishing workflow that makes references easy to browse, share and update.',
    engineeringDecisions: [
      'Keep learning chapters modular and independently linkable.',
      'Use Markdown, HTML and static assets for portable content authoring.',
      'Include diagrams, examples and references alongside procedural explanations.',
      'Treat source documentation as versioned content rather than hidden application state.'
    ],
    securityAndReliability: [
      'Review external references and date-sensitive instructions periodically.',
      'Do not publish credentials, private environment values or internal-only procedures.',
      'Use stable URLs and clear ownership for important guidance.',
      'Prefer official vendor references for platform-specific instructions.'
    ],
    validation: [
      'Check internal links and navigation after each content release.',
      'Review diagrams and code samples against the documented platform versions.',
      'Test reading layouts on mobile and desktop.',
      'Confirm that public pages contain no private operational data.'
    ],
    outcome: 'A structured knowledge library that supports self-service learning and consistent operational reference. Content accuracy depends on ongoing review and source maintenance.'
  },
  'hr-information-system': {
    problem: 'People operations require connected employee records and workflows for directory, leave, travel, attendance and payroll while restricting access to sensitive personnel information.',
    designApproach: 'Use a React client with a server-side HR API and persistent SQLite storage. Keep authentication and authorization at the API boundary, and route transactional email through a server-side mailer.',
    engineeringDecisions: [
      'Separate the public landing and login experience from authenticated HR functions.',
      'Support strong authentication paths such as WebAuthn passkeys and configured identity providers.',
      'Centralize HR mutations in protected API routes with server-side validation.',
      'Use explicit environment configuration for the Pages frontend and backend origin.'
    ],
    securityAndReliability: [
      'Enforce authorization on every HR API route, not only in the UI.',
      'Protect session secrets and SMTP credentials as server-side secrets.',
      'Keep employee data out of public demos, logs and client bundles.',
      'Back up the database and test restore procedures before operational use.'
    ],
    validation: [
      'Test login, session expiry, passkey registration and recovery paths.',
      'Verify role and ownership checks for employee, leave and payroll operations.',
      'Reconcile payroll calculations against approved test cases.',
      'Check the backend origin and mail transport separately from Pages deployment status.'
    ],
    outcome: 'A documented HR information system architecture with a deployed frontend preview. Backend origin health, authentication configuration and data protection must be verified before real HR operations.'
  },
  'bolekpad-personal-workspace': {
    problem: 'Teams need a lightweight shared place to manage projects, tasks, contacts and calendar events without fragmenting work across separate tools.',
    designApproach: 'Provide a responsive workspace UI backed by Pages Functions and D1. Keep account/session checks and data ownership validation on the server, and use Workers AI as an assistant that proposes rather than silently applies changes.',
    engineeringDecisions: [
      'Use project-scoped Kanban and list views over shared task records.',
      'Keep production and preview databases separate.',
      'Route AI requests through the server with workspace context and usage controls.',
      'Require explicit confirmation before applying AI-proposed or destructive mutations.'
    ],
    securityAndReliability: [
      'Validate session identity and record ownership for every mutation.',
      'Keep database bindings and SES SMTP credentials server-side.',
      'Use idempotent handling for actions that may be retried.',
      'Avoid sharing production data with preview environments.'
    ],
    validation: [
      'Test board, list, task, comment, contact and calendar flows on mobile and desktop.',
      'Verify that one account cannot read or modify another account’s workspace.',
      'Test AI confirm, cancel and stale-action paths.',
      'Verify production and preview bindings before each release.'
    ],
    outcome: 'A live project-workspace showcase with collaboration and assistant workflows. AI suggestions remain subject to user confirmation and server-side authorization.'
  },
  'jels-kitchenwares': {
    problem: 'A product storefront needs to make cookware easy to discover and understand across desktop and mobile without relying on the portfolio page as the commerce system.',
    designApproach: 'Present a responsive catalogue and product-information journey, then direct shoppers to the live storefront for current product, price and availability details.',
    engineeringDecisions: [
      'Treat product discovery and information clarity as the primary browsing tasks.',
      'Use responsive layouts for product browsing across screen sizes.',
      'Keep the portfolio project page separate from checkout, order and payment processing.',
      'Use the live storefront as the source of truth for current commercial information.'
    ],
    securityAndReliability: [
      'Do not collect payment details in the portfolio showcase.',
      'Keep product claims, prices and availability synchronized with the live storefront.',
      'Use the storefront’s own trusted checkout and privacy controls.'
    ],
    validation: [
      'Check catalogue navigation and product detail links.',
      'Review responsive behavior on common mobile and desktop widths.',
      'Verify outbound storefront links and current product information.',
      'Do not describe payment or fulfillment capabilities unless verified on the live storefront.'
    ],
    outcome: 'A storefront showcase focused on product discovery and responsive presentation, with commercial actions continuing on the live Jels Kitchenwares site.'
  },
  'developers-playground-devai': {
    problem: 'Developers need a consolidated environment for AI-assisted coding, project resources and connected tools without exposing provider credentials or allowing unreviewed privileged actions.',
    designApproach: 'Place the developer UI in front of a server-side model and tool proxy. Apply authentication, per-user limits and resource scoping at the server boundary, then present model responses and proposed actions in the workspace.',
    engineeringDecisions: [
      'Keep model provider credentials and privileged tool calls on the server.',
      'Separate guest exploration from authenticated workspace capabilities.',
      'Treat connectors and project resources as permissioned integrations.',
      'Make consequential automation reviewable before execution.'
    ],
    securityAndReliability: [
      'Apply authentication, rate limits and request-size controls.',
      'Validate connector scopes and ownership server-side.',
      'Avoid sending secrets or private repository content to models without authorization.',
      'Record relevant usage and action outcomes for operational review.'
    ],
    validation: [
      'Test guest and authenticated access boundaries.',
      'Verify model routing, provider error handling and rate-limit responses.',
      'Check connector permission failures and revoked access behavior.',
      'Confirm that privileged actions require explicit review and authorization.'
    ],
    outcome: 'A documented AI developer-workspace concept and integration pattern. Available model providers, connectors and production controls depend on environment configuration.'
  }
};
