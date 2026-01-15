import { toastHtml } from "../components/toats";
import { HttpError } from "../lib/http";
import type { TratamientoCreateDTO } from "../dtos/tratamiento.dto";
import { TratamientosService } from "../services.ts/tratamientos.service";

const tratamientosService = new TratamientosService();

function $(id: string): HTMLElement {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing element #${id}`);
  return el;
}

function setAlerts(html: string) {
  $("alerts").innerHTML = html;
}

/**
 * Create tratamiento
 */
async function crearTratamiento() {
  setAlerts("");

  const ID_Ingreso = Number((document.getElementById("ID_Ingreso") as HTMLInputElement).value);
  const ID_Servicio = Number((document.getElementById("ID_Servicio") as HTMLInputElement).value);
  const Fecha_de_Tratamiento = (document.getElementById("Fecha_de_Tratamiento") as HTMLInputElement).value;
  const Descripción = (document.getElementById("Descripción") as HTMLInputElement).value;

  if (!ID_Ingreso || !ID_Servicio || !Fecha_de_Tratamiento) {
    setAlerts(
      toastHtml("ID_Ingreso, ID_Servicio y Fecha_de_Tratamiento son requeridos", "is-warning")
    );
    return;
  }

  const btn = $("btnCrear") as HTMLButtonElement;
  btn.classList.add("is-loading");
  btn.disabled = true;

  try {
    const payload: TratamientoCreateDTO = {
      ID_Ingreso,
      ID_Servicio,
      Fecha_de_Tratamiento: new Date(Fecha_de_Tratamiento),
      Descripción: Descripción || undefined,
    };

    await tratamientosService.crear(payload);

    setAlerts(toastHtml("Tratamiento creado correctamente", "is-success"));

    // Clear form
    ["ID_Ingreso", "ID_Servicio", "Fecha_de_Tratamiento", "Descripción"].forEach(
      (id) => ((document.getElementById(id) as HTMLInputElement).value = "")
    );
  } catch (e) {
    const msg =
      e instanceof HttpError
        ? e.message
        : "Error al crear tratamiento";
    setAlerts(toastHtml(msg, "is-danger"));
  } finally {
    btn.classList.remove("is-loading");
    btn.disabled = false;
  }
}

export function initTratamientosPage() {
  $("btnCrear").addEventListener("click", crearTratamiento);
}
