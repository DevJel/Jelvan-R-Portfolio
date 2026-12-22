import { createGlobalStyle } from 'styled-components';
/*
 * Styled components global style configuration
 * used to globally inject configurable variables in styling
 * Main part of our styling is atomic and governed by themes configured in "system-design-variables.ts"
 * */
export const GlobalStyles = createGlobalStyle`
  html {
    scroll-behavior: smooth;
  }

  body {
    color: ${({ theme }) => theme.primary.text};
    background: ${({ theme }) => theme.primary.background};
    overflow-x: hidden;
    overflow-y: auto;
  }

  html,
  body {
    min-height: 100%;
  }

  .icon {
    color: ${({ theme }) => theme.primary.text};
  }

  a {
    text-decoration: none;
  }

  a:hover,
  a:focus,
  a:focus-visible {
    text-decoration: none;
  }

  h1, h2, h3, h4, h5, h6 {
    text-decoration: none;
    border-bottom: none;
  }

  ::-webkit-scrollbar {
    width: 6px;
    height: 6px;
  }

  ::-webkit-scrollbar-track {
    background: #ffffff;
  }

  ::-webkit-scrollbar-thumb {
    background: rgba(17, 17, 17, 0.35);
    border-radius: 3px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: #111111;
  }
`;
