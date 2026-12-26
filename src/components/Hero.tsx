import { Button, Col, Container, Row } from "react-bootstrap";
import CommitSnake from "./CommitSnake";

function Hero() {
    return (
        <section id="home" className="hero-section">
            <Container>
                <Row className="align-items-center g-5">
                    <Col lg={6}>
                        <p className="hero-badge">Disponibile da primavera 2027</p>

                        <h1 className="hero-title">Louis Pagliaro</h1>

                        <p className="hero-role">
                            Full Stack AI Developer in formazione
                        </p>

                        <p className="hero-description">
                            Costruisco interfacce web con React e TypeScript, collegandole
                            ad API REST e dati reali. Attualmente studio con Epicode e
                            cerco uno stage o una posizione junior.
                        </p>

                        <div className="hero-actions">
                            <Button href="#progetti" className="hero-primary-button">
                                Vedi i progetti
                            </Button>

                            <Button
                                variant="outline-primary"
                                href="#contatti"
                                className="hero-secondary-button"
                            >
                                Contattami
                            </Button>
                        </div>
                    </Col>

                    <Col lg={6}>
                        <CommitSnake />
                    </Col>
                </Row>
            </Container>
        </section>
    );
}

export default Hero;