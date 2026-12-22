import styled from 'styled-components';
import {
  floatKeyframes,
  rollInLeft,
  rollInRight,
  slideTop,
} from '../../../../design-system/reusableCss';

export const ThirdSlide = styled.div`
  position: relative;
  overflow: hidden;
  min-height: 100vh;
  padding: clamp(2.5rem, 5vw, 5rem) clamp(1rem, 4vw, 3rem);

  .skills-wrapper {
    /* keep headings and text above the decorative circles */
    position: relative;
    z-index: 5;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  .cover {
    position: relative;
    z-index: 5;
    width: min(38rem, 100%);
    margin: 0 auto 1rem;
    animation: ${floatKeyframes} 6s ease-in-out infinite;

    img {
      display: block;
      width: 100%;
      height: auto;
    }
  }

  .glass-wrapper {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: stretch;
    gap: clamp(1rem, 2.5vw, 2rem);
    width: 100%;
    max-width: 76rem;
    margin: 1.25rem auto 0;
  }

  .glass-content {
    z-index: 5;
    display: flex;
    flex-direction: column;
    min-width: 0;
    padding: 2rem;
    border-radius: ${({ theme }) => theme.borderRadius};
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.08);
    background-color: rgba(255, 255, 255, 0.85);
    border: 1px solid rgba(244, 129, 32, 0.22);
    backdrop-filter: blur(10px);
    animation: ${slideTop} 1s cubic-bezier(0.25, 0.46, 0.45, 0.94) both;

    .icon-skills {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      margin: 1rem 0;
    }

    .tech-skills {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
  }

  :after {
    content: '';
    position: absolute;
    bottom: -10px;
    right: 55%;
    width: 700px;
    height: 700px;
    background: #f5f5f5;
    background: linear-gradient(40deg, #ffffff 33%, #ffe0bb 69%);
    border-radius: 50%;
    animation: ${rollInLeft} 2s cubic-bezier(0.23, 1, 0.32, 1) both;
  }

  :before {
    content: '';
    position: absolute;
    top: 10px;
    left: 55%;
    width: 700px;
    height: 700px;
    background: #171717;
    background: linear-gradient(40deg, #171717 22%, #aaaaaa 70%, #f5f5f5 89%);
    border-radius: 50%;
    animation: ${rollInRight} 2s cubic-bezier(0.23, 1, 0.32, 1) both;
  }

  @media (max-width: 900px) {\n    min-height: auto;\n    .glass-wrapper { grid-template-columns: 1fr; max-width: 42rem; }\n    .skills-wrapper { width: 100%; }\n  }\n\n  @media (max-width: 520px) {\n    padding: 2.5rem .85rem;\n    .glass-content { padding: 1rem; }\n    .glass-content .icon-skills { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .35rem; }\n  }\n\n  @media (prefers-reduced-motion: reduce) {\n    .cover, .glass-content, &:before, &:after { animation: none; }\n  }\n\n  @media ${({ theme }) => theme.media.tablet} {
    .cover {
      width: 100%;
      margin: 1.5rem auto 0.5rem;
    }

    .skills-wrapper {
      padding: 0 1.25rem;

      h1 {
        font-size: 2.5rem;
      }

      > p {
        text-align: center;
      }
    }

    .glass-wrapper {
      gap: 1rem;
      flex-direction: column;
      margin-top: 1rem;
      width: 100%;
    }

    .glass-content {
      width: 95%;
      margin: 0 auto;
      padding: 1rem;

      h1 {
        font-size: 1.5rem;
        margin: 0;
      }

      p {
        margin: 0;
      }

      .icon-skills {
        margin: 0;
      }

      .tech-skills {
        display: flex;
        flex-direction: column;
        gap: 1rem;
      }
    }
  }
`;
