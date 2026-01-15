import { initCamasPage } from './pages/camas.pages';
import { initDoctoresPage } from './pages/doctores.page';
import { initPacientesPage } from './pages/pacientes.page';

const page = document.body.dataset.page;

switch (page) {
case "doctores":
    initDoctoresPage();
    break;
  case "camas":
    initCamasPage();
    break;
  case "pacientes":
    initPacientesPage();
    break;
  default:
    // no-op
    break;
}
