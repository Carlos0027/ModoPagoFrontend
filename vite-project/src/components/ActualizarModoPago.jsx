
import { useEffect, useState } from 'react'
import { useParams } from "react-router-dom";
import NavBar from "./Navbar"

function ActualizarModoPago() {

    const [pagosNombre, setPagosNombre] = useState('');
    const [pagosOtros, setPagosOtros] = useState('');

    const { id } = useParams();

    async function actualizar(e) {
        e.preventDefault();
        await fetch(
            `http://localhost:4000/api/pagos/${id}`,
            {
                method: "PUT",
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

    useEffect(() => {
        console.log(id);
        llamarDatos();
    }, []);

    async function llamarDatos() {
        const res = await fetch(
            `http://localhost:4000/api/pagos/${id}`,
            {
                method: "GET",
                headers: {
                    "content-type": "application/json",
                },
            }
        );

        const data = await res.json();
        console.log(data);
        setPagosNombre(data.nombre);
        setPagosOtros(data.otros_detalles);
    }

    return (
        <div>
            <NavBar />
            <h2>Actualizar Modo de Pago</h2>
            <form onSubmit={actualizar}>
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
                    <button type="submit">Actualizar</button>{' '}
                </div>
            </form>
        </div>
    )
}

export default ActualizarModoPago