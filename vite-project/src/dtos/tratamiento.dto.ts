export type TratamientoCreateDTO = {
  ID_Ingreso: number;
  ID_Servicio: number;
  Fecha_de_Tratamiento: Date;
  Descripción?: string;
};

export type TratamientoResponseDTO = {
  ID_Tratamiento: number;
  ID_Ingreso: number;
  ID_Servicio: number;
  Fecha_de_Tratamiento: Date;
  Descripción?: string;
};
