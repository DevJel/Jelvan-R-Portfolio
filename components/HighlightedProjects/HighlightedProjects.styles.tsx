import styled, { css } from 'styled-components';
import {
  floatingMobileKeyframes,
  floatingWatchKeyframes,
  floatKeyframes,
  slideTop,
} from '../../design-system/reusableCss';

export const Container = styled.section`
  min-height: 100vh;
  width: 100%;
  background: #ffffff;
  color: #171717;
`;

export const ProjectsHero = styled.div`
  min-height: 100vh;
  display: flex;
  position: relative;
  scroll-snap-align: center;

  @media ${({ theme }) => theme.media.tablet} {
    flex-direction: column;
    min-height: auto;

    > div:last-child {
      display: none;
    }
  }
`;

export const HeroLeftColumn = styled.div`
  flex: 0.4;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  padding: 4rem;

  h1 {
    line-height: 1.1;
    font-size: clamp(2.4rem, 5vw, 4.5rem);
    letter-spacing: -0.045em;
  }

  p {
    font-size: clamp(0.78rem, 0.9vw, 0.9rem) !important;
    line-height: 1.65;
    color: #454545;
  }

  @media ${({ theme }) => theme.media.tablet} {
    flex: 1;
    padding: 7rem 2rem 2rem;
  }

  @media ${({ theme }) => theme.media.phone} {
    padding: 6rem 1.25rem 1rem;

    h1 {
      font-size: clamp(2.4rem, 10vw, 3.5rem);
    }
  }
`;

export const HeroRightColumn = styled.div`
  flex: 0.6;
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: ${slideTop} 1s cubic-bezier(0.25, 0.46, 0.45, 0.94) both;

  :hover {
    .laptop-wrapper {
      transform: translateY(-4rem) scale(1.25);
    }

    .mobile-wrapper {
      transform: rotate(-5deg) translateX(-4rem) skew(-1deg) scale(1.25);
    }

    .watch-wrapper {
      transform: rotate(2deg) skew(-2deg) translateX(5rem) scale(1.2);
    }
  }

  @media ${({ theme }) => theme.media.tablet} {
    display: none;
  }
`;

interface ImgContainerProps {
  position: { top?: string; bottom?: string; right?: string; left?: string };
}

export const ImageContainer = styled.div<ImgContainerProps>`
  top: ${({ position }) => position.top};
  bottom: ${({ position }) => position.bottom};
  right: ${({ position }) => position.right};
  left: ${({ position }) => position.left};
  position: absolute;
  transition: all 0.5s ease-in-out;

  .laptop {
    transform: rotate(0deg) skew(0deg) scale(0.9);
  }

  .mobile {
    transform: rotate(5deg) skew(1deg) scale(0.8);
  }

  .watch {
    transform: rotate(-2deg) skew(2deg) scale(0.9);
    /*
     * The current landing-watch PNG contains white pixels in its canvas.
     * Multiply blends those pixels into the white hero surface so the
     * watch artwork reads without a visible rectangular white tile.
     */
    mix-blend-mode: multiply;
    background: transparent;
  }
`;

interface FloatingImgContainerProps {
  variant: 'laptop' | 'phone' | 'watch';
}

const laptopAnimation = css`
  animation: ${floatKeyframes} 6s ease-in-out infinite;
`;
const phoneAnimation = css`
  animation: ${floatingMobileKeyframes} 6s ease-in-out infinite;
`;
const watchAnimation = css`
  animation: ${floatingWatchKeyframes} 6s ease-in-out infinite;
`;

export const FloatingImgContainer = styled.figure<FloatingImgContainerProps>`
  position: relative;
  background: transparent;

  img {
    background: transparent;
  }

  ${({ variant }) => variant === 'laptop' && laptopAnimation};
  ${({ variant }) => variant === 'phone' && phoneAnimation};
  ${({ variant }) => variant === 'watch' && watchAnimation};
`;

export const ProjectGallery = styled.section`
  padding: clamp(3rem, 7vw, 6rem) 0 clamp(4rem, 8vw, 7rem);
  background: #ffffff;
  border-top: 1px solid #ededed;
`;

export const GalleryHeader = styled.div`
  max-width: 1320px;
  margin: 0 auto 1.75rem;
  padding: 0 clamp(1.1rem, 4.5vw, 4rem);
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.5rem;

  .eyebrow {
    color: #b95d17;
    font-size: 0.75rem;
    font-weight: 750;
    letter-spacing: 0.16em;
    text-transform: uppercase;
  }

  h2 {
    margin: 0.45rem 0;
    color: #171717;
    font-size: clamp(2rem, 4vw, 3.25rem);
    letter-spacing: -0.045em;
    line-height: 1.1;
  }

  p {
    margin: 0;
    color: #5a5a5a;
    line-height: 1.55;
  }

  @media (max-width: 560px) {
    align-items: flex-start;
    flex-direction: column;
    gap: 1rem;
  }
`;

export const GalleryControls = styled.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.6rem;

  button {
    display: grid;
    width: 44px;
    height: 44px;
    place-items: center;
    border: 1px solid #242424;
    border-radius: 50%;
    background: #ffffff;
    color: #171717;
    cursor: pointer;
    font-size: 1.25rem;
    transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
  }

  button:hover {
    border-color: #171717;
    background: #171717;
    color: #ffffff;
  }

  button:focus-visible {
    outline: 2px solid #f48120;
    outline-offset: 3px;
  }
`;

export const ProjectTrack = styled.div`
  display: flex;
  gap: clamp(1rem, 2.5vw, 2rem);
  overflow-x: auto;
  padding: 0 max(clamp(1.1rem, 4.5vw, 4rem), calc((100vw - 1320px) / 2));
  overscroll-behavior-inline: contain;
  scroll-padding-inline: clamp(1.1rem, 4.5vw, 4rem);
  scroll-snap-type: x mandatory;
  scrollbar-width: thin;
  scrollbar-color: #bdbdbd #f4f4f4;

  &:focus-visible {
    outline: 2px solid #f48120;
    outline-offset: -2px;
  }

  @media (prefers-reduced-motion: reduce) {
    scroll-behavior: auto;
  }
`;

export const ProjectCard = styled.article`
  flex: 0 0 min(76vw, 820px);
  min-width: 0;
  overflow: hidden;
  border: 1px solid #e8e8e8;
  border-radius: 24px;
  background: #ffffff;
  box-shadow: 0 18px 48px rgba(0, 0, 0, 0.09);
  scroll-snap-align: start;
  scroll-snap-stop: always;

  @media (max-width: 700px) {
    flex-basis: 88vw;
    border-radius: 20px;
  }
`;

export const ImageWrapper = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background: #f1f1f1;

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
  }
`;

export const CoverFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
  padding: clamp(1.25rem, 3vw, 2rem);

  > div {
    min-width: 0;
  }

  @media (max-width: 560px) {
    align-items: stretch;
    flex-direction: column;
    gap: 1rem;
  }
`;

export const ProjectTitle = styled.h3`
  margin: 0;
  color: #171717;
  font-size: clamp(1.25rem, 2.4vw, 1.8rem);
  font-weight: 750;
  letter-spacing: -0.035em;
  line-height: 1.2;
  text-wrap: balance;
`;

export const ProjectDescription = styled.p`
  display: -webkit-box;
  margin: 0.7rem 0 0;
  overflow: hidden;
  color: #545454;
  font-size: clamp(0.88rem, 1.2vw, 1rem);
  line-height: 1.55;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
`;

export const SampleLink = styled.a`
  display: inline-flex;
  min-height: 2.8rem;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  padding: 0.7rem 1.25rem;
  border: 1px solid #171717;
  border-radius: 999px;
  background: #171717;
  color: #ffffff;
  font-size: 0.9rem;
  font-weight: 700;
  text-decoration: none;
  transition: background 0.2s ease, transform 0.2s ease;

  &:hover {
    background: #333333;
    transform: translateY(-1px);
  }

  &:focus-visible {
    outline: 2px solid #f48120;
    outline-offset: 3px;
  }

  @media (max-width: 560px) {
    align-self: flex-start;
  }
`;
