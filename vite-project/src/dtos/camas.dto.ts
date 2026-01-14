export interface CamasDto {
  ID_Cama: number;
  Número_de_Cama: number;
  Tipo_de_Cama: string;
  Estado: string;
  ID_Paciente: number | null;
}

export interface AsignarCamaRequestDto {
  ID_Cama: number;
  ID_Paciente: number;
}
