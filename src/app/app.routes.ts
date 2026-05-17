import { Routes } from '@angular/router';
import { MainLayout } from './layouts/main-layout/main-layout';
import { NotFound } from './shared/components/not-found/not-found';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      { path: '', loadComponent: () => import('./features/event-management/components/home/home').then(m => m.Home) },
      { path: 'events', loadComponent: () => import('./features/event-management/components/events/events').then(m => m.Events) },
      { path: 'events/:id', loadComponent: () => import('./features/event-management/components/event-detail/event-detail').then(m => m.EventDetail) },
      { path: 'about', loadComponent: () => import('./features/event-management/components/about/about').then(m => m.About) },
    ]
  },
  { path: '**', component: NotFound },
];