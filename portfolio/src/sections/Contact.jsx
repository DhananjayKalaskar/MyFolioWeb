import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

const Contact = () => {
  return (
    <section id="contact" className="section contact">
      <h2>Contact</h2>

      <div className="contact-icons">
        {/* LinkedIn */}
        <a
          href="www.linkedin.com/in/dhananjay-kalaskar"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaLinkedin />
        </a>

        {/* GitHub */}
        <a
          href="https://github.com/DhananjayKalaskar"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaGithub />
        </a>

        {/* Gmail */}
        <a href="mailto:dhananjaykalaskar1995@gmail.com">
          <FaEnvelope />
        </a>
      </div>
    </section>
  );
};

export default Contact;