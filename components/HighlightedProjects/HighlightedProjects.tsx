import React, { useRef } from 'react';
import * as Styled from './HighlightedProjects.styles';
import { useHighlightedProjectsData } from './HighlightedProjects.config';
import Navbar from '../Navbar/Navbar';
import SectionHeader from '../Typography/SectionHeader/SectionHeader';
import PortfolioParagraph from '../Typography/PortfolioParagraph/PortfolioParagraph';
import Image from 'next/legacy/image';
import ScrollHint from '../ScrollHint/ScrollHint';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { getProjectRoute } from '../ProjectDesktopSlide/ProjectDesktopSlide';

export interface Props {
  withNavbar?: boolean;
}

/** Presents the selected projects in a consistent, responsive sequence. */
const HighlightedProjects = ({ withNavbar = true }: Props): JSX.Element => {
  const { highlightedProjects } = useHighlightedProjectsData();
  const projectsTrackRef = useRef<HTMLDivElement>(null);

  const scrollProjects = (direction: -1 | 1) => {
    const track = projectsTrackRef.current;
    if (!track) return;

    const card = track.querySelector<HTMLElement>('[data-project-card]');
    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
    const distance = card ? card.offsetWidth + gap : track.clientWidth;
    track.scrollBy({ left: direction * distance, behavior: 'smooth' });
  };

  return (
    <Styled.Container>
      {withNavbar && <Navbar isLogoExpanded={true} />}

      <Styled.ProjectsHero>
        <Styled.HeroLeftColumn>
          <SectionHeader
            variant={'medium'}
            headerText={'Selected Projects'}
            margin={'0'}
            color={'#171717'}
          />
          <PortfolioParagraph
            margin={'1rem 0'}
            paragraphText={
              'A portfolio of connected digital transformation capabilities for organizations — from end-to-end Human Resources and workforce operations to AI automation, knowledge management, finance, customer service, IT operations, communications and business systems.'
            }
            withDarkColor={true}
            variant={'large'}
            withAnimatedPresence
          />
          <PortfolioParagraph
            margin={'1rem 0'}
            paragraphText={
              'The goal is to connect people, processes, data and technology across the organization. Each project guide includes system opportunities, local setup, deployment pathways and engineering best practices. Private source code, credentials and organization-specific information remain protected.'
            }
            withDarkColor={true}
            variant={'medium'}
            withAnimatedPresence
          />
        </Styled.HeroLeftColumn>
        <Styled.HeroRightColumn>
          <Styled.ImageContainer
            position={{ top: '0', right: '0' }}
            className={'laptop-wrapper'}
          >
            <Styled.FloatingImgContainer variant={'laptop'}>
              <Image
                src={'/assets/portfolio/laptop-lms.png'}
                quality={95}
                height={800}
                width={800}
                objectFit={'contain'}
                alt={'Laptop showing a portfolio project'}
                priority
                className={'laptop'}
              />
            </Styled.FloatingImgContainer>
          </Styled.ImageContainer>
          <Styled.ImageContainer
            position={{ top: '35%', right: '10px' }}
            className={'mobile-wrapper'}
          >
            <Styled.FloatingImgContainer variant={'phone'}>
              <Image
                src={'/assets/portfolio/landing-mobile.png'}
                quality={95}
                height={450}
                width={350}
                alt={'Phone showing a portfolio project'}
                layout={'fixed'}
                objectFit={'contain'}
                priority
                className={'mobile'}
              />
            </Styled.FloatingImgContainer>
          </Styled.ImageContainer>
          <Styled.ImageContainer
            position={{ bottom: '6rem', left: '0' }}
            className={'watch-wrapper'}
          >
            <Styled.FloatingImgContainer variant={'watch'}>
              {/* Native img keeps true alpha for the transparent watch SVG. */}
              <img
                src={'/assets/portfolio/landing-watch.svg?v=20261222-transparent-3'}
                width={200}
                height={200}
                alt={'Smartwatch showing a portfolio project'}
                className={'watch'}
                style={{ width: 200, height: 200, objectFit: 'contain', background: 'transparent' }}
              />
            </Styled.FloatingImgContainer>
          </Styled.ImageContainer>
        </Styled.HeroRightColumn>
        <ScrollHint />
      </Styled.ProjectsHero>

      <Styled.ProjectGallery aria-labelledby="selected-projects-gallery-title">
        <Styled.GalleryHeader>
          <div>
            <span className="eyebrow">PROJECTS</span>
            <h2 id="selected-projects-gallery-title">Selected work</h2>
            <p>Explore each project using the same clean, responsive preview.</p>
          </div>
          <Styled.GalleryControls aria-label="Project gallery controls">
            <button type="button" aria-label="Scroll projects left" onClick={() => scrollProjects(-1)}>
              <FiChevronLeft aria-hidden="true" />
            </button>
            <button type="button" aria-label="Scroll projects right" onClick={() => scrollProjects(1)}>
              <FiChevronRight aria-hidden="true" />
            </button>
          </Styled.GalleryControls>
        </Styled.GalleryHeader>

        <Styled.ProjectTrack
          ref={projectsTrackRef}
          aria-label="Selected projects"
          tabIndex={0}
        >
          {highlightedProjects.map((project, index) => (
            <Styled.ProjectCard key={project.projectTitle} data-project-card>
              <Styled.ImageWrapper style={{ backgroundColor: project.slideBgColor }}>
                {project.projectArt ?? (
                  <Image
                    src={project.projectImg}
                    alt={`${project.projectTitle} project preview`}
                    layout="fill"
                    objectFit="contain"
                    quality={88}
                    sizes="(max-width: 700px) 88vw, (max-width: 1100px) 70vw, 58vw"
                    priority={index < 2}
                    loading={index < 2 ? 'eager' : 'lazy'}
                  />
                )}
              </Styled.ImageWrapper>
              <Styled.CoverFooter>
                <div>
                  <Styled.ProjectTitle>{project.projectTitle}</Styled.ProjectTitle>
                  <Styled.ProjectDescription>{project.projectDescription}</Styled.ProjectDescription>
                </div>
                <Styled.SampleLink
                  href={getProjectRoute(project.projectTitle)}
                  aria-label={`Open ${project.projectTitle} project guide`}
                >
                  View details
                </Styled.SampleLink>
              </Styled.CoverFooter>
            </Styled.ProjectCard>
          ))}
        </Styled.ProjectTrack>
      </Styled.ProjectGallery>
    </Styled.Container>
  );
};

export default HighlightedProjects;
