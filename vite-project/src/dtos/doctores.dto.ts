export interface DoctoresDto {
  id: number;
  nombre: string;
  apellido: string;
  especialidad: string;
  telefono?: string | null;
  email?: string | null;
}

export interface CrearDoctorRequestDto {
  Nombre: string;
  Apellido: string;
  Especialidad: string;
  Teléfono?: string;
  Email?: string;
}
