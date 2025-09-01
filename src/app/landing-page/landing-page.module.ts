import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';

import { LandingPageComponent } from './landing-page.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroComponent } from './components/hero/hero.component';
import { TrustedByComponent } from './components/trusted-by/trusted-by.component';
import { WhyChooseComponent } from './components/why-choose/why-choose.component';
import { DesignersComponent } from './components/designers/designers.component';
import { DevelopersComponent } from './components/developers/developers.component';
import { MarketersComponent } from './components/marketers/marketers.component';
import { CtaComponent } from './components/cta/cta.component';
import { PricingComponent } from './components/pricing/pricing.component';
import { FooterComponent } from './components/footer/footer.component';

const routes: Routes = [
  {
    path: '',
    component: LandingPageComponent,
    title: 'RIVO9 — Brand data, fast and accurate'
  }
];

@NgModule({
  declarations: [],
  imports: [CommonModule, LandingPageComponent, RouterModule.forChild(routes)],
})
export class LandingPageModule {}