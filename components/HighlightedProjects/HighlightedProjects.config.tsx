import React from 'react';
import { SiAmazonaws, SiCloudflare, SiNextdotjs, SiReact, SiTypescript } from 'react-icons/si';
import { IHighlightedProject } from '../../types/portfolio';

const PHONE_IMG = '/assets/portfolio/landing-mobile.png';
const LAPTOP_IMG = '/assets/portfolio/laptop-lms.png';

export const useHighlightedProjectsData = (): { highlightedProjects: IHighlightedProject[] } => {
  const highlightedProjects: IHighlightedProject[] = [
    {
      slideNumberImg:'/assets/portfolio/1.svg', projectImg:'/assets/project-covers/Project Cover - Internal Email System - LeadMASTER.png', projectTitle:'Internal Email System - LeadMASTER',
      projectLinks:[{label:'Open LeadMASTER',url:'https://leadmaster.jelvan.pro/'},{label:'Public source repository',url:'https://github.com/DevJel/LeadMASTER'}],
      projectDescription:'An integrated internal email and campaign operations system for managing contacts, preparing individual messages and bulk campaigns, validating recipients, composing HTML email, and tracking delivery from queue submission through recipient outcomes. Outbound delivery uses AWS SES SMTP.',
      projectPurpose:'Bring internal communications and controlled email campaigns into one workspace, with validated recipients, reviewed content, paced SMTP dispatch and traceable delivery outcomes.',
      projectFeatures:['Internal announcements and employee lifecycle communications','Recruitment, service and customer correspondence','Contact and lead organization','Bulk recipient parsing and validation','Reusable templates and HTML email composition with exact preview','Campaign review and queue management','AWS SES SMTP-only outbound delivery','Rate-limited sending with retry and dead-letter handling','Delivery, bounce, complaint and delay event tracking','Campaign activity and recipient-level status visibility','Responsible-sending, suppression and audit controls'],
      projectAdvantages:['Combines internal email workflows and campaign operations','Validates recipients before queue submission','Controls sending pace to protect sender reputation','Connects accepted messages with downstream delivery events','Makes communication activity and campaign outcomes easier to monitor'],
      slideHeight:'100vh', projectMobileImg:'/assets/portfolio/projects/internal-email-system-leadmaster-mobile.svg', projectMobilePreview:true,
      projectTechnologies:['Cloudflare Workers','Cloudflare Queues','Durable Objects','D1 Database','AWS SES SMTP','JavaScript'],
      slideBgColor:'#ffffff', technologyIcons:[<SiCloudflare key="cf" className="tech-icon"/>,<SiAmazonaws key="aws" className="tech-icon"/>],
    },
    {
      slideNumberImg:'/assets/portfolio/2.svg', projectImg:'/assets/project-covers/Project Cover - Master AI - Multi-Agent Workspace.png', projectTitle:'CEO Command — Dashboard & MCP',
      projectLinks:[
        {label:'MCP source repository',url:'https://github.com/DevJel/IM_THE_CEO_MCP'},
        {label:'Dashboard source repository',url:'https://github.com/DevJel/CEO_DASHBOARD-'},
        {label:'MCP Worker health',url:'https://im-the-ceo-mcp.imtheceomcp.workers.dev/healthz'},
      ],
      projectLinkNote:'Governed multi-agent executive platform: CEO Command dashboard client plus IM THE CEO MCP for department agents, approvals, reports and compliance. Live dashboard Worker deployment remains a release gate.',
      projectDescription:'CEO Command is an executive operating platform pairing a private dashboard with IM THE CEO MCP — multi-agent department governance, dual review of reports, compliance tools, email-review workflows and CEO-private memory. Agents prepare drafts and recommendations; humans approve consequential actions.',
      projectPurpose:'Give the CEO a single governed surface for verified organizational information, department agent outputs, approvals, compliance items and email review cases, with the MCP as the authoritative policy and data boundary.',
      projectFeatures:['CEO Command executive dashboard modules','IM THE CEO MCP multi-agent department governance','GM and Work Quality Checker dual report review','Compliance reminders and high-risk decision gates','Independent CEO email handler integration path','CEO-private memory and append-only audit trail','Cloudflare Worker HTTP MCP transport','Human approval before consequential actions'],
      projectAdvantages:['Separates presentation (dashboard) from authority (MCP)','Keeps specialist agents scoped to department charters','Enforces dual review on report publication','Makes compliance and high-risk decisions visible to the CEO','Avoids fabricating readiness when backends are incomplete'],
      slideHeight:'100vh', projectMobileImg:'/assets/multi-ai-agent-mobile-view.jpg', projectMobilePreview:true,
      projectTechnologies:['Cloudflare Workers','MCP','Turso','Workers AI','TypeScript','Amazon SES'],
      slideBgColor:'#fff7f0', technologyIcons:[<SiCloudflare key="cf" className="tech-icon"/>,<SiTypescript key="ts" className="tech-icon"/>],
    },
    {
      slideNumberImg:'/assets/portfolio/3.svg', projectImg:'/assets/project-covers/Project Cover - Proctorava Learning Management System.png', projectTitle:'LEARNING MANAGEMENT SYSTEM - PROCTORAVA', projectDeveloper:'Jelvan R · Developer',
      projectLinks:[{label:'Explore Jels Kitchenwares',url:'https://jels-kitchenwares.pages.dev/'}], projectLinkNote:'Private product showcase. Applicant records, identity documents, verification results, assessment content and proctoring data are not public.',
      projectDescription:'PROCTORAVA is a learning and assessment management platform focused on secure candidate and learner assessment journeys. It brings applicant registration, profile completion, identity verification, assessment delivery and proctoring controls into one guided experience for recruitment, education and workforce development.',
      projectPurpose:'Provide a consistent, auditable assessment journey from registration and identity checks through assessment completion and authorized review, while protecting candidate privacy and restricting sensitive verification data.',
      projectFeatures:['Applicant registration and structured profile capture','Email one-time-password verification for account access','Guided identity verification using a live phone-based identity capture flow','Assessment portal with clear instructions and readiness checks','Browser-based assessment experience with proctoring signals and session controls','Microphone and screen-permission checks before a monitored session','Window or tab focus-change handling with configurable pause and review rules','Recruitment administrator access separated from applicant access','Assessment status, review workflow and outcome record organization','Email notifications through a server-side mail delivery integration'],
      projectAdvantages:['Creates one guided journey instead of disconnected registration and assessment steps','Improves consistency of identity and readiness checks','Helps reviewers organize assessment sessions and evidence','Supports remote assessment with transparent candidate instructions','Separates applicant-facing workflows from restricted recruitment administration'],
      slideHeight:'100vh', projectMobileImg:'/assets/portfolio/projects/mobileview-proctorava.png', projectMobilePreview:true,
      projectTechnologies:['Cloudflare Pages','Cloudflare Workers','D1 Database','Amazon SES','Cloudflare Turnstile','Identity verification integration','Browser media and screen APIs'],
      slideBgColor:'#ffffff', technologyIcons:[<SiCloudflare key="cf" className="tech-icon"/>,<SiTypescript key="ts" className="tech-icon"/>,<SiAmazonaws key="aws" className="tech-icon"/>],
    },
    {
      slideNumberImg:'/assets/portfolio/4.svg', projectImg:'/assets/project-covers/Project Cover - Knowledge Center System.png', projectTitle:'Knowledge Center System',
      projectLinks:[{label:'Open Knowledge Center',url:'https://app-bible.jelvan.pro/'},{label:'Public source repository',url:'https://github.com/DevJel/knowledge-center-system'}],
      projectDescription:'An organizational knowledge and learning platform for policies, SOPs, process maps, role-based learning paths, technical references, onboarding materials and operational playbooks.',
      projectPurpose:'Give employees and managers one trusted place to find current policies, procedures, training and operational knowledge, reducing repeated questions and inconsistent practices.',
      projectFeatures:['Standalone topic and chapter pages','Searchable and shareable learning content','Step-by-step implementation guidance','Architecture and process diagrams','Examples, checklists and official references','Reference update and page maintenance guides'],
      projectAdvantages:['Makes technical knowledge easier to discover','Supports self-paced learning','Connects related topics into learning paths','Encourages verification against official sources'],
      slideHeight:'100vh', projectMobileImg:PHONE_IMG,
      projectTechnologies:['HTML','CSS','JavaScript','Cloudflare Pages','Markdown documentation'],
      slideBgColor:'#ffffff', technologyIcons:[<SiCloudflare key="cf" className="tech-icon"/>],
    },
    {
      slideNumberImg:'/assets/portfolio/5.svg', projectImg:'/assets/project-covers/Project Cover - HR Information System.png', projectTitle:'Bolek HRIS',
      projectLinks:[
        {label:'Open Bolek HRIS preview',url:'https://bolek-hris.pages.dev'},
        {label:'Public source repository',url:'https://github.com/DevJel/Bolek-HRIS'},
      ],
      projectLinkNote:'Cloudflare Pages frontend is deployed. Treat backend authentication, SQLite origin and mail as environment-specific until production readiness checks pass.',
      projectDescription:'Bolek HRIS is a production-oriented Human Resource Information System with persistent SQLite storage, WebAuthn passkeys, GitHub and Cloudflare Access sign-in, employee directory bulk workflows, leave and travel, payroll calculations, attendance snapshots and theme-matched SMTP / AWS SES email.',
      projectPurpose:'Give people operations one governed system for directory, leave, travel, payroll snapshots and authenticated HR workflows with real persistence instead of mock data.',
      projectFeatures:['Public marketing landing and walkthrough inquiry','WebAuthn passkeys, GitHub OAuth and Cloudflare Access','Work email OTP and session security','Employee directory with bulk status and delete','CSV import/export and leave requests','Travel itineraries and approval flows','Payroll calculations and attendance snapshots','Transactional SMTP or AWS SES v2 email','WebGL liquid-glass navigation and responsive dock'],
      projectAdvantages:['Replaces the earlier prototype HRIS with a dedicated Bolek product line','Zero mock data in core HR records when the origin is configured','Stronger auth options including passkeys and Zero Trust','Clear separation of public landing and authenticated HR app','Documented bindings, secrets and deployment path'],
      slideHeight:'100vh', projectMobileImg:PHONE_IMG,
      projectTechnologies:['React 19','TypeScript','Vite','Tailwind CSS','Node.js','SQLite','WebAuthn','Cloudflare Pages'],
      slideBgColor:'#ffffff', technologyIcons:[<SiCloudflare key="cf" className="tech-icon"/>,<SiReact key="react" className="tech-icon"/>,<SiTypescript key="ts" className="tech-icon"/>],
    },
    {
      slideNumberImg:'/assets/portfolio/6.svg', projectImg:'/assets/project-covers/Project Cover - BOLEKpad Personal Workspace.png', projectTitle:'BolekPad — Project Workspace',
      projectLinks:[{label:'Open BolekPad',url:'https://bolek-pad.pages.dev'}],
      projectLinkNote:'Live Cloudflare Pages production. Source repository is private; public description covers product capabilities only.',
      projectDescription:'BolekPad is a multi-user project workspace with Kanban boards, list view, task collaboration, CRM contacts, calendar events, account preferences and a private AI assistant. Built on Cloudflare Pages Functions, D1, Workers AI and Amazon SES SMTP.',
      projectPurpose:'Give teams one responsive workspace for projects, tasks, contacts and calendar work, with explicit confirmation on destructive and AI-proposed changes.',
      projectFeatures:['Kanban drag-and-drop with configurable columns','Task details, checklist metadata, labels and assignees','List view with priority, due date and filters','Comments, activity timeline and notifications','CRM contacts with CSV/JSON import','Workspace calendar events','Private AI assistant with confirm-before-apply actions','Allowlisted auth, sessions and demo email OTP'],
      projectAdvantages:['Latest BolekPad production release on Cloudflare Pages','Project-scoped boards instead of a generic notes concept','AI mutations require user confirmation and ownership checks','Production and preview D1 databases stay separate','Designed for desktop, tablet and mobile'],
      slideHeight:'100vh', projectMobileImg:PHONE_IMG,
      projectTechnologies:['Cloudflare Pages Functions','D1 Database','Workers AI','Amazon SES SMTP','HTML','CSS','JavaScript'],
      slideBgColor:'#fff7f0', technologyIcons:[<SiCloudflare key="cf" className="tech-icon"/>,<SiTypescript key="ts" className="tech-icon"/>,<SiAmazonaws key="aws" className="tech-icon"/>],
    },
    {
      slideNumberImg:'/assets/portfolio/7.svg', projectImg:'/assets/portfolio/projects/06-printing-store-dashboard.svg', projectTitle:'Jels Kitchenwares',
      projectLinks:[{label:'Explore Jels Kitchenwares',url:'https://jels-kitchenwares.pages.dev/'}], projectLinkNote:'Live storefront showcase. Product presentation and shopping experience are represented by the linked Jels Kitchenwares storefront.',
      projectDescription:'A responsive kitchenware storefront presenting glass cookware through product-focused browsing, clear product information and a streamlined shopping experience.',
      projectPurpose:'Present kitchenware products clearly, help shoppers explore the range, and provide a straightforward path from product discovery to purchase.',
      projectFeatures:['Responsive storefront presentation','Glass cookware product discovery','Product information and visual merchandising','Mobile-friendly browsing experience','Direct access to the live storefront'],
      projectAdvantages:['Makes cookware products easier to discover','Keeps product information clear and accessible','Supports desktop and mobile shopping journeys','Connects the portfolio showcase to the live storefront'],
      slideHeight:'100vh', projectMobileImg:PHONE_IMG,
      projectTechnologies:['Responsive storefront','E-commerce','Product presentation','Glass cookware'],
      slideBgColor:'#ffffff', technologyIcons:[<SiReact key="react" className="tech-icon"/>],
    },
    {
      slideNumberImg:'/assets/portfolio/8.svg', projectImg:'/assets/project-covers/Project Cover - Developers Playground DevAI.png', projectTitle:'Developers Playground | DevAI',
      projectLinks:[{label:'Open xCoder',url:'https://app.xcoder.jelvan.pro/'}],
      projectLinkNote:'Development status varies by feature. Live payment, email, model and connector integrations require independent verification.',
      projectDescription:'An AI-assisted developer workspace designed to combine conversational coding support, project resources, connectors, media handling and development workflow tools in one browser-based environment.',
      projectPurpose:'Help technology teams standardize development workflows, improve delivery visibility and safely adopt AI-assisted engineering with approval gates, access controls and usage monitoring.',
      projectFeatures:['Guest question and authenticated workspace flows','AI chat and conversation history','Connector and plugin management concepts','Private media and resource handling','Model and usage controls','Review-before-send automation concepts'],
      projectAdvantages:['Brings common developer utilities together','Supports AI-assisted exploration and drafting','Provides a structured place for integrations','Designed with review and access boundaries in mind'],
      slideHeight:'100vh', projectMobileImg:PHONE_IMG,
      projectTechnologies:['Cloudflare Workers','Workers AI','D1 Database','R2 Storage','Durable Objects','Turnstile','Amazon SES'],
      slideBgColor:'#fff7f0', technologyIcons:[<SiCloudflare key="cf" className="tech-icon"/>,<SiTypescript key="ts" className="tech-icon"/>,<SiNextdotjs key="next" className="tech-icon"/>],
    },
  ];
  return { highlightedProjects };
};
