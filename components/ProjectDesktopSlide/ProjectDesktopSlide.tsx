import React from 'react';
import * as Styled from './ProjectDesktopSlide.styles';
import Image from 'next/legacy/image';
import Link from 'next/link';
import { IHighlightedProject } from '../../types/portfolio';

const PROJECT_ROUTES: { match: string; slug: string }[] = [
  { match: 'leadmaster', slug: 'leadmaster-email-campaign-platform' },
  { match: 'master ai', slug: 'master-ai-multi-agent-workspace' },
  { match: 'ceo command', slug: 'master-ai-multi-agent-workspace' },
  { match: 'proctorava', slug: 'proctorava-learning-management-system' },
  { match: 'knowledge center', slug: 'knowledge-center-system' },
  { match: 'hr information', slug: 'hr-information-system' },
  { match: 'bolek hris', slug: 'hr-information-system' },
  { match: 'bolekpad', slug: 'bolekpad-personal-workspace' },
  { match: 'bolek pad', slug: 'bolekpad-personal-workspace' },
  { match: 'printing', slug: 'online-printing-store' },
  { match: 'devai', slug: 'developers-playground-devai' },
  { match: 'playground', slug: 'developers-playground-devai' },
];

export const getProjectRoute = (title: string): string => {
  const normalized = title.toLowerCase();
  const hit = PROJECT_ROUTES.find((route) => normalized.includes(route.match));
  return hit ? `/projects/${hit.slug}` : '/projects';
};

interface Props extends IHighlightedProject {
  isFirstSlide?: boolean;
}

const ProjectDesktopSlide = ({
  projectImg,
  projectTitle,
  projectDescription,
  isFirstSlide,
}: Props): JSX.Element => {
  return (
    <Styled.Container>
      <Styled.ImageWrapper>
        <Image
          src={projectImg}
          alt={`${projectTitle} project preview`}
          layout="fill"
          objectFit="cover"
          quality={90}
          priority={Boolean(isFirstSlide)}
        />
      </Styled.ImageWrapper>
      <Styled.Content>
        <h3>{projectTitle}</h3>
        <p>{projectDescription}</p>
        <Link href={getProjectRoute(projectTitle)} passHref legacyBehavior>
          <Styled.Cta>View project</Styled.Cta>
        </Link>
      </Styled.Content>
    </Styled.Container>
  );
};

export default ProjectDesktopSlide;
