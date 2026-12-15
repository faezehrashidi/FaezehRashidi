import style from "./Footer.module.css";

const Footer = () => {
  return (
    <footer className={style.footer}>
      <div className={style.footercontent}>
        <h2>Faezeh Rashidi</h2>
        <p>Front-End Developer</p>
      </div>

      <div className={style.footerlinks}>
        <a href="#home">Home</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>

      <div className={style.footersocial}>
        <a href="https://github.com/yourusername">GitHub</a>
        <a href="https://linkedin.com/in/yourusername">LinkedIn</a>
      </div>

      <p className={style.copyright}>
        © 2026 Faezeh Rashidi. All Rights Reserved.
      </p>
    </footer>
  );
};

export default Footer;
