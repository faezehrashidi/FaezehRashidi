import style from "./Projects.module.css";
import domoro from "../../assets/Image/Project/DOMORO.png";
import mira from "../../assets/Image/Project/mira.jpeg";

const Projects = () => {
  return (
    <section className={style.projects} id="projects">
      <div className={style.projectstitle}>
        <span>MY PORTFOLIO</span>
        <h2>Selected Projects</h2>
        <p>
          A collection of projects that showcase my skills and passion for
          front-end development.
        </p>
      </div>

      <div className={style.projectscontainer}>
        <div className={style.projectcard}>
          <img
            src="https://britishcinematographer.co.uk/wp-content/uploads/2025/11/IMDb.jpg"
            alt="IMDb Website"
          />
          <div className={style.projectinfo}>
            <h3>IMDb Movie Website</h3>
            <p>
              A movie and TV show website built with React, featuring routing
              and an admin section.
            </p>
            <span>React · JavaScript · CSS</span>
            <div className={style.projectlinks}>
              <a href="https://faezehrashidi.github.io/IMDb/">Live Demo ↗</a>
              <a href="https://github.com/faezehrashidi/IMDb">GitHub ↗</a>
            </div>
          </div>
        </div>

        <div className={style.projectcard}>
          <img src={mira} alt="Mira Fashion Website" />
          <div className={style.projectinfo}>
            <h3>Mira Fashion</h3>
            <p>
              A modern fashion e-commerce website with reusable React
              components.
            </p>
            <span>React · React Router · CSS</span>
            <div className={style.projectlinks}>
              <a href="https://faezehrashidi.github.io/MIRA/">Live Demo ↗</a>
              <a href="https://github.com/faezehrashidi/MIRA">GitHub ↗</a>
            </div>
          </div>
        </div>

        <div className={style.projectcard}>
          <img src={domoro} alt="Domoro Website" />
          <div className={style.projectinfo}>
            <h3>Domoro</h3>
            <p>
              A modern website with a clean interface and responsive design.
            </p>
            <span>HTML · CSS · JavaScript</span>
            <div className={style.projectlinks}>
              <a href="https://faezehrashidi.github.io/DOMORA/">Live Demo ↗</a>
              <a href="https://github.com/faezehrashidi/DOMORA">GitHub ↗</a>
            </div>
          </div>
        </div>

        <div className={style.projectcard}>
          <img
            src="https://about.digikala.com/ogImage.jpg"
            alt="Digikala Website"
          />
          <div className={style.projectinfo}>
            <h3>Digikala</h3>
            <p>
              An e-commerce interface inspired by Digikala with a responsive
              layout.
            </p>
            <span>HTML · CSS · JavaScript</span>
            <div className={style.projectlinks}>
              <a href="https://faezehrashidi.github.io/digikala/">
                Live Demo ↗
              </a>
              <a href="https://github.com/faezehrashidi/digikala">GitHub ↗</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
