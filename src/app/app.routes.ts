import { Routes } from '@angular/router';

export const routes: Routes = [
    {path: '', loadComponent: () => import('./components/home/home.component').then(m => m.HomeComponent) },
    {path: 'more', loadComponent: () => import('./components/more/more.component').then(m => m.MoreComponent) },
];
