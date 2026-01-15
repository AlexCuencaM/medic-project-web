import { simpleTable } from "../components/table";
import { toastHtml } from "../components/toats";
import { HttpError } from "../lib/http";
import { IngresosService } from "../services.ts/ingresos.service";

const ingresosService = new IngresosService();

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
 * Render list of ingresos
 */
async function cargarIngresos() {
  setAlerts("");
  const cont = $("ingresosTable");
  cont.innerHTML = `<progress class="progress is-small is-primary" max="100"></progress>`;

  try {
    const anioTxt = (document.getElementById("fAnio") as HTMLInputElement)?.value;
    const mesTxt = (document.getElementById("fMes") as HTMLInputElement)?.value;

    const anio = anioTxt ? Number(anioTxt) : new Date().getFullYear();
    const mes = mesTxt ? Number(mesTxt) : new Date().getMonth() + 1;

    const ingresos = await ingresosService.listar(anio, mes);

    const headers = [
      "ID_Ingreso",
      "ID_Paciente",
      "ID_Doctor",
      "Fecha_de_Ingreso",
      "Fecha_de_Egreso",
      "Diagnóstico",
    ];

    const rows = ingresos.map((i: any) => [
      String(i.ID_Ingreso),
      String(i.ID_Paciente),
      String(i.ID_Doctor),
      formatFecha(i.Fecha_de_Ingreso),
      i.Fecha_de_Egreso ? formatFecha(i.Fecha_de_Egreso) : "-",
      i["Diagnóstico"],
    ]);

    cont.innerHTML = simpleTable(headers, rows);
  } catch (e) {
    const msg = e instanceof HttpError ? e.message : "Error al cargar ingresos";
    cont.innerHTML = "";
    setAlerts(toastHtml(msg, "is-danger"));
  }
}


/**
 * Create ingreso
 */
async function crearIngreso() {
  setAlerts("");

  const ID_Paciente = Number((document.getElementById("ID_Paciente") as HTMLInputElement).value);
  const ID_Doctor = Number((document.getElementById("ID_Doctor") as HTMLInputElement).value);
  const Fecha_de_Ingreso = (document.getElementById("Fecha_de_Ingreso") as HTMLInputElement).value;
  const Fecha_de_Egreso = (document.getElementById("Fecha_de_Egreso") as HTMLInputElement).value;
  const Diagnóstico = (document.getElementById("Diagnóstico") as HTMLInputElement).value;

  if (!ID_Paciente || !ID_Doctor || !Fecha_de_Ingreso || !Diagnóstico) {
    setAlerts(
      toastHtml("ID_Paciente, ID_Doctor, Fecha_de_Ingreso y Diagnóstico son requeridos", "is-warning")
    );
    return;
  }

  const btn = $("btnCrear") as HTMLButtonElement;
  btn.classList.add("is-loading");
  btn.disabled = true;

  try {
    await ingresosService.crear({
      ID_Paciente,
      ID_Doctor,
      Fecha_de_Ingreso: new Date(Fecha_de_Ingreso),
      Fecha_de_Egreso: Fecha_de_Egreso ? new Date(Fecha_de_Egreso) : null,
      Diagnóstico,
    });

    setAlerts(toastHtml("Ingreso creado correctamente", "is-success"));

    // Clear form
    ["ID_Paciente", "ID_Doctor", "Fecha_de_Ingreso", "Fecha_de_Egreso", "Diagnóstico"].forEach(
      (id) => ((document.getElementById(id) as HTMLInputElement).value = "")
    );

    await cargarIngresos();
  } catch (e) {
    const msg = e instanceof HttpError ? e.message : "Error al crear ingreso";
    setAlerts(toastHtml(msg, "is-danger"));
  } finally {
    btn.classList.remove("is-loading");
    btn.disabled = false;
  }
}


export function initIngresosPage() {
  $("btnCrear").addEventListener("click", crearIngreso);
  $("btnFiltrar").addEventListener("click", () => void cargarIngresos());
  void cargarIngresos();
}


