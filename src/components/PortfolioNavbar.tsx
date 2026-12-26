import { Button, Container, Nav, Navbar } from "react-bootstrap";
import { FaGithub } from "react-icons/fa";

function PortfolioNavbar() {
    return (
        <Navbar expand="lg" sticky="top" className="portfolio-navbar">
            <Container>
                <Navbar.Brand href="#home" className="portfolio-brand">
                    LP<span className="brand-dot">.</span>
                </Navbar.Brand>

                <Navbar.Toggle aria-controls="main-menu" />

                <Navbar.Collapse id="main-menu">
                    <Nav className="mx-auto portfolio-nav">
                        <Nav.Link href="#home">Home</Nav.Link>
                        <Nav.Link href="#profilo">Profilo</Nav.Link>
                        <Nav.Link href="#competenze">Competenze</Nav.Link>
                        <Nav.Link href="#progetti">Progetti</Nav.Link>
                        <Nav.Link href="#contatti">Contatti</Nav.Link>
                    </Nav>

                    <Button
                        variant="outline-primary"
                        className="github-button ms-2"
                        href="https://github.com/Lokill0"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <FaGithub className="me-2" size="1.5em" aria-hidden="true" />
                        GitHub
                    </Button>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default PortfolioNavbar;