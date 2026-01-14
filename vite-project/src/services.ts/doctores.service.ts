import type { CrearDoctorRequestDto, DoctoresDto } from "../dtos/doctores.dto";
import { get, post } from "../lib/http";

export class DoctoresService {
  listar(): Promise<DoctoresDto[]> {
    return get<DoctoresDto[]>("/doctores");
  }

  crear(data: CrearDoctorRequestDto): Promise<DoctoresDto> {
    return post<DoctoresDto>("/doctores", data);
  }
}
