import React from 'react';

import { Section } from 'client/components/Section';

import profilePic from '../../assets/images/profile.webp';

import styles from './about.module.css';
import { Picture } from './components/Picture';

export const About: React.FC = () => {
  return (
    <Section id='about' title='About Me'>
      <div className={styles.about}>
        <div>
          <div>
            <p>
              Passionate full-stack engineer with 13+ years of experience crafting 
              high-performance, scalable web applications. I specialize in designing 
              and building elegant solutions that seamlessly blend modern design with 
              robust architecture. My journey began in 2013, driven by curiosity about 
              web technologies, and has evolved into a deep passion for creating 
              exceptional digital experiences that deliver measurable impact.
            </p>
            <p>
              Here are a few technologies I&apos;ve been working with recently:
            </p>
          </div>
          <ul>
            {skills.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>
        </div>
        <Picture
          className={styles.pic}
          src={profilePic}
          alt='Evgenii Kalkutin profile photo'
        />
      </div>
    </Section>
  );
};

const skills: Array<string> = [
  'Node.js',
  'JavaScript (ES6+)',
  'Typescript',
  'Nest.js',
  'MongoDB',
  'React',
  'Vue',
  'Angular',
  'RxJS',
  'Jest & Playwright',
  'Webpack',
  'Docker',
];
