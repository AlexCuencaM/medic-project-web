import type { AsignarCamaRequestDto, CamasDto } from "../dtos/camas.dto";
import { get, post } from "../lib/http";

export class CamasService {
  listarDisponibles(): Promise<CamasDto[]> {
    return get<CamasDto[]>("/camas/disponibles");
  }

  asignarCama(data: AsignarCamaRequestDto): Promise<CamasDto> {
    return post<CamasDto>("/camas/asignar", data);
  }
}
