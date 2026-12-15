import React from 'react';
import * as Styled from './Resume.styles';
import TextList from '../TextList/TextList';

import {
  aiAutomationSkills,
  certifications,
  digitalStrategySkills,
  education,
  keyHighlights,
  professionalExperience,
  strategicHrSkills,
} from './Resume.config';
import {
  FiDownload,
  FiGlobe,
  FiMail,
  FiPhoneOutgoing,
} from 'react-icons/fi';
import { SiLinkedin } from 'react-icons/si';
import PortfolioParagraph from '../Typography/PortfolioParagraph/PortfolioParagraph';
import ProfessionalExperience from '../ProfessionalExperience/ProfessionalExperience';
import Navbar from '../Navbar/Navbar';
import WithSparkles from '../WithSparkles/WithSparkles';

const PHONE_DISPLAY = '+63 934 995 2642';
const EMAIL = 'hello@work.jelvan.pro';
const CV_PDF = '/assets/jelvan-ricolcol-resume.pdf';

const Resume = (): JSX.Element => {
  return (
    <Styled.Container>
      <Navbar isLogoExpanded={true} />
      <Styled.ResumeWrapper>
        <Styled.LeftColumn>
          <Styled.ContactInfo>
            <Styled.ContactLink as="span">
              <FiGlobe />
              portfolio.jelvan.pro
            </Styled.ContactLink>
            <Styled.ContactLink as="span">
              <FiMail />
              {EMAIL}
            </Styled.ContactLink>
            <Styled.ContactLink as="span">
              <FiPhoneOutgoing />
              {PHONE_DISPLAY}
            </Styled.ContactLink>
            <p>Baguio City, Philippines</p>
          </Styled.ContactInfo>

          <TextList variant={'withHeader'} textBulletPoints={strategicHrSkills} headerText={'Strategic HR'} />
          <TextList variant={'withHeader'} textBulletPoints={digitalStrategySkills} headerText={'Digital Strategy & Platform Support'} />
          <TextList variant={'withHeader'} textBulletPoints={aiAutomationSkills} headerText={'AI & Software Engineering'} />
        </Styled.LeftColumn>

        <Styled.RightColumn>
          <Styled.SummaryHeader>
            <Styled.Name>
              <Styled.NameSparkles>
                <WithSparkles color={'#f48120'}>
                  Jelvan<span className="reg">®</span> Ricolcol
                </WithSparkles>
              </Styled.NameSparkles>
            </Styled.Name>
            <Styled.Title>
              AI Engineer | Full Stack Software Developer | Strategic HR & Digital Transformation Practitioner
            </Styled.Title>

            <Styled.SocialLinksWrapper>
              <Styled.SocialMediaLink as="span">
                <SiLinkedin className={'social-media-icon'} />
                linkedin.com/in/jelvanricolcol
              </Styled.SocialMediaLink>
              <Styled.SocialMediaLink as="span" $hideOnMobile>
                <FiGlobe className={'social-media-icon'} />
                portfolio.jelvan.pro
              </Styled.SocialMediaLink>
              <Styled.SocialMediaLink as="span" $hideOnMobile>
                <FiMail className={'social-media-icon'} />
                {EMAIL}
              </Styled.SocialMediaLink>
              <Styled.SocialMediaLink as="span" $hideOnMobile>
                <FiPhoneOutgoing className={'social-media-icon'} />
                {PHONE_DISPLAY}
              </Styled.SocialMediaLink>
              <Styled.SocialMediaLink href={CV_PDF} download="Jelvan-Ricolcol-Resume.pdf">
                <FiDownload className={'social-media-icon'} />
                Download CV
              </Styled.SocialMediaLink>
            </Styled.SocialLinksWrapper>

            <Styled.HR />
            <Styled.Summary>
              <Styled.ResumeHeader>Profile Summary</Styled.ResumeHeader>
              <PortfolioParagraph
                margin={'0'}
                paragraphText={`AI Engineer, Full Stack Software Developer Lead, and strategic HR professional with experience building AI-powered applications, scalable digital platforms, APIs, cloud-connected workflows, and business automation solutions. Background combines technical delivery with global support, HR operations, and digital transformation, translating business requirements into secure, functional systems and practical operational improvements.`}
                withDarkColor={true}
                variant={'medium'}
                withAnimatedPresence={false}
              />
            </Styled.Summary>
          </Styled.SummaryHeader>

          <Styled.ResumeHeader>Key Highlights</Styled.ResumeHeader>
          <Styled.Projects>
            {keyHighlights.map((highlight) => (
              <p key={highlight.label}>
                <strong>{highlight.value}</strong> {highlight.label}
              </p>
            ))}
          </Styled.Projects>

          <Styled.ResumeHeader>Professional Experience</Styled.ResumeHeader>
          <PortfolioParagraph
            margin={'0'}
            paragraphText={'Experience across AI engineering, full-stack software development, Meta developer platform support, global shared-services HR, and customer experience.'}
            withDarkColor={true}
            variant={'medium'}
            withAnimatedPresence={false}
          />
          {professionalExperience.map((experience, id) => (
            <ProfessionalExperience key={id} {...experience} />
          ))}

          <Styled.ResumeHeader>Education & Professional Development</Styled.ResumeHeader>
          {education.map((item) => (
            <Styled.EducationDetails key={item.school}>
              <h4>
                {item.degree}
                <span>{item.timeFrame}</span>
              </h4>
              <Styled.University>{item.school}</Styled.University>
              <PortfolioParagraph
                margin={'0 0 1rem 0'}
                paragraphText={item.description}
                withDarkColor={true}
                variant={'medium'}
                withAnimatedPresence={false}
              />
            </Styled.EducationDetails>
          ))}

          <Styled.ResumeHeader>Professional Certifications & Development</Styled.ResumeHeader>
          <Styled.Projects>
            {certifications.map((certification) => (
              <p key={certification.title}>
                <strong>{certification.title}:</strong> {certification.issuer}
              </p>
            ))}
          </Styled.Projects>

          <Styled.ClosingNote>
            <Styled.HR />
            <Styled.Projects>
              <p>
                For professional inquiries, project discussions, or verification and documentation requests, email me at <strong>{EMAIL}</strong>.
              </p>
            </Styled.Projects>
          </Styled.ClosingNote>
        </Styled.RightColumn>
      </Styled.ResumeWrapper>
    </Styled.Container>
  );
};

export default Resume;
