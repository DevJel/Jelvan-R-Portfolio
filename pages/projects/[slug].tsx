import React from 'react';
import type { GetStaticPaths, GetStaticProps, NextPage } from 'next';
import Link from 'next/link';
import PortfolioLayout from '../../components/PortfolioLayout/PortfolioLayout';
import { PAGES } from '../../utils/seo';
import Navbar from '../../components/Navbar/Navbar';
import { getProjectRepositories } from '../../components/ProjectRepositoryExplorer/projectRepositoryData';
import type { ProjectRepository } from '../../components/ProjectRepositoryExplorer/projectRepositoryData';
import { projectShowcaseBySlug } from '../../components/ProjectRepositoryExplorer/projectShowcase';
import { projectArchitectureBySlug } from '../../components/ProjectRepositoryExplorer/projectArchitecture';
import ProjectAgentCommand from '../../components/ProjectAgentCommand/ProjectAgentCommand';
import ProjectCaseStudySections from '../../components/ProjectCaseStudy/ProjectCaseStudySections';

type Project = {
  slug: string; number: string; title: string; summary: string; maturity: string; developer?: string;
  stack: string[]; systems?: string[]; folders: { name: string; purpose: string; access: string }[];
  setup: string[]; platforms: { name: string; steps: string[] }[];
  practices: string[]; links: { label: string; url: string }[];
};

const projects: Project[] = [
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
  }
];

const commonPlatforms = [
  { name: 'Docker (optional local)', steps: ['Review the repository Dockerfile if present.', 'Build only with synthetic configuration.', 'Do not bake secrets into images.'] }
];

const ProjectDetailPage: NextPage<{
  project: Project;
  repositories: ProjectRepository[];
}> = ({ project, repositories }) => {
  const showcase = projectShowcaseBySlug[project.slug];
  const architecture = projectArchitectureBySlug[project.slug];
  const seo = {
    ...PAGES.projects,
    title: project.title + ' | Projects | Jelvan Ricolcol',
    description: project.summary,
    path: '/projects/' + project.slug
  };

  return (
    <PortfolioLayout seo={seo}>
      <Navbar isLogoExpanded={true} />
      <main className="project-detail-shell" style={{ backgroundColor: showcase?.backgroundColor || '#ffffff' }}>
        <Link href="/projects" className="project-detail-back">← Back to all projects</Link>

        <header className="project-detail-hero">
          <div className="project-detail-hero__content">
            <span className="project-detail-eyebrow">
              PROJECT {project.number} / DETAIL & ENGINEERING GUIDE
            </span>
            <h1 className="project-detail-title">{project.title}</h1>

            <p className="project-detail-eyebrow">PLATFORM & INFRASTRUCTURE</p>
            <div className="project-detail-tags">
              {project.stack.map((item) => (
                <span className="project-detail-tag" key={item}>{item}</span>
              ))}
            </div>

            {showcase?.languages && (
              <>
                <p className="project-detail-eyebrow" style={{ marginTop: '1rem' }}>LANGUAGES & FORMATS</p>
                <div className="project-detail-tags">
                  {showcase.languages.map((item) => (
                    <span className="project-detail-tag project-detail-tag--orange" key={item}>{item}</span>
                  ))}
                </div>
              </>
            )}

            {project.links.length > 0 && (
              <div className="project-detail-actions">
                {project.links.map((link) => (
                  <a
                    className="project-detail-action"
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label} ↗
                  </a>
                ))}
              </div>
            )}
          </div>
        </header>

        <section className="project-detail-section">
          <span className="project-detail-eyebrow">OVERVIEW</span>
          <h2>Project overview</h2>
          <p className="project-detail-intro">{showcase?.description || project.summary}</p>
          <div className="project-detail-status">
            <strong>Project status:</strong> {project.maturity}
          </div>
        </section>

        <ProjectCaseStudySections
          project={project}
          showcase={showcase || { purpose: project.summary }}
          architecture={architecture}
        />

        {showcase?.features && (
          <section className="project-detail-section">
            <span className="project-detail-eyebrow">CAPABILITIES</span>
            <h2>Key features</h2>
            <div className="project-detail-feature-grid">
              {showcase.features.map((feature, index) => (
                <article className="project-detail-card" key={feature}>
                  <span className="project-detail-number">{String(index + 1).padStart(2, '0')}</span>
                  <p>{feature}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {showcase?.advantages && (
          <section className="project-detail-section">
            <span className="project-detail-eyebrow">VALUE</span>
            <h2>Advantages</h2>
            <div className="project-detail-feature-grid">
              {showcase.advantages.map((advantage, index) => (
                <article className="project-detail-card" key={advantage}>
                  <span className="project-detail-number">{String(index + 1).padStart(2, '0')}</span>
                  <p>{advantage}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {project.systems && (
          <section className="project-detail-section">
            <span className="project-detail-eyebrow">SOLUTION SCOPE</span>
            <h2>Related organizational systems and modules</h2>
            <div className="project-detail-system-grid">
              {project.systems.map((item, index) => (
                <article className="project-detail-card" key={item}>
                  <span className="project-detail-number">{String(index + 1).padStart(2, '0')}</span>
                  <p>{item}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        <section className="project-detail-section">
          <ProjectAgentCommand
            projectTitle={project.title}
            repositoryUrl={repositories[0]?.repoUrl}
            repositoryVisibility={repositories[0]?.visibility ?? 'concept / unverified source'}
          />
        </section>

        <section className="project-detail-section">
          <span className="project-detail-eyebrow">DEVELOPMENT</span>
          <h2>Local installation and preparation</h2>
          <ol className="project-detail-list">
            {project.setup.map((step) => <li key={step}>{step}</li>)}
          </ol>
        </section>

        <section className="project-detail-section">
          <span className="project-detail-eyebrow">DELIVERY</span>
          <h2>Deployment options</h2>
          <div className="project-detail-platform-grid">
            {[...project.platforms, ...commonPlatforms].map((platform) => (
              <article className="project-detail-card" key={platform.name}>
                <h3>{platform.name}</h3>
                <ol className="project-detail-list">
                  {platform.steps.map((step) => <li key={step}>{step}</li>)}
                </ol>
              </article>
            ))}
          </div>
        </section>

        <section className="project-detail-section">
          <span className="project-detail-eyebrow">ENGINEERING PRACTICE</span>
          <h2>Best practices</h2>
          <ul className="project-detail-list">
            {project.practices.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>

        <section className="project-detail-section">
          <span className="project-detail-eyebrow">SOURCE FOLDERS</span>
          <h2>Repository guidance</h2>
          <div className="project-detail-feature-grid">
            {project.folders.map((folder) => (
              <article className="project-detail-card" key={folder.name}>
                <h3>{folder.name}</h3>
                <p>{folder.purpose}</p>
                <p><strong>Access:</strong> {folder.access}</p>
              </article>
            ))}
          </div>
        </section>

        <footer className="project-detail-footer">
          <Link href="/projects">← All selected projects</Link>
          <Link href="/portfolio/contact">Discuss a project →</Link>
        </footer>
      </main>
    </PortfolioLayout>
  );
};

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: projects.map(project => ({ params: { slug: project.slug } })),
  fallback: false
});

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const project = projects.find((item) => item.slug === params?.slug);
  if (!project) return { notFound: true };
  const repositories = await getProjectRepositories(project.slug);
  return { props: { project, repositories } };
};

export default ProjectDetailPage;
