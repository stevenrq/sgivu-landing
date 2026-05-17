import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Navbar } from '../../components/navbar/navbar';
import { Hero } from '../../components/hero/hero';
import { PainPoints } from '../../components/pain-points/pain-points';
import { Features } from '../../components/features/features';
import { DemandPrediction } from '../../components/demand-prediction/demand-prediction';
import { Audience } from '../../components/audience/audience';
import { HowItWorks } from '../../components/how-it-works/how-it-works';
import { TechTrust } from '../../components/tech-trust/tech-trust';
import { FinalCta } from '../../components/final-cta/final-cta';
import { Footer } from '../../components/footer/footer';

const PAGE_TITLE = 'SGIVU — Software para compraventa de vehículos usados';
const PAGE_DESCRIPTION =
  'SGIVU centraliza inventario de vehículos, clientes, contratos de compraventa y predicción de demanda con IA. Para concesionarios y negocios de compraventa de vehículos usados.';

@Component({
  selector: 'app-landing',
  imports: [
    Navbar,
    Hero,
    PainPoints,
    Features,
    DemandPrediction,
    Audience,
    HowItWorks,
    TechTrust,
    FinalCta,
    Footer,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './landing.html',
})
export class Landing {
  constructor() {
    const title = inject(Title);
    const meta = inject(Meta);

    title.setTitle(PAGE_TITLE);
    meta.updateTag({ name: 'description', content: PAGE_DESCRIPTION });
    meta.updateTag({ property: 'og:title', content: PAGE_TITLE });
    meta.updateTag({ property: 'og:description', content: PAGE_DESCRIPTION });
    meta.updateTag({ name: 'twitter:title', content: PAGE_TITLE });
    meta.updateTag({ name: 'twitter:description', content: PAGE_DESCRIPTION });
  }
}
