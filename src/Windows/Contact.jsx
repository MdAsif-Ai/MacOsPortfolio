import WindowControls from "../components/WindowControls";
import { socials } from "../constants";
import WindowWrapper from "../HOC/WindowWrapper";

function Contact() {
  return (
    <>
      <div id="window-header">
        <WindowControls target="contact" />
        <h2>Contact Me 📞 🕼 🕽 🖀 🕾</h2>
      </div>

      <div className="p-5 space-y-5">
        <img
          src="/images/adrian.jpg"
          alt="Asif"
          className="w-20 rounded-full"
        />

        <h3>Let's Connect</h3>
        <p>
          Frontend Web Developer and AIML Engineering Student with a strong
          focus on building modern, interactive, and visually polished web
          applications. Experienced in developing responsive user interfaces
          using React.js, Next.js, TypeScript, and Tailwind CSS, with a deep
          emphasis on clean UI, smooth UX, and performance optimization. Adept
          at translating designs and ideas into functional, intuitive user
          experiences, with hands-on experience building real-world projects
          such as portfolio platforms, eCommerce interfaces, and AI-powered web
          applications. Strong understanding of frontend architecture,
          component-driven development, state management, and reusable UI
          systems. As an AI/ML student, actively exploring the intersection of
          frontend development and AI—integrating intelligent features,
          automation, and data-driven interactions into web products. Known for
          a strong problem-solving mindset, consistency, resilience through
          challenges, and a willingness to learn deeply through hands-on
          implementation rather than theory alone. Passionate about continuous
          improvement, writing readable and maintainable code, and building
          products that feel fast, intuitive, and production-ready.
        </p>
        <ul>
          {socials.map(({ id, bg, link, icon, text }) => (
            <li key={id} style={{ backgroundColor: bg }}>
              <a
                href={link}
                target="_blank"
                title={text}
                rel="noopener noreferrer"
              >
                <img src={icon} alt={text} className="size-5" />
                <p>{text}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
const ContactWindow = WindowWrapper(Contact, "contact");

export default ContactWindow;
