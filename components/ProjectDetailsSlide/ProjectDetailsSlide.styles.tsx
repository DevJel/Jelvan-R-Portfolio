import styled from 'styled-components';
import {
  floatKeyframes,
  slidInCenter,
} from '../../design-system/reusableCss';

interface Props {
  slideHeight: string;
  slideBgColor: string;
}

export const Container = styled.section<Props>`
  display: flex;
  height: ${({ slideHeight }) => slideHeight || '100%'};
  background-color: ${({ slideBgColor }) => slideBgColor};
  position: relative;
  scroll-snap-align: center;
  overflow: hidden;

  @media ${({ theme }) => theme.media.tablet} {
    flex-direction: column-reverse;
  }
`;

export const LeftColumn = styled.div`
  width: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: ${slidInCenter} 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
  animation-delay: 500ms;
  @media ${({ theme }) => theme.media.tablet} {
    width: 100%;
    height: 50%;
    align-items: flex-start;
  }
`;

export const LevitatingWrapper = styled.div`
  animation: ${floatKeyframes} 6s ease-in-out infinite;
`;

export const Figure = styled.figure`
  position: relative;
  width: min(70vw, 320px);
  margin: 0;

  img {
    display: block;
    width: 100%;
    height: auto;
    max-height: min(60vh, 640px);
    object-fit: contain;
  }

  @media ${({ theme }) => theme.media.phone} {
    width: min(62vw, 260px);
  }
`;

export const RightColumn = styled.div`
  width: 50%;
  @media ${({ theme }) => theme.media.tablet} {
    width: 100%;
    height: 50%;
  }
`;
