import { Component } from '@angular/core';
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

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [
    NavbarComponent,
    HeroComponent,
    TrustedByComponent,
    WhyChooseComponent,
    DesignersComponent,
    DevelopersComponent,
    MarketersComponent,
    CtaComponent,
    PricingComponent,
    FooterComponent
  ],
  templateUrl: './landing-page.component.html',
  styleUrls: ['./landing-page.component.scss']
})
export class LandingPageComponent {}