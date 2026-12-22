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
import { projectEngineeringCaseStudies } from '../../components/ProjectCaseStudy/projectEngineeringCaseStudies';
import { projects, type Project } from '../../components/ProjectRepositoryExplorer/projectCatalog';

const commonPlatforms = [
  { name: 'Netlify', steps: ['Import the repository and select the correct framework preset.', 'Set the build command and publish directory from the project configuration.', 'Add environment variables in the Netlify UI; never commit secrets.', 'Test the deploy preview, redirects, headers and forms before publishing.'] },
  { name: 'Self-hosted / Docker', steps: ['Create a production build using the project documented command.', 'Build a minimal non-root container image and pin dependency versions.', 'Inject secrets at runtime through the hosting platform secret manager.', 'Terminate TLS at a trusted proxy, configure health checks and resource limits.', 'Set up backups, centralized logs, monitoring and a tested rollback process.'] }
];

const ProjectDetailPage: NextPage<{
  project: Project;
  repositories: ProjectRepository[];
}> = ({ project, repositories }) => {
  const showcase = projectShowcaseBySlug[project.slug];
  const architecture = projectArchitectureBySlug[project.slug];
  const engineeringCaseStudy = projectEngineeringCaseStudies[project.slug];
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
        <Link href="/projects" className="project-detail-button project-detail-button--secondary">← Back to all projects</Link>

        <header className="project-detail-hero">
          {showcase?.cover && (
            <div className="project-detail-hero__media" style={{ backgroundColor: showcase.backgroundColor }}>
              <img
                src={showcase.cover}
                alt={project.title + " project cover"}
                className="project-detail-hero__cover"
                width={2400}
                height={1350}
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </div>
          )}
          <div className="project-detail-hero__content">
            <span className="project-detail-eyebrow">
              PROJECT {project.number} / CASE STUDY & ENGINEERING GUIDE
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
                    className="project-detail-button project-detail-button--primary"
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

        <nav className="project-detail-toc" aria-label="Project detail sections">
          <a href="#overview">Overview</a>
          <a href="#purpose">Purpose</a>
          <a href="#case-study">Engineering case study</a>
          <a href="#architecture">Architecture</a>
          <a href="#features">Features</a>
          <a href="#setup">Setup</a>
          <a href="#delivery">Deployment</a>
          <a href="#source">Repository</a>
        </nav>

        <section id="overview" className="project-detail-section">
          <span className="project-detail-eyebrow">OVERVIEW</span>
          <h2>Project overview</h2>
          <p className="project-detail-intro">{showcase?.description || project.summary}</p>
          <div className="project-detail-status">
            <strong>Project status:</strong> {project.maturity}
          </div>
        </section>

        <ProjectCaseStudySections
          showcase={showcase || { purpose: project.summary }}
          architecture={architecture}
          engineeringCaseStudy={engineeringCaseStudy}
        />

        {showcase?.features && (
          <section id="features" className="project-detail-section">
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
          <section id="advantages" className="project-detail-section">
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
          <section id="modules" className="project-detail-section">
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

        <section id="workspace-tools" className="project-detail-section">
          <ProjectAgentCommand
            projectTitle={project.title}
            repositoryUrl={repositories[0]?.repoUrl}
            repositoryVisibility={repositories[0]?.visibility ?? 'concept / unverified source'}
          />
        </section>

        <section id="setup" className="project-detail-section">
          <span className="project-detail-eyebrow">DEVELOPMENT</span>
          <h2>Local installation and preparation</h2>
          <ol className="project-detail-list">
            {project.setup.map((step) => <li key={step}>{step}</li>)}
          </ol>
        </section>

        <section id="delivery" className="project-detail-section">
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

        <section id="practices" className="project-detail-section">
          <span className="project-detail-eyebrow">ENGINEERING PRACTICE</span>
          <h2>Best practices</h2>
          <ul className="project-detail-list">
            {project.practices.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>

        <section id="source" className="project-detail-section">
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
          <Link href="/projects" className="project-detail-button project-detail-button--secondary">← All selected projects</Link>
          <Link href="/portfolio/contact" className="project-detail-button project-detail-button--primary">Discuss a project →</Link>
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
