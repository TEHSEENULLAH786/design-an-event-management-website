import { Routes } from '@angular/router';
import { EventManagement } from './event-management';

export const routes: Routes = [
  {
    path: '',
    component: EventManagement,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
    ],
  },
];