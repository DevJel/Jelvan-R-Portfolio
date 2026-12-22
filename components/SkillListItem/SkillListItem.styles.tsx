import styled from 'styled-components';

export const LI = styled.li`
  display: grid;
  grid-template-columns: minmax(7rem, .72fr) minmax(0, 1.5fr);
  align-items: start;
  gap: .75rem;
  width: 100%;
  min-width: 0;
  padding-bottom: .7rem;
  border-bottom: 1px solid rgba(23,23,23,.08);
  p { min-width: 0; overflow-wrap: anywhere; }
  @media ${({ theme }) => theme.media.phone} {
    grid-template-columns: 1fr;
    gap: .25rem;
    p { font-size: .82rem; width: 100%; }

    h4 {
      font-size: 0.75rem;
    }
  }
`;

export const SkillSection = styled.h4`
  color: ${({ theme }) => theme.portfolio.primaryColor.light};
`;
