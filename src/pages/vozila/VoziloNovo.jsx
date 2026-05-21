import { Button, Col, Form, Row } from 'react-bootstrap'
import { RouteNames, MARKE } from '../../constants'
import { Link, useNavigate } from 'react-router-dom'
import VozilaService from '../../services/vozila/VozilaService'

export default function VoziloNovo() {
    const navigate = useNavigate()

    async function dodaj(vozilo) {
        await VozilaService.dodaj(vozilo).then(() => { navigate(RouteNames.VOZILA) })
    }

    function odradiSubmit(e) {
        e.preventDefault()
        const p = new FormData(e.target)
        dodaj({
            naziv:     p.get('naziv'),
            marka:     p.get('marka'),
            godiste:   parseInt(p.get('godiste')),
            vlasnik:   p.get('vlasnik'),
            servisiran: p.get('servisiran') === 'on',
        })
    }

    return (
        <>
            <h3>Unos novog vozila</h3>
            <Form onSubmit={odradiSubmit}>
                <Form.Group controlId="naziv" className="mb-3">
                    <Form.Label>Naziv vozila</Form.Label>
                    <Form.Control type="text" name="naziv" placeholder="npr. Ford Mustang Fastback" required />
                </Form.Group>

                <Row className="mb-3">
                    <Col md={6}>
                        <Form.Group controlId="marka">
                            <Form.Label>Marka</Form.Label>
                            <Form.Select name="marka" required>
                                <option value="">-- Odaberi marku --</option>
                                {MARKE.map((m) => (
                                    <option key={m} value={m}>{m}</option>
                                ))}
                            </Form.Select>
                        </Form.Group>
                    </Col>
                    <Col md={6}>
                        <Form.Group controlId="godiste">
                            <Form.Label>Godište</Form.Label>
                            <Form.Control type="number" name="godiste" min="1885" max="1999" placeholder="npr. 1967" required />
                        </Form.Group>
                    </Col>
                </Row>

                <Form.Group controlId="vlasnik" className="mb-3">
                    <Form.Label>Vlasnik</Form.Label>
                    <Form.Control type="text" name="vlasnik" placeholder="Ime i prezime vlasnika" required />
                </Form.Group>

                <Form.Group controlId="servisiran" className="mb-4">
                    <Form.Check label="Servisiran" name="servisiran" />
                </Form.Group>

                <Row>
                    <Col>
                        <Link to={RouteNames.VOZILA} className="btn btn-danger">Odustani</Link>
                    </Col>
                    <Col className="text-end">
                        <Button type="submit" variant="success">Dodaj vozilo</Button>
                    </Col>
                </Row>
            </Form>
        </>
    )
}
