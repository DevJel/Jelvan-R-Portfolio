export type ProjectArchitecture = {
  systemContext: string;
  sequence?: string;
  dataFlow?: string;
  notes: string[];
};

/** Mermaid case-study diagrams for each project detail route. */
export const projectArchitectureBySlug: Record<string, ProjectArchitecture> = {
  'leadmaster-email-campaign-platform': {
    systemContext: `flowchart TB\n  subgraph Users[\"Operators\"]\n    Admin[Campaign operator]\n    Reviewer[Content reviewer]\n  end\n  subgraph App[\"LeadMASTER\"]\n    UI[Campaign UI]\n    API[Workers API]\n    Q[Cloudflare Queues]\n    DO[Durable Objects pacing]\n    D1[(D1 campaigns & events)]\n  end\n  subgraph External[\"Delivery\"]\n    SES[Amazon SES SMTP]\n    Events[SES event notifications]\n  end\n  Admin --> UI --> API\n  Reviewer --> UI\n  API --> D1\n  API --> Q --> DO --> SES\n  Events --> API --> D1`,
    sequence: `sequenceDiagram\n  participant Op as Operator\n  participant UI as Campaign UI\n  participant API as Workers API\n  participant Q as Queue\n  participant SES as SES SMTP\n  Op->>UI: Compose and validate recipients\n  UI->>API: Submit campaign review\n  API->>API: Normalize and idempotency key\n  API->>Q: Enqueue paced batches\n  Q->>SES: SMTP send\n  SES-->>API: Delivery bounce complaint\n  API-->>UI: Recipient-level status`,
    notes: [
      'SMTP is the only outbound transport.',
      'Recipient validation happens before queue submission.',
      'Pacing and suppression protect sender reputation.',
    ],
  },

  'master-ai-multi-agent-workspace': {
    systemContext: `flowchart TB\n  subgraph CEO[\"CEO Command\"]\n    Browser[CEO browser]\n    Access[Cloudflare Access]\n    Dash[Dashboard Worker]\n  end\n  subgraph MCP[\"IM THE CEO MCP\"]\n    Core[MCP Worker]\n    Policy[Policy stack and charters]\n    Reports[Report review GM + WQC]\n    Comp[Compliance tools]\n    Mem[(Executive database)]\n  end\n  subgraph Agents[\"Department agents\"]\n    HR[HR agent]\n    Fin[Finance agent]\n    Ops[Operations agents]\n  end\n  Browser --> Access --> Dash --> Core\n  Core --> Policy\n  Core --> Reports\n  Core --> Comp\n  Core --> Mem\n  Agents --> Core\n  Core -->|human approval required| Dash`,
    sequence: `sequenceDiagram\n  participant CEO as CEO\n  participant D as Dashboard\n  participant M as MCP\n  participant GM as General Manager\n  participant WQC as Work Quality Checker\n  CEO->>D: Open executive view\n  D->>M: Authenticated projection request\n  M-->>D: Approved reports and open items\n  Note over GM,WQC: Dual review same version and hash\n  GM->>M: Approve report\n  WQC->>M: Approve report\n  M-->>D: Report becomes CEO-visible`,
    dataFlow: `flowchart TB\n  Agent[Department agent draft] --> Review[GM and WQC review]\n  Review -->|both approve same hash| Publish[MCP marks approved]\n  Review -->|mismatch or reject| Hold[Keep pending]\n  Publish --> Dash[CEO Command views]\n  Hold --> Dash`,
    notes: [
      'Dashboard is presentation; MCP is authoritative.',
      'Report publication requires dual GM and WQC approval of the same version hash.',
      'Do not claim production readiness while Access or database readiness fails.',
    ],
  },

  'proctorava-learning-management-system': {
    systemContext: `flowchart TB\n  subgraph Candidate[\"Candidate journey\"]\n    Reg[Registration]\n    OTP[Email OTP]\n    IDV[Identity liveness]\n    Assess[Timed assessment]\n  end\n  subgraph Admin[\"Recruitment admin\"]\n    Config[Assessment config]\n    Review[Session review]\n    Outcome[Outcome decision]\n  end\n  subgraph Platform[\"PROCTORAVA\"]\n    Portal[Applicant portal]\n    AdminUI[Admin portal]\n    Fn[Workers functions]\n    DB[(D1 sessions and audit)]\n  end\n  Reg --> Portal --> OTP --> IDV --> Assess\n  Config --> AdminUI --> Review --> Outcome\n  Portal --> Fn --> DB\n  AdminUI --> Fn\n  Assess --> Fn`,
    notes: [
      'Identity images and assessment answers stay restricted.',
      'Browser signals are review indicators not automatic proof.',
      'Applicant and admin access are strictly separated.',
    ],
  },

  'knowledge-center-system': {
    systemContext: `flowchart LR\n  Author[Content author] --> Repo[Markdown HTML chapters]\n  Repo --> Build[Static build]\n  Build --> Pages[Cloudflare Pages]\n  Learner[Learner employee] --> Pages\n  Pages --> Topics[Topic pages]\n  Topics --> Refs[Vendor references]`,
    notes: [
      'Chapters are independently linkable.',
      'Prefer dated version-aware guidance.',
      'Keep private environment details out of public pages.',
    ],
  },

  'hr-information-system': {
    systemContext: `flowchart TB\n  subgraph Client[\"Bolek HRIS SPA\"]\n    Landing[Marketing landing]\n    Login[Passkey GitHub CF Access OTP]\n    App[Directory leave travel payroll]\n  end\n  subgraph Origin[\"Node origin\"]\n    API[Express HR API]\n    Auth[Auth and sessions]\n    DB[(SQLite WAL)]\n    Mail[SMTP or SES mailer]\n  end\n  subgraph Edge[\"Cloudflare\"]\n    Pages[Pages + Functions proxy]\n  end\n  Landing --> Pages\n  Login --> Pages --> API\n  App --> Pages --> API\n  API --> Auth --> DB\n  API --> Mail`,
    notes: [
      'Pages deploy success is not proof the origin API is healthy.',
      'Passkeys, GitHub OAuth and Cloudflare Access are supported auth paths.',
      'Keep real employee data out of public demos.',
    ],
  },

  'bolekpad-personal-workspace': {
    systemContext: `flowchart TB\n  U[Browser] --> Pages[Cloudflare Pages]\n  Pages --> UI[Workspace UI]\n  UI --> API[Pages Functions API]\n  API --> Auth[Allowlist sessions]\n  API --> DB[(D1 production or preview)]\n  API --> AI[Workers AI]\n  API --> SES[Amazon SES SMTP]\n  API --> Board[Projects columns tasks]\n  API --> CRM[Contacts]\n  API --> Cal[Calendar]`,
    sequence: `sequenceDiagram\n  participant U as User\n  participant API as Pages Function\n  participant AI as Workers AI\n  participant DB as D1\n  U->>API: Ask assistant\n  API->>DB: Load workspace context\n  API->>AI: Prompt with context\n  AI-->>API: Answer and pending action\n  API-->>U: Confirm or cancel\n  U->>API: Confirm\n  API->>DB: Claim and apply mutation`,
    notes: [
      'Production: https://bolek-pad.pages.dev',
      'AI mutations require explicit confirmation and ownership checks.',
      'Preview D1 must stay separate from production.',
    ],
  },

  'jels-kitchenwares': {
    systemContext: `flowchart LR\n  Shopper[Shopper] --> Storefront[Jels Kitchenwares storefront]\n  Storefront --> Catalogue[Glass cookware catalogue]\n  Catalogue --> Details[Product information]\n  Details --> Browse[Responsive browsing]\n  Browse --> Live[Continue to live storefront]`,
    notes: [
      'Portfolio project entry links to the live Jels Kitchenwares storefront.',
      'Use the live storefront for current product, pricing and availability information.',
    ],
  },

  'developers-playground-devai': {
    systemContext: `flowchart LR\n  Dev[Developer] --> UI[DevAI workspace]\n  UI --> Chat[Coding assistant]\n  UI --> Files[Project resources]\n  Chat --> Guard[Server-side model proxy]\n  Guard --> Models[Model provider]`,
    notes: [
      'Privileged model calls stay on the server.',
      'Rate limits and auth protect shared playgrounds.',
    ],
  },
};
