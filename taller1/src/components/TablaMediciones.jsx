import React, { useState, useEffect } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { Dropdown } from 'primereact/dropdown';

function TablaMediciones({ mediciones = [], onRemoveMedicion, onEditMedicion }) {
    const [tipoFiltro, setTipoFiltro] = useState(null);
    const [filteredMediciones, setFilteredMediciones] = useState(mediciones);

    const tipos = ['Kilowatts', 'Watts', 'Temperatura'];

    useEffect(() => {
        setFilteredMediciones(mediciones);
    }, [mediciones]);

    const handleFiltrar = () => {
        if (!tipoFiltro) {
            setFilteredMediciones(mediciones);
        } else {
            setFilteredMediciones(mediciones.filter(m => m.tipoMedida === tipoFiltro));
        }
    };

    const handleEliminar = (mediciones) => {
        onRemoveMedicion(mediciones);


    };

    const valorTemplate = (mediciones) => {
        let unidad = '';
        if (mediciones.tipoMedida === 'Kilowatts') unidad = 'kW';
        if (mediciones.tipoMedida === 'Watts') unidad = 'W';
        if (mediciones.tipoMedida === 'Temperatura') unidad = 'C';
        return `${mediciones.valor} ${unidad}`;
    };

    return (
        <div>
            <div
                className="d-flex justify-content-center align-items-center gap-3 mb-3"
                style={{ maxWidth: '1000px', margin: '0 auto' }}
            >
                <Dropdown
                    options={tipos.map(t => ({ label: t, value: t }))}
                    value={tipoFiltro}
                    onChange={(e) => setTipoFiltro(e.value)}
                    placeholder="Filtrar por tipo"
                    style={{ minWidth: '250px' }}
                /><Button
                    label="Filtrar"
                    className="p-button-primary"
                    onClick={handleFiltrar}
                />


                {tipoFiltro && (
                    <Button
                        label="Limpiar"
                        className="p-button-secondary"
                        onClick={() => {
                            setTipoFiltro(null);
                            setFilteredMediciones(mediciones);
                        }}
                    />
                )}
            </div>
            <DataTable value={filteredMediciones} paginator rows={5} sortField="fechaHora" sortOrder={-1} style={{width: '1000px', margin: '0 auto', border: '1px solid #f0f0f0', borderRadius: '3px'
            }}>
                <Column field="fechaHora" header="Fecha y Hora" sortable body={(mediciones) => new Date(mediciones.fechaHora).toLocaleString()} />
                <Column field="medidor" header="Medidor" />
                <Column header="Dirección"body={(mediciones) => (<div dangerouslySetInnerHTML={{ __html: mediciones.direccion }} />)}/>
                <Column header="Valor" body={valorTemplate} />
                <Column header="Acciones" body={(mediciones) => (<div className="d-flex mb-3">
                    <Button label="Editar" icon="pi pi-pencil" severity="info" onClick={() => onEditMedicion(mediciones)} style={{ margin: '0 auto' }} />
                    <Button label="Eliminar" icon="pi pi-trash" severity="danger" onClick={() => handleEliminar(mediciones)} style={{ margin: '0 auto' }} />
                    </div>
                )} />
            </DataTable>
        </div>
    );
}

export default TablaMediciones;