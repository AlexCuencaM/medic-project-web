
import { simpleTable } from "../components/table";
import { toastHtml } from "../components/toats";
import { HttpError } from "../lib/http";
import { DoctoresService } from "../services.ts/doctores.service";

const doctoresService = new DoctoresService();

function $(id: string): HTMLElement {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing element #${id}`);
  return el;
}

function setAlerts(html: string) {
  $("alerts").innerHTML = html;
}

/**
 * Render list of doctors
 */
async function cargarDoctores() {
  setAlerts("");
  const cont = $("doctoresTable");
  cont.innerHTML = `<progress class="progress is-small is-primary" max="100"></progress>`;

  try {
    const doctores = await doctoresService.listar();

    const headers = [
      "ID",
      "Nombre",
      "Apellido",
      "Especialidad",
      "Teléfono",
      "Email",
    ];

    const rows = doctores.map(d => [
      String(d.ID_Doctor),
      d.Nombre,
      d.Apellido,
      d.Especialidad,
      d.Teléfono ?? "-",
      d.Email ?? "-",
    ]);

    cont.innerHTML = simpleTable(headers, rows);
  } catch (e) {
    const msg =
      e instanceof HttpError
        ? e.message
        : "Error al cargar doctores";
    cont.innerHTML = "";
    setAlerts(toastHtml(msg, "is-danger"));
  }
}

/**
 * Create doctor
 */
async function crearDoctor() {
  setAlerts("");

  const Nombre = (document.getElementById("Nombre") as HTMLInputElement).value;
  const Apellido = (document.getElementById("Apellido") as HTMLInputElement).value;
  const Especialidad = (document.getElementById("Especialidad") as HTMLInputElement).value;
  const Teléfono = (document.getElementById("Teléfono") as HTMLInputElement).value;
  const Email = (document.getElementById("Email") as HTMLInputElement).value;

  if (!Nombre || !Apellido || !Especialidad) {
    setAlerts(
      toastHtml("Nombre, Apellido y Especialidad son requeridos", "is-warning")
    );
    return;
  }

  const btn = $("btnCrear") as HTMLButtonElement;
  btn.classList.add("is-loading");
  btn.disabled = true;

  try {
    await doctoresService.crear({
      Nombre,
      Apellido,
      Especialidad,
      Teléfono: Teléfono || undefined,
      Email: Email || undefined,
    });

    setAlerts(toastHtml("Doctor creado correctamente", "is-success"));

    // Clear form
    ["Nombre", "Apellido", "Especialidad", "Teléfono", "Email"].forEach(
      id => ((document.getElementById(id) as HTMLInputElement).value = "")
    );

    await cargarDoctores();
  } catch (e) {
    const msg =
      e instanceof HttpError
        ? e.message
        : "Error al crear doctor";
    setAlerts(toastHtml(msg, "is-danger"));
  } finally {
    btn.classList.remove("is-loading");
    btn.disabled = false;
  }
}

export function initDoctoresPage() {
  $("btnCrear").addEventListener("click", crearDoctor);
  void cargarDoctores();
}
