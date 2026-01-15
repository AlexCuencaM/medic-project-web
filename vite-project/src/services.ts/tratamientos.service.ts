import { post } from "../lib/http";
import type { TratamientoCreateDTO, TratamientoResponseDTO } from "../dtos/tratamiento.dto";

export class TratamientosService {
  crear(data: TratamientoCreateDTO) {
    return post<TratamientoResponseDTO>("/tratamientos", data);
  }
}
