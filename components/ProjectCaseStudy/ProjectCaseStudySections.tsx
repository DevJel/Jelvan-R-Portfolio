import React from 'react';
import dynamic from 'next/dynamic';
import type { ProjectArchitecture } from '../ProjectRepositoryExplorer/projectArchitecture';

const MermaidDiagram = dynamic(
  () => import('../MermaidDiagram/MermaidDiagram'),
  { ssr: false }
);

type ProjectLike = {
  summary: string;
  maturity: string;
};

type ShowcaseLike = {
  purpose: string;
};

type Props = {
  project: ProjectLike;
  showcase: ShowcaseLike;
  architecture?: ProjectArchitecture;
};

const ProjectCaseStudySections = ({ project, showcase, architecture }: Props): JSX.Element => (
  <>
    <section className="project-detail-section">
      <span className="project-detail-eyebrow">PURPOSE</span>
      <h2>Why this project exists</h2>
      <div className="project-detail-card">
        <p>{showcase.purpose}</p>
      </div>
    </section>

    <section className="project-detail-section">
      <span className="project-detail-eyebrow">CASE STUDY</span>
      <h2>Problem, approach and outcome</h2>
      <p className="project-detail-intro">
        This page is a documentation-style case study: context, system logic, implementation
        guidance and operating constraints. It is written for engineers, operators and
        stakeholders who need a clear picture of how the application is intended to work.
      </p>
      <div className="project-detail-feature-grid">
        <article className="project-detail-card">
          <span className="project-detail-number">01</span>
          <h3>Context</h3>
          <p>{project.summary}</p>
        </article>
        <article className="project-detail-card">
          <span className="project-detail-number">02</span>
          <h3>Approach</h3>
          <p>
            Build around explicit modules, reviewed configuration and platform-native services
            rather than a single opaque monolith. Keep secrets, private records and production
            endpoints out of the public portfolio surface.
          </p>
        </article>
        <article className="project-detail-card">
          <span className="project-detail-number">03</span>
          <h3>Documentation posture</h3>
          <p>{project.maturity}</p>
        </article>
      </div>
    </section>

    {architecture ? (
      <section className="project-detail-section">
        <span className="project-detail-eyebrow">SYSTEM LOGIC</span>
        <h2>Architecture and application flow</h2>
        <p className="project-detail-intro">
          Mermaid diagrams describe the intended application logic: actors, services, data stores
          and decision points. Use them as a blueprint while validating the linked repository
          and deployment configuration.
        </p>
        <MermaidDiagram
          title="System context"
          chart={architecture.systemContext}
          caption="High-level components and relationships for this product."
        />
        {architecture.sequence ? (
          <MermaidDiagram
            title="Primary sequence"
            chart={architecture.sequence}
            caption="Main request or operational path from user action to outcome."
          />
        ) : null}
        {architecture.dataFlow ? (
          <MermaidDiagram
            title="Data and control flow"
            chart={architecture.dataFlow}
            caption="How information moves through guards, processing and audit."
          />
        ) : null}
        <div className="project-detail-card" style={{ marginTop: '1.25rem' }}>
          <h3>Design notes</h3>
          <ul className="project-detail-list">
            {architecture.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      </section>
    ) : null}
  </>
);

export default ProjectCaseStudySections;
