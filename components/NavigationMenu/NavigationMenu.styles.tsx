import styled, { css } from 'styled-components';
import { slideTop } from '../../design-system/reusableCss';

export const Container = styled.div`
  /* Keep the complete menu control inside a predictable, tappable area. */
  width: 64px;
  height: 64px;
  min-width: 64px;
  min-height: 64px;
  background: transparent;
  border: 0;
  outline: 0;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  isolation: isolate;
  z-index: ${({ theme }) => theme.zIndex.navigation + 20};
  overflow: visible;
  pointer-events: auto;

  .hamburger {
    position: relative;
    display: block;
    width: 32px;
    height: 3px;
    border-radius: 3px;
    background: ${({ theme }) => theme.portfolio.text.dark};
    transition: background 0.2s ease, transform 0.2s ease;
    box-shadow: 0 2px 5px rgba(244, 129, 32, 0.15);
  }

  .hamburger:before,
  .hamburger:after {
    position: absolute;
    right: 0;
    content: '';
    width: 32px;
    height: 3px;
    border-radius: 3px;
    background: ${({ theme }) => theme.portfolio.primaryColor.light};
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
    transition: top 0.2s ease, transform 0.2s ease;
  }

  .hamburger:before { top: -9px; }
  .hamburger:after { top: 9px; }

  .icon-one.active-one .hamburger-one {
    background: transparent;
    box-shadow: none;
  }

  .icon-one.active-one .hamburger-one:before {
    top: 0;
    transform: rotate(45deg);
  }

  .icon-one.active-one .hamburger-one:after {
    top: 0;
    transform: rotate(135deg);
  }
`;

export const ToggleButton = styled.button`
  appearance: none;
  -webkit-appearance: none;
  box-sizing: border-box;
  border: 0;
  padding: 0;
  margin: 0;
  background: transparent;
  outline-offset: 3px;
  cursor: pointer;
  position: relative;
  z-index: ${({ theme }) => theme.zIndex.navigation + 24};
  display: flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  min-width: 64px;
  min-height: 64px;
  flex: 0 0 64px;
  border-radius: 12px;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  user-select: none;
  pointer-events: auto;

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.portfolio.primaryColor.light};
    outline-offset: 2px;
  }

  &:active {
    background: rgba(128, 128, 128, 0.08);
  }
`;

interface Props { isOpen: boolean; }

const slideOutAnimation = css`
  animation: out 0.3s ease-in both;
  @keyframes out {
    0% { transform: scale(1); transform-origin: 100% 0%; opacity: 1; }
    100% { transform: scale(0); transform-origin: 100% 0%; opacity: 0; }
  }
`;

const isOpenStyle = css`
  visibility: visible;
  opacity: 1;
  pointer-events: auto;
`;

const isClosedStyle = css`
  visibility: hidden;
  opacity: 0;
  pointer-events: none;
  transition: visibility 0.35s, opacity 0.35s ease;
`;

export const Menu = styled.nav<Props>`
  z-index: ${({ theme }) => theme.zIndex.navigation + 1};
  position: absolute;
  top: -1rem;
  right: -1rem;
  ${({ isOpen }) => (isOpen ? isOpenStyle : isClosedStyle)}
  display: flex;
  flex-direction: column;
  width: min(350px, calc(100vw - 2rem));
  min-width: 0;
  max-height: calc(100dvh - 2rem);
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 4.5rem 2rem 2rem;
  background-image: ${({ theme }) => theme.gradients.lightGrayGradient};
  box-shadow: 0 10px 30px rgba(244, 129, 32, 0.15);
  border: 1px solid rgba(244, 129, 32, 0.2);
  border-radius: 0.75rem;
  transform-origin: 100% 0%;
  animation: ${({ isOpen }) => isOpen ? 'scale-in-tr 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94) both' : 'none'};

  @keyframes scale-in-tr {
    0% { transform: scale(0.96); opacity: 0; }
    100% { transform: scale(1); opacity: 1; }
  }

  .router-list,
  .social-media {
    animation: ${slideTop} 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
    animation-delay: 0.15s;
  }

  @media ${({ theme }) => theme.media.phone} {
    width: min(350px, calc(100vw - 1.5rem));
    right: -0.5rem;
    padding: 4.5rem 1.5rem 1.5rem;
  }
`;

export const NavLink = styled.a`
  display: inline-flex;
  position: relative;
  z-index: 1;
  font-size: 1.25rem;
  color: ${({ theme }) => theme.portfolio.text.dark};
  cursor: pointer;
  pointer-events: auto;

  &:hover {
    transition: color 0.3s ease;
    color: ${({ theme }) => theme.portfolio.primaryColor.light};
  }
`;

export const RouterLinksList = styled.ul`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.25rem;
  margin-top: 1rem;
`;

export const SocialMediaWrapper = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-top: 1rem;

  h4 {
    writing-mode: vertical-rl;
    font-size: 2.5rem;
    color: ${({ theme }) => theme.portfolio.primaryColor.light};
  }
`;

export const SocialMediaContactsList = styled.ul`
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 0.5rem;
`;

export const MenuFooter = styled.div`
  display: flex;
  position: relative;
  z-index: 2;
  width: 100%;
  align-items: flex-end;
  justify-content: flex-end;
  margin-top: 2rem;
  padding-top: 1.25rem;
  border-top: 1px solid rgba(244, 129, 32, 0.2);
  pointer-events: auto;
`;
