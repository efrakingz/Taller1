import React, { useRef } from 'react';
import { Toast } from 'primereact/toast';
import RegistrarLectura from '../components/RegistrarLectura';
import { createMedicion } from '../services/MedicionesServices';

const ContainerPrincipal = () => {
    const toast = useRef(null);

    const handleMedicionCreate = (medicion) => {
        createMedicion(medicion);
        toast.current.show({ severity: "info", summary: "Lectura registrada", life: 3000 });
    };

    return (
        <>
            <Toast ref={toast} />
            <div className="container mt-5">
                <RegistrarLectura onCreateMedicion={handleMedicionCreate} />
            </div>
        </>
    );
};

export default ContainerPrincipal;