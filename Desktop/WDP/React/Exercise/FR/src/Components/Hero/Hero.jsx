import style from "./Hero.module.css";
import hero from "../../assets/Image/Hero/Hero.png";

const Hero = () => {
  return (
    <section className={style.hero} id="home">
      <div className={style.herotext}>
        <p>Hello, I'm</p>

        <h1>Faezeh Rashidi</h1>

        <h2>Junior Front-End Developer</h2>

        <p>
          I'm a passionate Front-End Developer specializing in building modern,
          responsive, and user-friendly web experiences. I work with HTML, CSS,
          JavaScript, and React to transform ideas into clean, functional, and
          visually engaging interfaces.
        </p>

        <p>
          I enjoy solving problems, learning new technologies, and continuously
          improving my development skills. My goal is to create meaningful
          digital experiences while writing clean, maintainable, and efficient
          code.
        </p>

        <div className={style.herobtns}>
          <a href="#contact">Let's Connect</a>
        </div>
      </div>

      <div className={style.heroimg}>
        <img src={hero} alt="Creative web development illustration" />
      </div>
    </section>
  );
};

export default Hero;
