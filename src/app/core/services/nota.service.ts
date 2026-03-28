import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Nota } from '../models/nota.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class NotaService {
  private apiUrl = `${environment.apiUrl}/notas`;

  constructor(private http: HttpClient) {}

  obtenerNotas(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }

  obtenerNotaPorId(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  obtenerNotasPorEstudiante(estudianteId: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/estudiante/${estudianteId}`);
  }

  crearNota(nota: Nota): Observable<any> {
    return this.http.post<any>(this.apiUrl, nota);
  }

  actualizarNota(id: number, nota: Partial<Nota>): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, nota);
  }

  eliminarNota(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}
