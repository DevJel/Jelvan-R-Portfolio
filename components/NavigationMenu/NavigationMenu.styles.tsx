import styled, { css } from 'styled-components';
import { slideTop } from '../../design-system/reusableCss';

export const Container = styled.div`
  position: relative;
  z-index: ${({ theme }) => theme.zIndex.navigation + 30};
  display: flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  min-width: 56px;
  min-height: 56px;
  overflow: visible;
  pointer-events: auto;
  isolation: isolate;

  .hamburger {
    position: relative;
    display: block;
    width: 28px;
    height: 3px;
    border-radius: 3px;
    background: ${({ theme }) => theme.portfolio.text.dark};
    transition: background 0.2s ease, transform 0.2s ease;
    pointer-events: none;
  }

  .hamburger:before,
  .hamburger:after {
    position: absolute;
    right: 0;
    content: '';
    width: 28px;
    height: 3px;
    border-radius: 3px;
    background: ${({ theme }) => theme.portfolio.primaryColor.light};
    transition: top 0.2s ease, transform 0.2s ease;
    pointer-events: none;
  }

  .hamburger:before { top: -8px; }
  .hamburger:after { top: 8px; }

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
  margin: 0;
  padding: 0;
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  outline-offset: 3px;
  cursor: pointer;
  position: relative;
  z-index: ${({ theme }) => theme.zIndex.navigation + 40};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  min-width: 56px;
  min-height: 56px;
  flex: 0 0 56px;
  border-radius: 14px;
  border: 1px solid rgba(0, 0, 0, 0.08);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.08);
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  user-select: none;
  pointer-events: auto !important;

  &:hover {
    background: rgba(255, 255, 255, 0.92);
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.portfolio.primaryColor.light};
    outline-offset: 2px;
  }

  &:active {
    transform: scale(0.97);
  }
`;

interface Props { isOpen: boolean; }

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
  z-index: ${({ theme }) => theme.zIndex.navigation + 35};
  position: absolute;
  top: calc(100% + 0.5rem);
  right: 0;
  ${({ isOpen }) => (isOpen ? isOpenStyle : isClosedStyle)}
  display: flex;
  flex-direction: column;
  width: min(350px, calc(100vw - 2rem));
  min-width: 0;
  max-height: calc(100dvh - 5rem);
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 1.5rem 1.5rem 1.5rem;
  background: #ffffff;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.14);
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 16px;
  transform-origin: 100% 0%;
  animation: ${({ isOpen }) => isOpen ? 'scale-in-tr 0.25s cubic-bezier(0.25, 0.46, 0.45, 0.94) both' : 'none'};

  @keyframes scale-in-tr {
    0% { transform: scale(0.96); opacity: 0; }
    100% { transform: scale(1); opacity: 1; }
  }

  .router-list,
  .social-media {
    animation: ${slideTop} 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
    animation-delay: 0.08s;
  }

  @media ${({ theme }) => theme.media.phone} {
    width: min(320px, calc(100vw - 1.25rem));
    right: -0.25rem;
  }
`;

export const NavLink = styled.a`
  display: inline-flex;
  position: relative;
  z-index: 1;
  min-height: 44px;
  align-items: center;
  font-size: 1.15rem;
  color: ${({ theme }) => theme.portfolio.text.dark};
  cursor: pointer;
  pointer-events: auto;

  &:hover {
    transition: color 0.2s ease;
    color: ${({ theme }) => theme.portfolio.primaryColor.light};
  }
`;

export const RouterLinksList = styled.ul`
  list-style: none;
  padding: 0;
  margin-left: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.35rem;
  margin-top: 0.25rem;

  > li {
    list-style: none;
  }

  > li::marker {
    content: '';
  }
`;

export const SocialMediaWrapper = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-top: 1.25rem;

  h4 {
    writing-mode: vertical-rl;
    font-size: 1.75rem;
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
  margin-top: 1.25rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(0, 0, 0, 0.08);
  pointer-events: auto;
`;
