export type ProjectArchitecture = {
  systemContext: string;
  sequence?: string;
  dataFlow?: string;
  notes: string[];
};

/** Mermaid case-study diagrams for each project detail route. */
export const projectArchitectureBySlug: Record<string, ProjectArchitecture> = {
  'leadmaster-email-campaign-platform': {
    systemContext: `flowchart TB
  subgraph Users["Operators"]
    Admin[Campaign operator]
    Reviewer[Content reviewer]
  end
  subgraph App["LeadMASTER"]
    UI[Campaign UI]
    API[Workers API]
    Q[Cloudflare Queues]
    DO[Durable Objects pacing]
    D1[(D1 campaigns & events)]
  end
  subgraph External["Delivery"]
    SES[Amazon SES SMTP]
    Events[SES event notifications]
  end
  Admin --> UI --> API
  Reviewer --> UI
  API --> D1
  API --> Q --> DO --> SES
  Events --> API --> D1`,
    sequence: `sequenceDiagram
  participant Op as Operator
  participant UI as Campaign UI
  participant API as Workers API
  participant Q as Queue
  participant SES as SES SMTP
  Op->>UI: Compose and validate recipients
  UI->>API: Submit campaign review
  API->>API: Normalize and idempotency key
  API->>Q: Enqueue paced batches
  Q->>SES: SMTP send
  SES-->>API: Delivery bounce complaint
  API-->>UI: Recipient-level status`,
    notes: [
      'SMTP is the only outbound transport.',
      'Recipient validation happens before queue submission.',
      'Pacing and suppression protect sender reputation.',
    ],
  },

  'master-ai-multi-agent-workspace': {
    systemContext: `flowchart LR
  subgraph People["Human accountability"]
    User[Employee specialist]
    Approver[Human approver]
  end
  subgraph Workspace["Master AI workspace"]
    Router[Request router]
    HR[HR agent]
    Fin[Finance agent]
    IT[IT agent]
    CS[Customer service agent]
    Memory[(Approved knowledge D1)]
    Policy[Policy and tool gates]
  end
  subgraph Side["Integrations"]
    Mail[SES notifications]
    Tickets[Workflow tickets]
  end
  User --> Router
  Router --> HR
  Router --> Fin
  Router --> IT
  Router --> CS
  HR --> Memory
  Fin --> Memory
  IT --> Memory
  CS --> Memory
  HR --> Policy
  Fin --> Policy
  IT --> Policy
  CS --> Policy
  Policy -->|needs approval| Approver
  Approver -->|approved action| Tickets
  Policy --> Mail`,
    sequence: `sequenceDiagram
  participant U as User
  participant R as Router
  participant A as Specialist agent
  participant K as Knowledge store
  participant P as Policy gate
  participant H as Human approver
  U->>R: Ask task or open case
  R->>A: Route to specialist
  A->>K: Retrieve approved sources
  A->>P: Propose draft or action
  alt Consequential action
    P->>H: Request confirmation
    H-->>P: Approve or reject
  end
  P-->>U: Response with citations`,
    dataFlow: `flowchart TB
  In[User prompt and context] --> Guard[AuthZ and rate limits]
  Guard --> Retrieve[Retrieve approved docs]
  Retrieve --> Draft[Model draft]
  Draft --> Review{Human review required?}
  Review -->|yes| Human[Approver checkpoint]
  Review -->|no| Reply[Safe response]
  Human --> Reply
  Reply --> Audit[Audit event log]`,
    notes: [
      'Specialist agents stay scoped to department tasks.',
      'Consequential actions require human confirmation.',
      'Model credentials and tools remain server-side only.',
    ],
  },

  'proctorava-learning-management-system': {
    systemContext: `flowchart TB
  subgraph Candidate["Candidate journey"]
    Reg[Registration]
    OTP[Email OTP]
    IDV[Identity liveness]
    Assess[Timed assessment]
  end
  subgraph Admin["Recruitment admin"]
    Config[Assessment config]
    Review[Session review]
    Outcome[Outcome decision]
  end
  subgraph Platform["PROCTORAVA"]
    Portal[Applicant portal]
    AdminUI[Admin portal]
    Fn[Workers functions]
    DB[(D1 sessions and audit)]
  end
  Reg --> Portal --> OTP --> IDV --> Assess
  Config --> AdminUI --> Review --> Outcome
  Portal --> Fn --> DB
  AdminUI --> Fn
  Assess --> Fn`,
    sequence: `sequenceDiagram
  participant C as Candidate
  participant P as Portal
  participant F as Functions
  participant A as Admin
  C->>P: Register and profile
  P->>F: Send email OTP
  C->>P: Verify OTP
  C->>P: Identity checks
  C->>P: Start monitored assessment
  P->>F: Session events
  A->>F: Review signals
  F-->>A: Outcome record`,
    notes: [
      'Identity images and assessment answers stay restricted.',
      'Browser signals are review indicators not automatic proof.',
      'Applicant and admin access are strictly separated.',
    ],
  },

  'knowledge-center-system': {
    systemContext: `flowchart LR
  Author[Content author] --> Repo[Markdown HTML chapters]
  Repo --> Build[Static build]
  Build --> Pages[Cloudflare Pages]
  Learner[Learner employee] --> Pages
  Pages --> Topics[Topic pages]
  Topics --> Refs[Vendor references]`,
    dataFlow: `flowchart TB
  Nav[Topic navigation] --> Chapter[Chapter content]
  Chapter --> Example[Code samples]
  Chapter --> Diagram[Process diagrams]
  Chapter --> Link[External official docs]`,
    notes: [
      'Chapters are independently linkable.',
      'Prefer dated version-aware guidance.',
      'Keep private environment details out of public pages.',
    ],
  },

  'hr-information-system': {
    systemContext: `flowchart TB
  subgraph Lifecycle["Employee lifecycle"]
    Plan[Plan]
    Attract[Attract]
    Select[Select]
    Onboard[Onboard]
    Employ[Employ]
    Develop[Develop]
    Offboard[Offboard]
  end
  subgraph Core["HRIS core"]
    ESS[Employee self-service]
    Admin[HR administration]
    DB[(People records)]
    Audit[Audit trail]
  end
  Plan --> Attract --> Select --> Onboard --> Employ --> Develop --> Offboard
  ESS --> DB
  Admin --> DB --> Audit`,
    sequence: `sequenceDiagram
  participant M as Manager
  participant HR as HR admin
  participant E as Employee
  participant S as HRIS
  M->>S: Create requisition
  HR->>S: Publish and screen
  HR->>S: Offer and checks
  E->>S: Onboarding tasks
  E->>S: Self-service leave
  HR->>S: Performance and offboarding`,
    notes: [
      'Treat prototype modules as non-production until reviewed.',
      'Separate employee and administrator authorization paths.',
      'Coordinate payroll only through controlled interfaces.',
    ],
  },

  'bolekpad-personal-workspace': {
    systemContext: `flowchart LR
  User[Knowledge worker] --> WS[BOLEKpad workspace]
  WS --> Notes[Notes and docs]
  WS --> Tasks[Tasks]
  WS --> Cal[Calendar]
  WS --> AI[Optional AI assist]
  WS --> Store[(Workspace data)]
  AI --> Policy[Org policy retention]`,
    notes: [
      'Configurable digital workplace pattern.',
      'Pair with organizational identity and retention policy.',
      'Keep AI features optional and reviewable.',
    ],
  },

  'online-printing-store': {
    systemContext: `flowchart TB
  Buyer[Customer] --> Catalog[Catalogue configuration]
  Catalog --> Quote[Quotation]
  Quote --> Pay[Checkout payment]
  Pay --> Prod[Production scheduling]
  Prod --> Ship[Fulfilment tracking]
  Ship --> Support[After-sales support]
  Catalog --> Admin[Store operations]
  Admin --> Prod`,
    notes: [
      'Reference commerce architecture for print services.',
      'Verify payment and inventory integrations before production claims.',
    ],
  },

  'developers-playground-devai': {
    systemContext: `flowchart LR
  Dev[Developer] --> UI[DevAI workspace]
  UI --> Chat[Coding assistant]
  UI --> Files[Project resources]
  UI --> Connectors[Connectors]
  Chat --> Guard[Server-side model proxy]
  Guard --> Models[Model provider]
  UI --> Media[Media tools]`,
    sequence: `sequenceDiagram
  participant D as Developer
  participant U as Workspace UI
  participant P as Server proxy
  participant M as Model API
  D->>U: Ask coding task
  U->>P: Authenticated request
  P->>M: Model call with limits
  M-->>P: Completion
  P-->>U: Safe response
  U-->>D: Suggested edit`,
    notes: [
      'Privileged model calls stay on the server.',
      'Rate limits and auth protect shared playgrounds.',
    ],
  },
};
