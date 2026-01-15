import { navbar } from './components/navbar';
import { initCamasPage } from './pages/camas.pages';
import { initDoctoresPage } from './pages/doctores.page';
import { initIngresosPage } from './pages/ingresos.pages';
import { initPacientesPage } from './pages/pacientes.page';
import { initTratamientosPage } from './pages/tratamientos.page';

const page = document.body.dataset.page;
const navbarContainer = document.getElementById("navbar");
if (navbarContainer) {
  navbarContainer.innerHTML = navbar(page);
  document.addEventListener("click", (e) => {
    const target = e.target as HTMLElement;
    const burger = target.closest(".navbar-burger");
    if (!burger) return;

    const menu = burger.parentElement?.parentElement?.querySelector(".navbar-menu");
    burger.classList.toggle("is-active");
    menu?.classList.toggle("is-active");
  });

}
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
  case "ingresos":
    initIngresosPage();
    break;
  case "tratamientos":
    initTratamientosPage();
    break;
  default:
    // no-op
    break;
}
