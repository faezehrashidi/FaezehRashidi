import style from "./Contact.module.css";

const Contact = () => {
  return (
    <section className={style.contact} id="contact">
      <div className={style.contacttitle}>
        <span>GET IN TOUCH</span>
        <h2>Let's Work Together</h2>
        <p>
          Have a project in mind or an opportunity to share? I'd love to hear
          from you.
        </p>
      </div>

      <div className={style.contactinfo}>
        <a href="mailto:faezehrashidi2001@gmail.com">
          faezehrashidi2001@gmail.com
        </a>

        <div className={style.contactlinks}>
          <a
            href="https://github.com/faezehrashidi"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/in/faezeh-rashidi-b3005244b?utm_source=share_via&utm_content=profile&utm_medium=member_android"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn ↗
          </a>
        </div>
        <a
          className={style.contactbtn}
          href="mailto:faezehrashidi2001@gmail.com"
        >
          SAY HELLO ↗
        </a>
      </div>
    </section>
  );
};

export default Contact;
