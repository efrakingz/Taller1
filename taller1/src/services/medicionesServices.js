export const getMediciones = () => {
    const data = localStorage.getItem('mediciones');
    return data ? JSON.parse(data) : [];
};

export const createMedicion = (medicion) => {
    const mediciones = getMediciones();
    mediciones.push(medicion);
    localStorage.setItem('mediciones', JSON.stringify(mediciones));
};

export const removeMedicion = (medicion) => {
    let mediciones = getMediciones() || [];
    mediciones = mediciones.filter(m => m.id !== medicion.id);
    localStorage.setItem('mediciones', JSON.stringify(mediciones));

};

export const updateMedicion = (medicionActualizada) => {
    let mediciones = getMediciones();
    mediciones = mediciones.map(m => m.fechaHora === medicionActualizada.fechaHora ? medicionActualizada : m);
    localStorage.setItem('mediciones', JSON.stringify(mediciones));
};