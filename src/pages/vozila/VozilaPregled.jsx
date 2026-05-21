import { useEffect, useState } from 'react'
import VozilaService from '../../services/vozila/VozilaService'
import { Button, Table } from 'react-bootstrap'
import { FaWrench } from 'react-icons/fa'
import { Link, useNavigate } from 'react-router-dom'
import { RouteNames } from '../../constants'

export default function VozilaPregled() {

    const navigate = useNavigate()
    const [vozila, setVozila] = useState([])

    useEffect(() => { ucitajVozila() }, [])

    async function ucitajVozila() {
        await VozilaService.get().then((odgovor) => { setVozila(odgovor.data) })
    }

    async function obrisi(sifra) {
        if (!confirm('Sigurno obrisati vozilo?')) return
        await VozilaService.obrisi(sifra)
        ucitajVozila()
    }

    return (
        <>
            <Link to={RouteNames.VOZILA_NOVO} className="btn btn-success w-100 my-3">
                Dodaj novo vozilo
            </Link>

            <Table striped bordered hover>
                <thead>
                    <tr>
                        <th>Naziv</th>
                        <th>Marka</th>
                        <th>Godiste</th>
                        <th>Vlasnik</th>
                        <th>Servisiran</th>
                        <th>Akcija</th>
                    </tr>
                </thead>
                <tbody>
                    {vozila && vozila.map((vozilo) => (
                        <tr key={vozilo.sifra}>
                            <td>{vozilo.naziv}</td>
                            <td>{vozilo.marka}</td>
                            <td>{vozilo.godiste}</td>
                            <td>{vozilo.vlasnik}</td>
                            <td style={{ textAlign: 'center' }}>
                                <FaWrench
                                    size={20}
                                    color={vozilo.servisiran ? 'green' : 'red'}
                                />
                            </td>
                            <td>
                                <Button onClick={() => { navigate(`/vozila/${vozilo.sifra}`) }}>
                                    Promjeni
                                </Button>
                                &nbsp;&nbsp;
                                <Button variant="danger" onClick={() => { obrisi(vozilo.sifra) }}>
                                    Obrisi
                                </Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </>
    )
}
