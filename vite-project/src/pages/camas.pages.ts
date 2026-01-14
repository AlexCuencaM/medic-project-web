import { simpleTable } from "../components/table";
import { toastHtml } from "../components/toats";
import { HttpError } from "../lib/http";
import { CamasService } from "../services.ts/camas.service";

const camasService = new CamasService();

function $(id: string): HTMLElement {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing element #${id}`);
  return el;
}

function setAlerts(html: string) {
  $("alerts").innerHTML = html;
}

async function cargarCamasDisponibles() {
  setAlerts("");
  const cont = $("camasTable");
  cont.innerHTML = `<progress class="progress is-small is-primary" max="100">Loading</progress>`;

  try {
    const camas = await camasService.listarDisponibles();

    const headers = ["ID", "Número", "Tipo", "Estado"];
    const rows = camas.map(c => [
      String(c.ID_Cama),
      String(c.Número_de_Cama),
      c.Tipo_de_Cama,
      c.Estado,
    ]);

    cont.innerHTML = simpleTable(headers, rows);
  } catch (e) {
    const msg = e instanceof HttpError ? e.message : "Error cargando camas disponibles";
    cont.innerHTML = "";
    setAlerts(toastHtml(msg, "is-danger"));
  }
}

async function asignarCama() {
  setAlerts("");

  const idCama = Number((document.getElementById("ID_Cama") as HTMLInputElement).value);
  const idPaciente = Number((document.getElementById("ID_Paciente") as HTMLInputElement).value);

  if (!idCama || !idPaciente) {
    setAlerts(toastHtml("ID_Cama e ID_Paciente son requeridos", "is-warning"));
    return;
  }

  const btn = $("btnAsignar") as HTMLButtonElement;
  btn.classList.add("is-loading");
  btn.disabled = true;

  try {
    await camasService.asignarCama({ ID_Cama: idCama, ID_Paciente: idPaciente });
    setAlerts(toastHtml("Cama asignada correctamente", "is-success"));

    // refrescar lista de disponibles
    await cargarCamasDisponibles();
  } catch (e) {
    const msg = e instanceof HttpError ? e.message : "Error asignando cama";
    setAlerts(toastHtml(msg, "is-danger"));
  } finally {
    btn.classList.remove("is-loading");
    btn.disabled = false;
  }
}

export function initCamasPage() {
  $("btnAsignar").addEventListener("click", asignarCama);
  void cargarCamasDisponibles();
}
