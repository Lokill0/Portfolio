import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

function Contacts() {
    const currentYear = new Date().getFullYear();

    return (
        <>
            <section id="contatti" className="contacts-section">
                <div className="container contacts-layout">
                    <div className="contacts-copy">
                        <p className="contacts-eyebrow">Contatti</p>
                        <h2>Lavoriamo insieme</h2>
                        <p>
                            Sono disponibile per stage, tirocinio o posizione junior da
                            primavera 2027.
                        </p>
                    </div>

                    <div className="contacts-actions" aria-label="Contatti di Louis Pagliaro">
                        <a
                            className="contact-link contact-link-gmail"
                            href="https://mail.google.com/mail/?view=cm&fs=1&to=louispglr@gmail.com"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Invia una email a Louis Pagliaro con Gmail"
                            title="Email"
                        >
                            <SiGmail aria-hidden="true" />
                        </a>

                        <a
                            className="contact-link contact-link-linkedin"
                            href="https://www.linkedin.com/in/louis-pagliaro-63826a253"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Apri il profilo LinkedIn di Louis Pagliaro"
                            title="LinkedIn"
                        >
                            <FaLinkedinIn aria-hidden="true" />
                        </a>

                        <a
                            className="contact-link contact-link-github"
                            href="https://github.com/Lokill0"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Apri il profilo GitHub di Louis Pagliaro"
                            title="GitHub"
                        >
                            <FaGithub aria-hidden="true" />
                        </a>
                    </div>
                </div>
            </section>

            <footer className="site-footer">
                <div className="container site-footer-inner">
                    <span>Louis Pagliaro</span>
                    <span>Full Stack AI Developer in formazione</span>
                    <span>© {currentYear}</span>
                </div>
            </footer>
        </>
    );
}

export default Contacts;