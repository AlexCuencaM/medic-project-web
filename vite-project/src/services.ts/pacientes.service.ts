import { get, post } from "../lib/http";
import type { PacienteCreate } from "../dtos/PacienteDTO";

export class PacientesService {
  private readonly basePath = "/pacientes";
  async getAll() {
    return get<PacienteCreate[]>(this.basePath);
  }
  async create(data: PacienteCreate) {
    return post<PacienteCreate>(this.basePath, data);
  }
}
