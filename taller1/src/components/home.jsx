import React, { useEffect, useState } from 'react';
import { getMediciones } from '../services/MedicionesServices';
import { Card } from 'primereact/card';

function Home() {
    const [mediciones, setMediciones] = useState([]);

    useEffect(() => {
        const all = getMediciones();
        setMediciones(all.slice(-3)); 
    }, []);

    return (
        <div className="container mt-5">
            <h1 style={{ textAlign: 'center', width: '100%' }}>Bienvenido a  Sanquinta </h1> <h2 style={{ textAlign: 'center', width: '100%' }}>Gestion de Lecturas Electricas</h2>
           
            <div className="mt-3 d-flex" style={{ gap: '4rem' , width: '100%' , textAlign: 'center', margin: '0 auto', justifyContent: 'center' }}>
                {mediciones.length > 0 ? (
                    mediciones.map((m, i) => (
                        <Card key={i} title={`Medidor ${m.medidor}`} style={{ width: '300px' }}>
                            <p><strong>Fecha:</strong> {new Date(m.fechaHora).toLocaleString()}</p>
                            <p><strong>Valor:</strong> {m.valor} ({m.tipoMedida})</p>
                        </Card>
                    ))
                ) : (
                    <p>No hay mediciones registradas.</p>
                )}
            </div>
        </div>
    );
}

export default Home;