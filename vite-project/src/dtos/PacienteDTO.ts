export interface PacienteCreate {
  Nombre: string;
  Apellido: string;
  Fecha_de_Nacimiento: Date;
  Dirección: string;
  Teléfono?: string;
  Email?: string;
}
