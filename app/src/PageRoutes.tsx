import { Route, Routes } from 'react-router-dom';
import DisplayApps from './Pages/Home/DisplayApps';
import DisplayServiceBindings from './Components/DisplayServiceBindings';
import DisplayServices from './Components/DisplayServices';
import DisplayServiceInstances from './Components/DisplayServiceInstances';
import Home from './Pages/Home/Home';
import AppDetails from './Pages/Diagram/DisplayAppDetails';
import DisplayDiagramComponent from './Components/DisplayDiagramComponent';
import DiagramPage from './Pages/Diagram/DiagramPage';

export default function PageRoutes() {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/Services' element={<DisplayServices />} />
      <Route path='/ServiceBindings' element={<DisplayServiceBindings />} />
      <Route path='/ServiceInstances' element={<DisplayServiceInstances />} />
      <Route path='/DiagramPage/:name' element={<DiagramPage />} />
      <Route path='/DisplayDiagram' element={<DisplayDiagramComponent />} />
    </Routes>
  );
}
