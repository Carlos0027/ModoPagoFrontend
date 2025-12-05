import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import NavBar from "./Navbar"

const BASE_URL = 'http://localhost:4000/api/pagos';

function ModoPago() {

    const [pagos, setPagos] = useState([]);

    const navigate = useNavigate();

    useEffect(() => {
        getModoPago();
    }, []);

    async function getModoPago() {
        await fetch(BASE_URL, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        }).then((response) => response.json()).then((data) => {
            console.log(data);
            setPagos(data);
        });
    }

    async function actualizar(id) {
        navigate(`/actualizar/${id}`);
    }

    async function eliminar(id) {
        await fetch(
            `http://localhost:4000/api/pagos/${id}`,
            {
                method: "DELETE",
            }
        ).then(() => {
            setPagos((prevState) => [
                ...prevState.filter((p) => p.num_pago !== id),
            ]);
        });
    }

    return (
        <div>
            <NavBar />
            <h2>Modo de Pago</h2>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Otros detalles</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {pagos.map((p) => (
                        <tr key={p.num_pago}>
                            <td>{p.num_pago}</td>
                            <td>{p.nombre}</td>
                            <td>{p.otros_detalles}</td>
                            <td>
                                <button onClick={() => actualizar(p.num_pago)}>Editar</button>{' '}
                                <button onClick={() => eliminar(p.num_pago)}>Eliminar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default ModoPago