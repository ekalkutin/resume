import React from 'react';

import { SOCIAL_LINKS } from 'client/constants/socials';

import styles from './styles.module.css';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <footer className={styles.footer}>
      <ul className={styles.socials}>
        {SOCIAL_LINKS.map((link, index) => {
          return (
            <li key={index}>
              <a href={link.url} title={link.title}>
                {link.icon}
              </a>
            </li>
          );
        })}
      </ul>

      <a href='https://github.com/ekalkutin/resume'>
        <div>Designed &amp; Built by Evgenii Kalkutin</div>
      </a>

      <div className={styles.copyright}>
        &copy; {currentYear} Evgenii Kalkutin. All rights reserved.
      </div>

      <div className={styles.date}>Last updated: {currentDate}</div>
    </footer>
  );
};
