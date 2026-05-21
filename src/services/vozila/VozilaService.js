import { vozila } from './VozilaPodaci'

async function get() {
    return { data: [...vozila] }
}

async function getBySifra(sifra) {
    return { data: vozila.find(v => v.sifra === parseInt(sifra)) }
}

async function dodaj(vozilo) {
    vozilo.sifra = vozila.length === 0 ? 1 : vozila[vozila.length - 1].sifra + 1
    vozila.push(vozilo)
}

async function promjeni(sifra, vozilo) {
    const i = vozila.findIndex(v => v.sifra === parseInt(sifra))
    vozila[i] = { ...vozila[i], ...vozilo }
}

async function obrisi(sifra) {
    vozila.splice(vozila.findIndex(v => v.sifra === parseInt(sifra)), 1)
}

export default { get, getBySifra, dodaj, promjeni, obrisi }
