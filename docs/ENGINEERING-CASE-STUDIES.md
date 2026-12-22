# Jelvan R — Engineering Case Studies

## Executive summary

This portfolio presents eight distinct engineering systems across communications, executive governance, assessment, knowledge management, human resources, team collaboration, e-commerce and AI-assisted development. The common engineering theme is separation of concerns: presentation is separated from authority, user input from privileged execution, and public project narratives from private operational data.

The case studies below document the problem, engineering approach, important design decisions, validation strategy and known delivery boundaries. They are intended as technical explanations, not independent security certifications or claims that every integration is enabled in every environment.

## 01. Internal Email System — LeadMASTER

### Challenge
Internal and customer-facing communication involves repeated composition, large recipient sets and delivery operations that need traceability. Sending directly from a synchronous web request makes pacing, retries and downstream delivery events difficult to manage.

### Engineering approach
LeadMASTER separates campaign preparation from delivery. The user composes and reviews content, recipient input is normalized and validated, campaign state is persisted, and work is queued for controlled SMTP dispatch. Provider events are correlated back to campaign and recipient records.

### Architecture and key decisions
- Cloudflare Workers provide the application/API boundary.
- Cloudflare Queues decouple request handling from outbound delivery.
- Durable Objects or equivalent pacing coordination help enforce dispatch limits.
- D1 stores campaign and recipient state.
- AWS SES SMTP is the documented outbound transport.
- Event handling records delivery, bounce, complaint and delay outcomes.

### Quality and security
Recipient validation, deduplication, suppression and consent checks belong before dispatch. Queue consumers must be retry-safe. SMTP credentials stay in Worker secrets. Testing should include mixed recipient separators, malformed addresses, repeated submissions, retry behavior and SES event correlation.

### Outcome and boundary
The result is a documented internal campaign workflow with controlled delivery and recipient-level visibility. Actual deliverability and throughput remain dependent on sender-domain authentication, SES quotas, reputation and live configuration.

## 02. CEO Command — Dashboard & MCP

### Challenge
An executive dashboard that directly owns agent tools can blur the boundary between displaying information and authorizing decisions. Multi-agent environments also need consistent departmental scope and accountable review.

### Engineering approach
CEO Command is the executive presentation layer. IM THE CEO MCP is the authoritative tool, policy and memory boundary. Agents prepare work within department charters. Reports pass through GM and Work Quality Checker review; both approvals must refer to the same version before publication.

### Architecture and key decisions
- Keep dashboard and MCP as separate services with distinct responsibilities.
- Authenticate service-to-service calls and scope credentials.
- Centralize department policies and tool permissions in MCP.
- Preserve report version identity and review evidence.
- Keep CEO-private memory separate from general departmental context.
- Require explicit approval for consequential actions.

### Quality and security
Test unauthorized tool calls, policy-denied actions, reviewer disagreement, stale report versions and partial service outages. Check readiness, Access and database dependencies independently. A passing health endpoint does not prove all governance paths are operational.

### Outcome and boundary
The architecture provides an executive command surface with controlled agent workflows and auditable approval gates. Production readiness depends on live identity configuration, database availability, MCP service health and assigned reviewers.

## 03. LEARNING MANAGEMENT SYSTEM — PROCTORAVA

### Challenge
Remote assessment combines candidate onboarding, identity checks, timed assessment and reviewer oversight. Sensitive identity media and assessment records must remain restricted, while technical signals must be interpreted fairly.

### Engineering approach
The candidate journey is separated from administrator configuration and review. Email OTP and identity/liveness workflows establish the candidate context; readiness checks precede the assessment; session events and evidence are made available to authorized reviewers.

### Architecture and key decisions
- Separate applicant and administrator authorization paths.
- Keep verification and session state server-side.
- Use explicit readiness and permission checks before monitored sessions.
- Record browser and device events as review signals.
- Restrict identity media and candidate answers by role.

### Quality, privacy and fairness
Test OTP expiry, resend throttling, one-time use, session transitions and access controls. Verify notice and consent, retention policy, evidence access and deletion paths. Focus-change or device signals should support human review and must not be treated as conclusive evidence on their own.

### Outcome and boundary
The platform documents an auditable assessment journey from registration to authorized review. Privacy, retention and fairness controls must be validated in the live environment before real candidate use.

## 04. Knowledge Center System

### Challenge
Operational knowledge loses value when guidance is fragmented, duplicated or difficult to update. Readers need stable links and clear paths from concepts to implementation examples.

### Engineering approach
The Knowledge Center uses modular topic and chapter content with a static publishing model. Each chapter can be linked independently and can include diagrams, checklists, code samples and external references.

### Architecture and key decisions
- Use portable Markdown and HTML content.
- Keep chapters independently addressable.
- Publish through a static build and Cloudflare Pages.
- Keep reference maintenance and editorial review in the content lifecycle.

### Quality and security
Check internal links, official references, version-sensitive instructions, diagrams and mobile readability. Review public content for secrets or internal-only operational details.

### Outcome and boundary
The result is a structured self-service knowledge library. Its reliability depends on editorial ownership and regular review of technical references.

## 05. Bolek HRIS

### Challenge
People operations need connected employee records and workflows, but HR data is sensitive and cannot rely on front-end-only authorization.

### Engineering approach
The client provides the HR workspace while a server-side API owns authentication, authorization, validation and persistence. The documented architecture uses a Node/Express origin with SQLite and a Cloudflare Pages proxy. Transactional email is sent from the server.

### Architecture and key decisions
- Separate public landing/login pages from protected HR operations.
- Support strong authentication paths such as WebAuthn passkeys and configured identity providers.
- Centralize directory, leave, travel, attendance and payroll mutations in protected API routes.
- Keep database access and mail credentials on the server.
- Treat frontend deployment and backend origin health as separate checks.

### Quality and security
Test session lifecycle, passkey enrollment and recovery, role checks, record ownership, payroll calculations, import validation and backup restoration. Never use real employee data in public demos.

### Outcome and boundary
Bolek HRIS provides a documented HR system architecture and a deployed frontend preview. Backend origin, authentication providers and data safeguards must be verified before operational HR use.

## 06. BolekPad — Project Workspace

### Challenge
Project tasks, contacts and calendar work are often spread across separate tools. AI assistance can accelerate work but must not silently modify shared records.

### Engineering approach
BolekPad combines project boards, task collaboration, CRM contacts and calendar events in a responsive workspace. Pages Functions and D1 provide the server/data layer. Workers AI supports the assistant, while mutations require user confirmation and server-side ownership checks.

### Architecture and key decisions
- Organize tasks by workspace and project.
- Provide both Kanban and list views.
- Keep production and preview D1 bindings separate.
- Keep assistant prompts and model calls behind the server boundary.
- Require confirm-before-apply for AI-proposed changes.

### Quality and security
Test cross-account isolation, task ownership, batch imports, notification handling, calendar updates and AI approve/cancel/stale paths. Ensure preview never points to production data.

### Outcome and boundary
BolekPad is presented as a live workspace with project collaboration and a guarded AI assistant. The assistant proposes actions; the server and user confirmation determine whether a change is applied.

## 07. Jels Kitchenwares

### Challenge
A storefront needs to make glass cookware easy to discover and compare across devices while preserving a clear boundary between portfolio presentation and commerce.

### Engineering approach
The storefront emphasizes product catalogue, product information and responsive merchandising. The portfolio page acts as a showcase and links to the live storefront for current commercial information and purchasing.

### Architecture and key decisions
- Separate catalogue discovery from the commerce transaction path.
- Use responsive presentation for desktop and mobile.
- Keep current product, price and availability details on the live storefront.
- Do not represent the portfolio showcase as the payment or order-processing system.

### Quality and security
Validate catalogue links, responsive behavior and consistency of product claims. Verify the live storefront's own checkout and privacy controls before describing those capabilities.

### Outcome and boundary
Jels Kitchenwares is documented as a responsive storefront showcase. Order, payment and fulfillment capabilities are owned by the live commerce environment and are not inferred from the portfolio.

## 08. Developers Playground — DevAI

### Challenge
Developers need AI-assisted coding and connected resources, but provider credentials, private project data and privileged actions must remain protected.

### Engineering approach
The browser workspace calls a server-side application API. The API applies access and usage controls, routes model requests through a protected proxy, scopes connectors and resources, and presents privileged actions for review before execution.

### Architecture and key decisions
- Keep model credentials and privileged tool calls on the server.
- Separate guest exploration from authenticated capabilities.
- Scope connectors and resources by identity and permission.
- Apply usage limits and audit relevant actions.
- Require review and authorization for consequential automation.

### Quality and security
Test guest/authenticated access, provider failures, rate limits, revoked connector permissions, resource ownership and approval/rejection paths. Avoid sending private source or secrets to model providers without authorization.

### Outcome and boundary
DevAI documents an AI developer-workspace architecture and integration pattern. Available models, connectors and production capabilities depend on configured services and access grants.

## Cross-case-study conclusions

1. **Separate authority from presentation.** Dashboards and browser clients should not become the only enforcement point.
2. **Make asynchronous work observable.** Queues, provider events and audit records make long-running operations easier to reason about.
3. **Treat identity and ownership as server responsibilities.** UI visibility is not authorization.
4. **Keep humans in consequential loops.** AI and proctoring signals should inform decisions, not bypass them.
5. **Design for environment separation.** Preview and production resources must be independently configured.
6. **Document boundaries honestly.** A live URL, successful static deployment or logical diagram does not prove every backend integration is healthy.
7. **Make validation part of delivery.** Tests, monitoring, backup/restore and post-deploy verification are part of the engineering work, not optional cleanup.

## Portfolio implementation notes

The project detail pages present the same documentation sequence for all eight entries: overview, purpose, engineering case study, system diagrams, features, advantages, modules, setup, deployment, engineering practices and repository guidance. The source Mermaid diagrams are versioned under `docs/architecture/`; the rendered diagrams on the site are generated from the corresponding project architecture data.
