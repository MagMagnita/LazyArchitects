import { Route, Routes } from 'react-router-dom';
import DisplayApps from './Components/DisplayApps';
import DisplayServiceBindings from './Components/DisplayServiceBindings';
import DisplayServices from './Components/DisplayServices';
import DisplayServiceInstances from './Components/DisplayServiceInstances';
import Home from './Components/Home';
import AppDetails from './Components/AppDetails';
import DisplayDiagramComponent from './Components/DisplayDiagramComponent';
import ServiceDetails from './Components/ServiceDetails';

export default function PageRoutes() {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/Services' element={<DisplayServices />} />
      <Route path='/ServiceBindings' element={<DisplayServiceBindings />} />
      <Route path='/ServiceInstances' element={<DisplayServiceInstances />} />
      <Route path='/app-details/:name' element={<AppDetails />} />
      <Route path='/service-details/:name' element={<ServiceDetails />} />
      <Route path='/DisplayDiagram' element={<DisplayDiagramComponent />} />
    </Routes>
  );
}
