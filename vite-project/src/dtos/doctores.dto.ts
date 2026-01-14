export interface DoctoresDto {
  ID_Doctor: number;
  Nombre: string;
  Apellido: string;
  Especialidad: string;
  Teléfono?: string | null;
  Email?: string | null;
}

export interface CrearDoctorRequestDto {
  Nombre: string;
  Apellido: string;
  Especialidad: string;
  Teléfono?: string;
  Email?: string;
}
