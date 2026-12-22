import React, { useState } from 'react';
import * as Styled from './NavigationMenu.styles';
import Link from 'next/link';
import { useContactConfig } from '../Contact/Contact.config';
import SocialMediaContact from '../SocialMediaContact/SocialMediaContact';
import { navMenuLinks } from './NavigationMenu.config';

interface Props { footer?: React.ReactNode; }

const NavigationMenu = ({ footer }: Props): JSX.Element => {
  const { myContacts } = useContactConfig();
  const [isActive, setIsActive] = useState(false);
  const closeNavMenu = () => setIsActive(false);
  const toggleNavMenu = () => setIsActive((prev) => !prev);
  const reRenderKey = `router-list-${isActive}`;
  const reRenderKeyTwo = `social-media-${isActive}`;

  return (
    <Styled.Container>
      <Styled.ToggleButton
        type="button"
        className={`icon-one ${isActive ? 'active-one' : ''}`}
        onClick={toggleNavMenu}
        aria-label={isActive ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={isActive}
        aria-controls="navigation-menu-panel"
      >
        <span className="hamburger hamburger-one" aria-hidden="true" />
      </Styled.ToggleButton>

      <Styled.Menu id="navigation-menu-panel" isOpen={isActive} aria-hidden={!isActive}>
        <Styled.RouterLinksList className="router-list" key={reRenderKey}>
          {navMenuLinks.map((link) => (
            <li key={link.id}>
              {link.external ? (
                <Styled.NavLink href={link.href} onClick={closeNavMenu}>{link.linkText}</Styled.NavLink>
              ) : (
                <Link href={link.href} passHref legacyBehavior>
                  <Styled.NavLink onClick={closeNavMenu}>{link.linkText}</Styled.NavLink>
                </Link>
              )}
            </li>
          ))}
        </Styled.RouterLinksList>

        <Styled.SocialMediaWrapper className="social-media" key={reRenderKeyTwo}>
          <h4>Connect</h4>
          <Styled.SocialMediaContactsList>
            {myContacts.map((contact) => (
              <li key={contact.id}>
                <SocialMediaContact icon={contact.icon} href={contact.href} label={contact.text} />
              </li>
            ))}
          </Styled.SocialMediaContactsList>
        </Styled.SocialMediaWrapper>
        {footer ? <Styled.MenuFooter onClick={(event) => event.stopPropagation()}>{footer}</Styled.MenuFooter> : null}
      </Styled.Menu>
    </Styled.Container>
  );
};

export default NavigationMenu;
