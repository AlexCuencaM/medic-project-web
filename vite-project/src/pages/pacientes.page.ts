import { simpleTable } from "../components/table";
import { toastHtml } from "../components/toats";
import { HttpError } from "../lib/http";
import { PacientesService } from "../services.ts/pacientes.service";
const pacientesService = new PacientesService();

function $(id: string): HTMLElement {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing element #${id}`);
  return el;
}

function setAlerts(html: string) {
  $("alerts").innerHTML = html;
}

function formatFecha(value: any): string {
  if (!value) return "-";
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toISOString().slice(0, 10);
}

/**
 * Render list of pacientes
 */
async function cargarPacientes() {
  setAlerts("");
  const cont = $("pacientesTable");
  cont.innerHTML = `<progress class="progress is-small is-primary" max="100"></progress>`;

  try {
    const pacientes = await pacientesService.getAll();

    const headers = [
      "ID_Paciente",
      "Nombre",
      "Apellido",
      "Fecha_de_Nacimiento",
      "Dirección",
      "Teléfono",
      "Email",
    ];

    const rows = pacientes.map((p: any) => [
      String(p.ID_Paciente),
      p.Nombre,
      p.Apellido,
      formatFecha(p.Fecha_de_Nacimiento),
      p["Dirección"],
      p["Teléfono"] ?? "-",
      p.Email ?? "-",
    ]);

    cont.innerHTML = simpleTable(headers, rows);
  } catch (e) {
    const msg = e instanceof HttpError ? e.message : "Error al cargar pacientes";
    cont.innerHTML = "";
    setAlerts(toastHtml(msg, "is-danger"));
  }
}

/**
 * Create paciente
 */
async function crearPaciente() {
  setAlerts("");

  const Nombre = (document.getElementById("Nombre") as HTMLInputElement).value;
  const Apellido = (document.getElementById("Apellido") as HTMLInputElement).value;
  const Fecha_de_Nacimiento = (document.getElementById("Fecha_de_Nacimiento") as HTMLInputElement).value;
  const Dirección = (document.getElementById("Dirección") as HTMLInputElement).value;
  const Teléfono = (document.getElementById("Teléfono") as HTMLInputElement).value;
  const Email = (document.getElementById("Email") as HTMLInputElement).value;

  if (!Nombre || !Apellido || !Fecha_de_Nacimiento || !Dirección) {
    setAlerts(
      toastHtml("Nombre, Apellido, Fecha_de_Nacimiento y Dirección son requeridos", "is-warning")
    );
    return;
  }

  const btn = $("btnCrear") as HTMLButtonElement;
  btn.classList.add("is-loading");
  btn.disabled = true;

  try {
    await pacientesService.create({
      Nombre,
      Apellido,
      // Keep same key as API model
      Fecha_de_Nacimiento: new Date(Fecha_de_Nacimiento),
      Dirección,
      Teléfono: Teléfono || undefined,
      Email: Email || undefined,
    });

    setAlerts(toastHtml("Paciente creado correctamente", "is-success"));

    // Clear form
    ["Nombre", "Apellido", "Fecha_de_Nacimiento", "Dirección", "Teléfono", "Email"].forEach(
      (id) => ((document.getElementById(id) as HTMLInputElement).value = "")
    );

    await cargarPacientes();
  } catch (e) {
    const msg = e instanceof HttpError ? e.message : "Error al crear paciente";
    setAlerts(toastHtml(msg, "is-danger"));
  } finally {
    btn.classList.remove("is-loading");
    btn.disabled = false;
  }
}

export function initPacientesPage() {
  $("btnCrear").addEventListener("click", crearPaciente);
  void cargarPacientes();
}
