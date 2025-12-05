import { useState } from "react"
import NavBar from "./Navbar"

function CrearModoPago() {

    const [pagosNombre, setPagosNombre] = useState('');
    const [pagosOtros, setPagosOtros] = useState('');

    async function crear(e) {
        e.preventDefault();
        await fetch(
            `http://localhost:4000/api/pagos`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    nombre: pagosNombre,
                    otros_detalles: pagosOtros,
                }),
            }
        ).then((res) => res.json())
    }

    return (
        <div>
            <NavBar />
            <h2>Crear Modo de Pago</h2>
            <form onSubmit={crear}>
                <div>
                    <label>Nombre</label>
                    <br />
                    <input value={pagosNombre} onChange={(e) => setPagosNombre(e.target.value)} required />
                </div>
                <div>
                    <label>Otros detalles</label>
                    <br />
                    <textarea value={pagosOtros} onChange={(e) => setPagosOtros(e.target.value)} />
                </div>
                <div style={{ marginTop: 8 }}>
                    <button type="submit">Crear</button>{' '}
                </div>
            </form>
        </div>
    )
}

export default CrearModoPago