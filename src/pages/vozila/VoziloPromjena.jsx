import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import VozilaService from '../../services/vozila/VozilaService'
import { Button, Col, Form, Row } from 'react-bootstrap'
import { RouteNames, MARKE } from '../../constants'

export default function VoziloPromjena() {
    const navigate = useNavigate()
    const params = useParams()
    const [vozilo, setVozilo] = useState({})
    const [servisiran, setServisiran] = useState(false)

    useEffect(() => { ucitajVozilo() }, [])

    async function ucitajVozilo() {
        await VozilaService.getBySifra(params.sifra).then((odgovor) => {
            setVozilo(odgovor.data)
            setServisiran(odgovor.data.servisiran)
        })
    }

    async function promjeni(v) {
        await VozilaService.promjeni(params.sifra, v).then(() => { navigate(RouteNames.VOZILA) })
    }

    function odradiSubmit(e) {
        e.preventDefault()
        const p = new FormData(e.target)
        promjeni({
            naziv:      p.get('naziv'),
            marka:      p.get('marka'),
            godiste:    parseInt(p.get('godiste')),
            vlasnik:    p.get('vlasnik'),
            servisiran: servisiran,
        })
    }

    return (
        <>
            <h3>Promjena vozila</h3>
            <Form onSubmit={odradiSubmit}>
                <Form.Group controlId="naziv" className="mb-3">
                    <Form.Label>Naziv vozila</Form.Label>
                    <Form.Control type="text" name="naziv" required defaultValue={vozilo.naziv} />
                </Form.Group>

                <Row className="mb-3">
                    <Col md={6}>
                        <Form.Group controlId="marka">
                            <Form.Label>Marka</Form.Label>
                            <Form.Select
                                name="marka"
                                required
                                value={vozilo.marka || ''}
                                onChange={(e) => setVozilo({ ...vozilo, marka: e.target.value })}
                            >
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
                            <Form.Control
                                type="number"
                                name="godiste"
                                min="1885"
                                max="1999"
                                required
                                defaultValue={vozilo.godiste}
                            />
                        </Form.Group>
                    </Col>
                </Row>

                <Form.Group controlId="vlasnik" className="mb-3">
                    <Form.Label>Vlasnik</Form.Label>
                    <Form.Control type="text" name="vlasnik" required defaultValue={vozilo.vlasnik} />
                </Form.Group>

                <Form.Group controlId="servisiran" className="mb-4">
                    <Form.Check
                        label="Servisiran"
                        name="servisiran"
                        checked={servisiran}
                        onChange={(e) => setServisiran(e.target.checked)}
                    />
                </Form.Group>

                <Row>
                    <Col>
                        <Link to={RouteNames.VOZILA} className="btn btn-danger">Odustani</Link>
                    </Col>
                    <Col className="text-end">
                        <Button type="submit" variant="success">Promjeni vozilo</Button>
                    </Col>
                </Row>
            </Form>
        </>
    )
}
