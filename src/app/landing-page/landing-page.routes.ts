import { Routes } from '@angular/router';
import { LandingPageComponent } from './landing-page.component';

export const LANDING_ROUTES: Routes = [
  {
    path: '',
    component: LandingPageComponent,
    title: 'RIVO9 — Brand data, fast and accurate',
    data: { layout: 'landing' }
  }
];