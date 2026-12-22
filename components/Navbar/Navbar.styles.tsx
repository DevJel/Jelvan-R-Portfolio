import styled from 'styled-components';

export const Container = styled.nav`
  z-index: ${({ theme }) => theme.zIndex.navigation + 50};
  position: fixed;
  top: 0;
  right: 0;
  left: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem clamp(1rem, 4vw, 5rem);
  background-color: transparent;
  width: 100%;
  pointer-events: none;

  /* Re-enable clicks only on interactive children so the bar never blocks the page,
     while logo + menu remain easy to hit. */
  > * {
    pointer-events: auto;
  }

  @media ${({ theme }) => theme.media.phone} {
    padding: 0.65rem 1rem;
  }
`;
