import { Routes } from '@angular/router';
import { EstudiantesPageComponent } from './features/estudiantes/pages/estudiantes-page';
import { NotasPageComponent } from './features/notas/pages/notas-page';

export const routes: Routes = [
  { path: '', redirectTo: 'estudiantes', pathMatch: 'full' },
  { path: 'estudiantes', component: EstudiantesPageComponent },
  { path: 'notas', component: NotasPageComponent },
  { path: '**', redirectTo: 'estudiantes' }
];
