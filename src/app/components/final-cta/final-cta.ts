import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FINAL_CTA, LINKS, getPrimaryCta } from '../../core/site-content';

@Component({
  selector: 'app-final-cta',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      aria-labelledby="final-cta-titulo"
      class="bg-gradient-to-br from-brand-800 to-brand-950 py-20 lg:py-24"
    >
      <div class="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <h2 id="final-cta-titulo" class="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {{ cta.title }}
        </h2>
        <p class="mx-auto mt-4 max-w-xl text-lg text-brand-100">{{ cta.subtitle }}</p>

        <div class="mt-9 flex flex-wrap justify-center gap-3">
          <a
            [href]="primaryCta.href"
            target="_blank"
            rel="noopener"
            class="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-base font-semibold text-brand-900 transition-colors hover:bg-brand-50"
          >
            {{ primaryCta.label }}
            <i class="bi bi-arrow-right" aria-hidden="true"></i>
          </a>
          <a
            [href]="githubUrl"
            target="_blank"
            rel="noopener"
            class="inline-flex items-center gap-2 rounded-md border border-brand-300/50 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-white/10"
          >
            <i class="bi bi-github" aria-hidden="true"></i>
            Ver en GitHub
          </a>
        </div>
      </div>
    </section>
  `,
})
export class FinalCta {
  protected readonly cta = FINAL_CTA;
  protected readonly githubUrl = LINKS.GITHUB_URL;
  protected readonly primaryCta = getPrimaryCta();
}
