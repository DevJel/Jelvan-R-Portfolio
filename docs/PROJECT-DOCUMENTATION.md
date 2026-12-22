# Jelvan R Portfolio — Project Documentation

This document is the portfolio-level guide to the eight selected engineering projects. It summarizes purpose, documented features, logical modules, architecture, deployment boundaries and operational checks. The public portfolio is a presentation and documentation layer; it is not the source of truth for private production data or credentials.

## Project index

| # | Project | Detail route | Primary focus |
|---|---|---|---|
| 01 | Internal Email System — LeadMASTER | `/projects/leadmaster-email-campaign-platform` | Internal communications and controlled email campaigns |
| 02 | CEO Command — Dashboard & MCP | `/projects/master-ai-multi-agent-workspace` | Executive operations and governed multi-agent workflows |
| 03 | LEARNING MANAGEMENT SYSTEM — PROCTORAVA | `/projects/proctorava-learning-management-system` | Learning, assessment and remote proctoring |
| 04 | Knowledge Center System | `/projects/knowledge-center-system` | Structured organizational knowledge |
| 05 | Bolek HRIS | `/projects/hr-information-system` | Human resources workflows |
| 06 | BolekPad — Project Workspace | `/projects/bolekpad-personal-workspace` | Projects, tasks, CRM and calendar collaboration |
| 07 | Jels Kitchenwares | `/projects/jels-kitchenwares` | Responsive kitchenware storefront |
| 08 | Developers Playground — DevAI | `/projects/developers-playground-devai` | AI-assisted developer workspace |

## Documentation conventions

- **Documented capability** means a feature or workflow represented in the portfolio's project catalogue and showcase metadata.
- **Logical architecture** describes component responsibilities and relationships. It is not a substitute for inspecting a specific deployment's source, bindings or runtime.
- **Production status** is stated per project and must not be inferred from a successful portfolio deployment.
- Secrets, personal data, customer records, candidate evidence and private operational configuration are intentionally excluded.

## 01 — LeadMASTER

**Purpose.** Centralize internal announcements and campaign correspondence with controlled recipient preparation, asynchronous delivery and recipient-level visibility.

**Feature catalogue**
- Internal announcements and employee lifecycle communications.
- Recruitment, service and customer correspondence.
- Contact and lead organization.
- HTML email composition, reusable templates and preview.
- Bulk recipient parsing, normalization, deduplication and validation.
- Campaign review and queue submission.
- AWS SES SMTP-only outbound delivery.
- Rate-aware dispatch, retries and dead-letter handling.
- Delivery, bounce, complaint and delay event tracking.
- Campaign activity and recipient-level reporting.

**Logical modules**
1. Campaign interface — compose, preview and prepare campaigns.
2. Recipient pipeline — parse input, normalize addresses, deduplicate and validate.
3. Policy checks — suppression, consent and send eligibility.
4. Queue coordinator — persist campaign state and enqueue work.
5. Dispatch worker — pace delivery and call SES SMTP.
6. Event processor — correlate provider events to recipient records.
7. Reporting — expose campaign and recipient outcomes.

**Architecture.** [Mermaid diagram](architecture/01-leadmaster.mmd). The intended path is operator → recipient validation → campaign persistence → queue → paced SMTP dispatch → provider events → reporting.

**Technology profile.** Cloudflare Workers, Cloudflare Queues, Durable Objects, D1, AWS SES SMTP, JavaScript and SQL.

**Operational checks.** Test recipient parsing, idempotency, suppression, queue retries, provider event correlation and SES sending limits. Keep SMTP credentials in protected runtime secrets.

**References.** [LeadMASTER live](https://leadmaster.jelvan.pro/) · [Source repository](https://github.com/DevJel/LeadMASTER)

## 02 — CEO Command — Dashboard & MCP

**Purpose.** Provide a governed executive view of organization activity while keeping policy, tool authority and agent governance in the MCP service.

**Feature catalogue**
- CEO Command executive dashboard.
- IM THE CEO MCP service and department tool boundary.
- Department agent charters and scoped capabilities.
- General Manager and Work Quality Checker review.
- Same-version dual approval before report publication.
- Compliance reminders and high-risk decision gates.
- CEO email-handler workflow integration.
- CEO-private memory and audit trail.
- Human approval before consequential actions.

**Logical modules**
1. Executive dashboard — presents approved reports, work queues and decision requests.
2. MCP transport — authenticated request and tool interface.
3. Policy and charter layer — defines allowed department behavior and tool scope.
4. Department agents — prepare work and submit drafts through MCP.
5. Review gate — coordinates GM and WQC review of the same version.
6. Compliance tools — surface deadlines and high-risk decisions.
7. Memory and audit — preserve executive-only context and decision history.

**Authority model.** The dashboard is the presentation layer; MCP is authoritative. Agent output remains a draft until the required reviewers approve the same report version. The dashboard must not bypass MCP policy.

**Architecture.** [Mermaid diagram](architecture/02-ceo-command.mmd).

**Technology profile.** Cloudflare Workers, MCP, Turso, Workers AI, TypeScript, JavaScript, SQL and Amazon SES.

**Operational checks.** Verify service health and readiness separately; validate Cloudflare Access, database connectivity, service identity, reviewer assignment, version matching and denied-action paths. A healthy Worker endpoint alone does not prove the complete system is production-ready.

**References.** [MCP source](https://github.com/DevJel/IM_THE_CEO_MCP) · [Dashboard source](https://github.com/DevJel/CEO_DASHBOARD-)

## 03 — PROCTORAVA

**Purpose.** Support a structured learner and applicant journey from registration and identity checks through assessment delivery and authorized review.

**Feature catalogue**
- Applicant and learner registration with structured profiles.
- Email one-time-password verification.
- Phone-based identity capture and liveness workflow.
- Assessment instructions and readiness checks.
- Timed assessment session delivery.
- Microphone and screen permission checks before monitored sessions.
- Browser focus-change signals and configurable review handling.
- Separate applicant and recruitment administrator experiences.
- Assessment status, reviewer workflow and outcome organization.
- Server-side email notifications and candidate communications.

**Logical modules**
1. Candidate portal — registration, profile and assessment journey.
2. Identity verification — OTP and identity/liveness workflow.
3. Session readiness — instructions, permissions and device checks.
4. Assessment engine — timed session and answer capture.
5. Proctoring signals — records session events for review.
6. Administrator console — configuration and authorized session review.
7. Notification service — candidate communications.
8. Restricted data store — assessment, identity and audit records.

**Architecture.** [Mermaid diagram](architecture/03-proctorava.mmd).

**Technology profile.** Cloudflare Pages, Cloudflare Workers, D1, Amazon SES and Turnstile.

**Privacy and fairness.** Candidate identity media and answers require restricted access. Browser focus or device signals are review indicators, not automatic proof of misconduct. Provide clear notices and retention controls.

**Operational checks.** Test OTP expiry and throttling, applicant/admin separation, session transitions, evidence access and isolated preview data. Confirm privacy notices and retention rules before live candidate use.

## 04 — Knowledge Center System

**Purpose.** Maintain a searchable and linkable library of technical guidance, learning material, policies, SOPs, process maps and operational playbooks.

**Feature catalogue**
- Standalone topic and chapter pages.
- Searchable and shareable learning content.
- Step-by-step implementation guides.
- Architecture and process diagrams.
- Examples, checklists and official references.
- Learning paths and related-topic navigation.
- Reference updates and page maintenance guidance.

**Logical modules**
1. Content authoring — Markdown, HTML and static assets.
2. Editorial review — technical accuracy, source validation and version review.
3. Static build — converts source content into deployable pages.
4. Publishing — deploys the static site.
5. Reader experience — topic navigation and chapter consumption.
6. Maintenance — link, version and reference review.

**Architecture.** [Mermaid diagram](architecture/04-knowledge-center.mmd).

**Technology profile.** HTML, CSS, JavaScript, Markdown and Cloudflare Pages.

**Operational checks.** Validate internal links, responsive reading layouts, diagram syntax, version-sensitive examples and public/private content boundaries.

**References.** [Knowledge Center](https://app-bible.jelvan.pro/) · [Source repository](https://github.com/DevJel/knowledge-center-system)

## 05 — Bolek HRIS

**Purpose.** Organize employee directory, leave, travel, attendance and payroll workflows behind authenticated HR access.

**Feature catalogue**
- Public marketing landing and walkthrough inquiry.
- WebAuthn passkeys, GitHub OAuth and Cloudflare Access paths.
- Work email OTP and secure sessions.
- Employee directory and bulk actions.
- CSV import/export and leave requests.
- Travel itineraries and approvals.
- Payroll calculations and attendance snapshots.
- Transactional email through SMTP or AWS SES.
- Responsive HR workspace.

**Logical modules**
1. Public surface — landing and login.
2. Authentication — passkeys, configured identity providers and sessions.
3. HR API — server-side authorization and validation.
4. Directory — employee records and bulk operations.
5. Leave and travel — requests, approvals and itinerary records.
6. Payroll and attendance — calculations and snapshots.
7. Mailer — transactional notifications.
8. Persistence — SQLite-backed records.

**Architecture.** [Mermaid diagram](architecture/05-bolek-hris.mmd).

**Technology profile.** React, TypeScript, Vite, Tailwind CSS, Node.js, Express, SQLite, WebAuthn and Cloudflare Pages.

**Operational checks.** Test authentication and recovery, route-level authorization, record ownership, payroll test cases, database backup/restore and mail transport. Pages deployment does not establish backend origin health. Real employee data must not be used in public demonstrations.

**Reference.** [Bolek HRIS preview](https://bolek-hris.pages.dev/) · [Source repository](https://github.com/DevJel/Bolek-HRIS)

## 06 — BolekPad — Project Workspace

**Purpose.** Give teams a shared workspace for projects, tasks, contacts and calendar activity, with a private AI assistant for supported workflows.

**Feature catalogue**
- Project selector and workspace snapshot.
- Kanban boards with configurable columns and drag-and-drop.
- List view, filters, priority and due dates.
- Task details, labels, assignees and comments.
- Activity timeline and notifications.
- CRM contacts and batch import.
- Workspace calendar events.
- Private AI assistant with confirm-before-apply actions.
- Allowlisted authentication and session cookies.

**Logical modules**
1. Workspace shell — account and project context.
2. Board and task service — columns, cards, assignments and activity.
3. CRM — contact records and import workflow.
4. Calendar — events and scheduling.
5. Assistant — context-aware AI suggestions.
6. Confirmation gate — user approval before mutations.
7. API and persistence — Pages Functions and D1.
8. Notification mailer — SMTP delivery.

**Architecture.** [Mermaid diagram](architecture/06-bolekpad.mmd).

**Technology profile.** Cloudflare Pages Functions, D1, Workers AI, Amazon SES SMTP, HTML, CSS and JavaScript.

**Operational checks.** Verify session identity and record ownership, production/preview database separation, task collaboration, AI confirmation/cancellation and server-side secrets.

**Reference.** [BolekPad](https://bolek-pad.pages.dev/)

## 07 — Jels Kitchenwares

**Purpose.** Present glass cookware and product information through a responsive storefront and guide shoppers to the live commerce experience.

**Feature catalogue**
- Glass cookware product catalogue.
- Product discovery and information.
- Visual product merchandising.
- Responsive desktop and mobile browsing.
- Direct continuation to the live storefront.

**Logical modules**
1. Storefront shell — navigation and responsive layout.
2. Catalogue — product grouping and discovery.
3. Product information — product detail and merchandising content.
4. Responsive browsing — desktop and mobile presentation.
5. Commerce handoff — links to the live storefront's own purchasing journey.

**Architecture.** [Mermaid diagram](architecture/07-jels-kitchenwares.mmd).

**Documentation boundary.** The portfolio project is a showcase layer; it does not independently claim to process orders, payments or fulfillment. The live storefront is the source of truth for current products, prices and availability.

**Reference.** [Jels Kitchenwares live storefront](https://jels-kitchenwares.pages.dev/)

## 08 — Developers Playground — DevAI

**Purpose.** Consolidate AI-assisted development, project resources and connected tools behind controlled access and server-side model routing.

**Feature catalogue**
- Guest exploration and authenticated workspace flows.
- AI chat and conversation history.
- Project resources and file handling.
- Connector and plugin integration concepts.
- Model routing and usage controls.
- Review-before-execute automation concepts.
- Usage and action visibility.

**Logical modules**
1. Workspace UI — chat and developer utilities.
2. Access layer — authentication and usage limits.
3. Application API — request validation and orchestration.
4. Model proxy — server-side provider calls.
5. Resource service — project files and media.
6. Connector layer — scoped external tools.
7. Review gate — approval for privileged actions.
8. Audit and usage — request and action records.

**Architecture.** [Mermaid diagram](architecture/08-devai.mmd).

**Technology profile.** Cloudflare Workers, Workers AI, D1, R2, Turnstile, Amazon SES, TypeScript and JavaScript.

**Operational checks.** Verify guest/authenticated boundaries, provider error handling, rate limits, connector scopes, secret isolation and approval enforcement.

**Reference.** [DevAI workspace](https://app.xcoder.jelvan.pro/)

## Cross-project engineering standards

### Security
- Keep credentials, tokens and private configuration in server-side secret stores.
- Apply authorization at the API/service boundary, not only in the browser.
- Minimize exposure of personal, employee, candidate and customer data.
- Separate public showcase content from private production records.
- Use explicit approval gates for consequential or destructive actions.

### Reliability
- Validate inputs at system boundaries.
- Use idempotency and retry-safe operations where work may be repeated.
- Separate preview and production resources.
- Monitor service health, provider errors and delivery outcomes.
- Maintain tested backups and rollback procedures for stateful systems.

### Documentation and release
- Keep diagrams aligned with current implementation.
- Identify whether each statement is implemented, planned or a logical reference.
- Validate links, responsive layouts and accessibility on desktop and mobile.
- Run type checks and production builds before deployment.
- Verify the deployed commit and deployment stage, not merely the existence of a deployment URL.

## Repository and portfolio navigation

Each project detail page follows the same sequence: overview → purpose → engineering case study → Mermaid architecture → features and advantages → modules → setup → deployment → engineering practices → repository guidance. The page-level navigation links jump to the corresponding sections.

For project-specific engineering rationale and validation plans, see [ENGINEERING-CASE-STUDIES.md](ENGINEERING-CASE-STUDIES.md). Mermaid source files are maintained in [architecture/](architecture/).
