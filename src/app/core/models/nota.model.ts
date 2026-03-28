export interface Nota {
  id?: number;
  asignatura: string;
  descripcion?: string | null;
  nota: number | null;
  periodo?: string | null;
  estudianteId: number | null;
  estudiante?: {
    id?: number;
    cedula?: string;
    nombres?: string;
    apellidos?: string;
    email?: string;
  };
}
