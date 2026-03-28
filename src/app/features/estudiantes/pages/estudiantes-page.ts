import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Estudiante } from '../../../core/models/estudiante.model';
import { EstudianteService } from '../../../core/services/estudiante.service';

@Component({
  selector: 'app-estudiantes-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './estudiantes-page.html',
  styleUrl: './estudiantes-page.css'
})
export class EstudiantesPageComponent implements OnInit {
  estudiantes: Estudiante[] = [];
  cargando = false;
  mensaje = '';
  error = '';
  modoEdicion = false;
  estudianteEditandoId: number | null = null;

  form: Estudiante = this.crearFormulario();

  constructor(private estudianteService: EstudianteService) {}

  ngOnInit(): void {
    this.cargarEstudiantes();
  }

  crearFormulario(): Estudiante {
    return {
      cedula: '',
      nombres: '',
      apellidos: '',
      email: '',
      carrera: '',
      semestre: null,
      activo: true
    };
  }

  cargarEstudiantes(): void {
    this.cargando = true;
    this.estudianteService.obtenerEstudiantes().subscribe({
      next: (response) => {
        this.estudiantes = response.data || [];
        this.cargando = false;
      },
      error: (err) => {
        this.error = err?.error?.mensaje || 'No se pudieron cargar los estudiantes';
        this.cargando = false;
      }
    });
  }

  guardarEstudiante(): void {
    this.mensaje = '';
    this.error = '';

    if (!this.form.cedula || !this.form.nombres || !this.form.apellidos || !this.form.email) {
      this.error = 'Debe completar cédula, nombres, apellidos y email';
      return;
    }

    if (this.modoEdicion && this.estudianteEditandoId) {
      this.estudianteService.actualizarEstudiante(this.estudianteEditandoId, this.form).subscribe({
        next: (response) => {
          this.mensaje = response.mensaje || 'Estudiante actualizado correctamente';
          this.cancelarEdicion();
          this.cargarEstudiantes();
        },
        error: (err) => {
          this.error = err?.error?.mensaje || 'No se pudo actualizar el estudiante';
        }
      });
    } else {
      this.estudianteService.crearEstudiante(this.form).subscribe({
        next: (response) => {
          this.mensaje = response.mensaje || 'Estudiante registrado correctamente';
          this.form = this.crearFormulario();
          this.cargarEstudiantes();
        },
        error: (err) => {
          this.error = err?.error?.mensaje || 'No se pudo registrar el estudiante';
        }
      });
    }
  }

  editarEstudiante(estudiante: Estudiante): void {
    this.modoEdicion = true;
    this.estudianteEditandoId = estudiante.id ?? null;

    this.form = {
      cedula: estudiante.cedula,
      nombres: estudiante.nombres,
      apellidos: estudiante.apellidos,
      email: estudiante.email,
      carrera: estudiante.carrera ?? '',
      semestre: estudiante.semestre ?? null,
      activo: estudiante.activo ?? true
    };
  }

  cancelarEdicion(): void {
    this.modoEdicion = false;
    this.estudianteEditandoId = null;
    this.form = this.crearFormulario();
  }

  eliminarEstudiante(estudiante: Estudiante): void {
    if (!estudiante.id) return;

    const confirmado = confirm(`¿Desea eliminar al estudiante ${estudiante.nombres} ${estudiante.apellidos}?`);
    if (!confirmado) return;

    this.estudianteService.eliminarEstudiante(estudiante.id).subscribe({
      next: (response) => {
        this.mensaje = response.mensaje || 'Estudiante eliminado correctamente';
        this.cargarEstudiantes();
      },
      error: (err) => {
        this.error = err?.error?.mensaje || 'No se pudo eliminar el estudiante';
      }
    });
  }
}
