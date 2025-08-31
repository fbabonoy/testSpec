// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { DisplayListComponent } from '../pages/display-list/display-list.component';
import { AppComponent } from './app.component';
import { displayListResolver } from '../resolver/display-list.resolver';

export const routes: Routes = [
  { path: '', component: AppComponent },
  {
    path: 'display', // Removed the leading slash
    component: DisplayListComponent,
    resolve: {
      displayData: displayListResolver // Use the resolver here
    }
  }
];
