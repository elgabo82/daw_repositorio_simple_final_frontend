export interface Estudiante {
  id?: number;
  cedula: string;
  nombres: string;
  apellidos: string;
  email: string;
  carrera?: string | null;
  semestre?: number | null;
  activo: boolean;
}
