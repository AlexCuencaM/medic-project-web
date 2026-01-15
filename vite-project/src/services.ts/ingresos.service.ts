import { get, post } from "../lib/http";

export type IngresoCreate = {
  ID_Paciente: number;
  ID_Doctor: number;
  Fecha_de_Ingreso: Date;
  Fecha_de_Egreso: Date | null;
  Diagnóstico: string;
};

export class IngresosService {
  listar(anio?: number, mes?: number) {
    const params = new URLSearchParams();

    if (anio !== undefined) params.append("anio", String(anio));
    if (mes !== undefined) params.append("mes", String(mes));

    const query = params.toString();
    const path = query ? `/ingresos/informe?${query}` : "/ingresos/informe";

    return get<IngresoCreate[]>(path);
  }

  crear(data: IngresoCreate) {
    return post<IngresoCreate>("/ingresos", data);
  }
}
