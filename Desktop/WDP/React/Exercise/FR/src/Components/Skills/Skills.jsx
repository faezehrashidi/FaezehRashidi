import style from "./Skills.module.css";

const Skills = () => {
  return (
    <section className={style.skills} id="skills">
      <div className={style.skillstitle}>
        <p>MY EXPERTISE</p>
        <h2>Skills & Technologies</h2>
        <span>
          Technologies and tools I use to build modern web experiences.
        </span>
      </div>

      <div className={style.skillscontainer}>
        <div className={style.skillcard}>
          <h3>HTML5</h3>
          <p>Semantic & Structured Markup</p>
        </div>

        <div className={style.skillcard}>
          <h3>CSS3</h3>
          <p>Responsive & Modern Styling</p>
        </div>

        <div className={style.skillcard}>
          <h3>JavaScript</h3>
          <p>Dynamic Web Development</p>
        </div>

        <div className={style.skillcard}>
          <h3>React.js</h3>
          <p>Component-Based Development</p>
        </div>

        <div className={style.skillcard}>
          <h3>React Router</h3>
          <p>Client-Side Routing</p>
        </div>

        <div className={style.skillcard}>
          <h3>Bootstrap</h3>
          <p>Responsive UI Design</p>
        </div>

        <div className={style.skillcard}>
          <h3>Git & GitHub</h3>
          <p>Version Control</p>
        </div>

        <div className={style.skillcard}>
          <h3>REST API</h3>
          <p>API Integration</p>
        </div>
      </div>
    </section>
  );
};

export default Skills;
