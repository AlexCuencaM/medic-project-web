import 'bulma/css/bulma.css';
import { initCamasPage } from './pages/camas.pages';
import { initDoctoresPage } from './pages/doctores.page';

const page = document.body.dataset.page;

switch (page) {
case "doctores":
    initDoctoresPage();
    break;
  case "camas":
    initCamasPage();
    break;
  default:
    // no-op
    break;
}
