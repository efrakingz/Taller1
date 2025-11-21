import { Routes, Route } from 'react-router-dom';
import Toolbarheader from './components/Toolbar';
import Home from './components/Home';
import ContainerPrincipal from "./containers/ConntainerPrincipal";
import TablaMediciones from './components/TablaMediciones';
import ContainerMediciones from './containers/ConteinerMediciones';
import 'primeicons/primeicons.css';

function App() {
  return (
    <>
      <Toolbarheader />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/registrar" element={<ContainerPrincipal />} />
        <Route path="/mediciones" element={<ContainerMediciones />} />
      </Routes>
    </>
  );
}

export default App;