import React, { useState, useEffect } from 'react';
import { Menubar } from 'primereact/menubar';
import { InputSwitch } from 'primereact/inputswitch';
import { useNavigate } from 'react-router-dom';

function Toolbarheader() {
    const navigate = useNavigate();
    const [darkMode, setDarkMode] = useState(false);

    // Cambiar el tema dinámicamente
    useEffect(() => {
        const themeLink = document.getElementById('theme-link');
        if (themeLink) {
            themeLink.href = darkMode
                ? 'node_modules/primereact/resources/themes/arya-blue/theme.css'
                : 'node_modules/primereact/resources/themes/lara-light-blue/theme.css'; 
        }
    }, [darkMode]);

    const items = [
        { label: 'Home', icon: 'pi pi-home', command: () => navigate('/') },
        { label: 'Registrar Lectura', icon: 'pi pi-pencil', command: () => navigate('/registrar') },
        { label: 'Mediciones', icon: 'pi pi-list', command: () => navigate('/mediciones') }
    ];

    const end = (
        <div className="d-flex align-items-center gap-3">
            <img alt="logo"
                src="src/assets/icono.png"
                style={{ width: '50px', borderRadius: '8px' }}/>
            <div className="d-flex align-items-center gap-2">
                <i className={`pi ${darkMode ? 'pi-moon' : 'pi-sun'}`} style={{ fontSize: '1.5rem' }}></i>
                <InputSwitch checked={darkMode} onChange={(e) => setDarkMode(e.value)} />
            </div>
        </div>
    );

    return <Menubar model={items} end={end} />;
}

export default Toolbarheader;