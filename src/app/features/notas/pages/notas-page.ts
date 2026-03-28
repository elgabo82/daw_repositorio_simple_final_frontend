import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Nota } from '../../../core/models/nota.model';
import { Estudiante } from '../../../core/models/estudiante.model';
import { NotaService } from '../../../core/services/nota.service';
import { EstudianteService } from '../../../core/services/estudiante.service';

@Component({
  selector: 'app-notas-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './notas-page.html',
  styleUrl: './notas-page.css'
})
export class NotasPageComponent implements OnInit {
  notas: Nota[] = [];
  estudiantes: Estudiante[] = [];
  cargando = false;
  mensaje = '';
  error = '';
  modoEdicion = false;
  notaEditandoId: number | null = null;

  form: Nota = this.crearFormulario();

  constructor(
    private notaService: NotaService,
    private estudianteService: EstudianteService
  ) {}

  ngOnInit(): void {
    this.cargarEstudiantes();
    this.cargarNotas();
  }

  crearFormulario(): Nota {
    return {
      asignatura: '',
      descripcion: '',
      nota: null,
      periodo: '',
      estudianteId: null
    };
  }

  cargarEstudiantes(): void {
    this.estudianteService.obtenerEstudiantes().subscribe({
      next: (response) => {
        this.estudiantes = response.data || [];
      },
      error: () => {
        this.error = 'No se pudieron cargar los estudiantes';
      }
    });
  }

  cargarNotas(): void {
    this.cargando = true;
    this.notaService.obtenerNotas().subscribe({
      next: (response) => {
        this.notas = response.data || [];
        this.cargando = false;
      },
      error: (err) => {
        this.error = err?.error?.mensaje || 'No se pudieron cargar las notas';
        this.cargando = false;
      }
    });
  }

  guardarNota(): void {
    this.mensaje = '';
    this.error = '';

    if (!this.form.asignatura || this.form.nota === null || !this.form.estudianteId) {
      this.error = 'Debe completar asignatura, nota y estudiante';
      return;
    }

    if (this.modoEdicion && this.notaEditandoId) {
      this.notaService.actualizarNota(this.notaEditandoId, this.form).subscribe({
        next: (response) => {
          this.mensaje = response.mensaje || 'Nota actualizada correctamente';
          this.cancelarEdicion();
          this.cargarNotas();
        },
        error: (err) => {
          this.error = err?.error?.mensaje || 'No se pudo actualizar la nota';
        }
      });
    } else {
      this.notaService.crearNota(this.form).subscribe({
        next: (response) => {
          this.mensaje = response.mensaje || 'Nota registrada correctamente';
          this.form = this.crearFormulario();
          this.cargarNotas();
        },
        error: (err) => {
          this.error = err?.error?.mensaje || 'No se pudo registrar la nota';
        }
      });
    }
  }

  editarNota(nota: Nota): void {
    this.modoEdicion = true;
    this.notaEditandoId = nota.id ?? null;

    this.form = {
      asignatura: nota.asignatura,
      descripcion: nota.descripcion ?? '',
      nota: nota.nota,
      periodo: nota.periodo ?? '',
      estudianteId: nota.estudianteId
    };
  }

  cancelarEdicion(): void {
    this.modoEdicion = false;
    this.notaEditandoId = null;
    this.form = this.crearFormulario();
  }

  eliminarNota(nota: Nota): void {
    if (!nota.id) return;

    const confirmado = confirm(`¿Desea eliminar la nota de ${nota.asignatura}?`);
    if (!confirmado) return;

    this.notaService.eliminarNota(nota.id).subscribe({
      next: (response) => {
        this.mensaje = response.mensaje || 'Nota eliminada correctamente';
        this.cargarNotas();
      },
      error: (err) => {
        this.error = err?.error?.mensaje || 'No se pudo eliminar la nota';
      }
    });
  }
}
