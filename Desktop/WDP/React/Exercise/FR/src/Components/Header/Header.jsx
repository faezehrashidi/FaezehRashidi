import style from "./Header.module.css";
import logo from "../../assets/Image/logo/logo.png";
import { useState } from "react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header className={style.head}>
      <div className={style.logo}>
        <a href="#home" onClick={closeMenu}>
          <img src={logo} alt="Faezeh Rashidi" />
        </a>
      </div>

      <nav className={`${style.nav} ${isOpen ? style.active : ""}`}>
        <a href="#home" onClick={closeMenu}>
          Home
        </a>

        <a href="#skills" onClick={closeMenu}>
          Skills
        </a>

        <a href="#projects" onClick={closeMenu}>
          Projects
        </a>

        <a href="#contact" onClick={closeMenu}>
          Contact
        </a>
      </nav>

      <div className={style.contact}>
        <a href="#contact" onClick={closeMenu}>
          Let's Talk
        </a>
      </div>

      <button
        type="button"
        className={style.menuBtn}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={isOpen}
      >
        {isOpen ? "✕" : "☰"}
      </button>
    </header>
  );
};

export default Header;
