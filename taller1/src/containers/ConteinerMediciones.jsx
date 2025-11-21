import React, { useEffect, useRef, useState } from 'react';
import { Toast } from 'primereact/toast';
import TablaMediciones from '../components/TablaMediciones';
import { getMediciones, removeMedicion, updateMedicion } from '../services/MedicionesServices';
import { Dialog } from 'primereact/dialog';
import { Button } from 'primereact/button';
import { Editor } from 'primereact/editor';

const ContainerMediciones = () => {
    
    const toast = useRef(null);
    const [mediciones, setMediciones] = useState([]);
    const [selectedMedicion, setSelectedMedicion] = useState(null);
    const [direccionEdit, setDireccionEdit] = useState('');

    useEffect(() => {
        setMediciones(getMediciones());
    }, []);

    const handleRemove = (medicion) => {
        removeMedicion(medicion);
        setMediciones(getMediciones());
        toast.current.show({ severity: "warn", summary: "Lectura eliminada", life: 3000 });
        
    };

    const handleEditOpen = (medicion) => {
        setSelectedMedicion(medicion);
        setDireccionEdit(medicion.direccion);
    };

    const handleEditSave = () => {
        updateMedicion({ ...selectedMedicion, direccion: direccionEdit });
        setMediciones(getMediciones());
        setSelectedMedicion(null);
        toast.current.show({ severity: "success", summary: "Dirección actualizada", life: 3000 });
    };

    return (
        <>
            <Toast ref={toast} />
            <div className="container mt-4">
                <h2 style={{ textAlign: 'center', width: '100%' }}>Mediciones Existentes</h2>
                <TablaMediciones
                    mediciones={mediciones}
                    onRemoveMedicion={handleRemove}
                    onEditMedicion={handleEditOpen}
                />
            </div>

            <Dialog
                header="Editar Dirección"
                visible={!!selectedMedicion}
                style={{ width: '30vw' }}
                onHide={() => setSelectedMedicion(null)}
            >
                {selectedMedicion && (
                    <div>
                        <p><strong>Medidor:</strong> {selectedMedicion.medidor}</p>
                        <p><strong>Fecha:</strong> {new Date(selectedMedicion.fechaHora).toLocaleString()}</p>
                        <p><strong>Valor:</strong> {selectedMedicion.valor} ({selectedMedicion.tipoMedida})</p>
                        <Editor value={direccionEdit} onTextChange={(e) => setDireccionEdit(e.htmlValue)} style={{ height: '100px' }} showHeader={false} />
                        <div className="mt-3"><Button label="Guardar" icon="pi pi-check" onClick={handleEditSave} /></div></div>
                )}
            </Dialog>
        </>
    );
};
export default ContainerMediciones;