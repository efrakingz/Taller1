import { Panel } from 'primereact/panel';
import React, { useState } from 'react';
import { Calendar } from 'primereact/calendar';
import { Dropdown } from 'primereact/dropdown';
import { InputNumber } from 'primereact/inputnumber';
import { Editor } from 'primereact/editor';
import { RadioButton } from 'primereact/radiobutton';
import { Button } from 'primereact/button';

function RegistrarLectura({ onCreateMedicion = (medicion) => { } }) {
    const [fechaHora, setFechaHora] = useState(null);
    const [medidor, setMedidor] = useState(null);
    const [direccion, setDireccion] = useState('');
    const [valor, setValor] = useState(null);
    const [tipoMedida, setTipoMedida] = useState(null);

    const medidores = Array.from({ length: 10 }, (_, i) => ({ label: `Medidor ${i + 1}`, value: i + 1 }));
    const tipos = ['Kilowatts', 'Watts', 'Temperatura'];

    const handleClick = () => {
        if (!fechaHora || !medidor || !direccion || !valor || !tipoMedida) {
            alert("Todos los campos son obligatorios");
            return;
        }
        if (valor <= 0 || valor > 500) {
            alert("Valor debe ser entre 1 y 500");
            return;
        }

        const medicion = {
            id: crypto.randomUUID(),
            fechaHora,
            medidor,
            direccion,
            valor,
            tipoMedida
        };
        onCreateMedicion(medicion);
    };


    return (
        <Panel
            headerTemplate={<h2 style={{ textAlign: 'center', width: '100%' }}>Registrar Lectura</h2>}
            style={{
                width: '400px', margin: '0 auto', border: '1px solid #f0f0f0',
                borderRadius: '3px'
            }}>
            <div className="mb-3 d-flex flex-column">
                <label>Fecha y Hora</label>
                <Calendar value={fechaHora} onChange={(e) => setFechaHora(e.value)} showTime dateFormat="dd-mm-yy" />
            </div>
            <div className="mb-3 d-flex flex-column">
                <label>Medidor</label>
                <Dropdown options={medidores} value={medidor} onChange={(e) => setMedidor(e.value)} placeholder="Seleccione medidor" />
            </div>
            <div className="mb-3 d-flex flex-column">
                <label>Dirección</label>
                <Editor value={direccion} onTextChange={(e) => setDireccion(e.htmlValue)} showHeader={false} />
            </div>
            <div className="mb-3 d-flex flex-column">
                <label>Valor</label>
                <InputNumber value={valor} onChange={(e) => setValor(e.value)} min={1} max={500} />
            </div>
            <div className="mb-3">
                <label >Tipo de Medida</label>

                <div className="mb-3 d-flex flex-column">
                    {tipos.map((tipo) => (
                        <div key={tipo} className="mb-2">
                            <RadioButton inputId={tipo} name="tipoMedida" value={tipo} onChange={(e) => setTipoMedida(e.value)} checked={tipoMedida === tipo} />
                            <label htmlFor={tipo} className="mb-3">{tipo}</label>
                        </div>
                    ))}
                </div>
            </div>
            <Button label="Registrar" severity="success" rounded onClick={handleClick} />
        </Panel>
    );
}

export default RegistrarLectura;