import React from 'react';
import { Helmet } from 'react-helmet';
import { skills } from '../DataBase/SkillsData';

const categoryNames = {
  frontend: 'Frontend',
  backend: 'Backend',
  hostingPlatforms: 'Hosting platforms',
  programmingLanguages: 'Languages',
  databases: 'Databases',
  versionControl: 'Version control',
};

const Skill = () => (
  <main className="page-shell">
    <Helmet>
      <title>Subrata | Skills</title>
    </Helmet>
    <header className="page-header">
      <p className="page-eyebrow">Tools of the trade</p>
      <h1 className="skill_div">Tech skills</h1>
      <p className="page-description">A growing toolkit for designing, building, and shipping modern digital products.</p>
    </header>
    <section className="skill" aria-label="Technology skills">
      <div className="skills-grid">
        {Object.entries(skills).map(([category, items]) => (
          <section className="skill-card" key={category}>
            <h2>{categoryNames[category] || category}</h2>
            <div className="skill-list">
              {items.map((item) => (
                <a
                  className="skill-item"
                  href={item.link}
                  key={item.skillName}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img className="image-style" src={item.imgSrc} alt="" />
                  <span>{item.skillName}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  </main>
);

export default Skill;
