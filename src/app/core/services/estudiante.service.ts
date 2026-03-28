import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Estudiante } from '../models/estudiante.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class EstudianteService {
  private apiUrl = `${environment.apiUrl}/estudiantes`;

  constructor(private http: HttpClient) {}

  obtenerEstudiantes(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }

  obtenerEstudiantePorId(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  crearEstudiante(estudiante: Estudiante): Observable<any> {
    return this.http.post<any>(this.apiUrl, estudiante);
  }

  actualizarEstudiante(id: number, estudiante: Partial<Estudiante>): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, estudiante);
  }

  eliminarEstudiante(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }

  obtenerNotasDeEstudiante(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}/notas`);
  }
}
