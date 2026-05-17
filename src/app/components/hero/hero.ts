import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HERO, getHeroCta } from '../../core/site-content';

@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      aria-labelledby="hero-titulo"
      class="relative overflow-hidden border-b border-ink-100 bg-white dark:border-ink-800 dark:bg-ink-950"
    >
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-brand-400/20 blur-3xl dark:bg-brand-500/10"
      ></div>

      <div
        class="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-10 lg:py-28 lg:px-8"
      >
        <div>
          <p
            class="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-sm font-medium text-brand-800 dark:border-brand-800 dark:bg-brand-950 dark:text-brand-300"
          >
            <i class="bi bi-stars" aria-hidden="true"></i>
            {{ hero.eyebrow }}
          </p>

          <h1
            id="hero-titulo"
            class="mt-6 text-4xl font-extrabold tracking-tight text-ink-950 sm:text-5xl dark:text-white"
          >
            {{ hero.title }}
          </h1>

          <p class="mt-5 max-w-xl text-lg leading-relaxed text-ink-600 dark:text-ink-300">
            {{ hero.subtitle }}
          </p>

          <div class="mt-8 flex flex-wrap items-center gap-3">
            <a
              [href]="heroCta.href"
              [attr.target]="heroCta.external ? '_blank' : null"
              [attr.rel]="heroCta.external ? 'noopener' : null"
              class="inline-flex items-center gap-2 rounded-md bg-brand-700 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-brand-800"
            >
              {{ heroCta.label }}
              <i class="bi bi-arrow-right" aria-hidden="true"></i>
            </a>
            <a
              [href]="'#' + hero.secondaryCtaFragment"
              class="inline-flex items-center gap-2 rounded-md border border-ink-300 px-6 py-3 text-base font-semibold text-ink-800 transition-colors hover:bg-ink-50 dark:border-ink-700 dark:text-ink-100 dark:hover:bg-ink-900"
            >
              {{ hero.secondaryCtaLabel }}
            </a>
          </div>

          <p class="mt-6 text-sm text-ink-500 dark:text-ink-400">
            Microservicios · OAuth 2.1/OIDC · Predicción de demanda con IA
          </p>
        </div>

        <div aria-hidden="true" class="lg:justify-self-end">
          <div
            class="w-full max-w-md rounded-2xl border border-ink-200 bg-ink-50 p-5 shadow-xl dark:border-ink-800 dark:bg-ink-900"
          >
            <div class="mb-4 flex items-center gap-1.5">
              <span class="h-3 w-3 rounded-full bg-ink-300 dark:bg-ink-700"></span>
              <span class="h-3 w-3 rounded-full bg-ink-300 dark:bg-ink-700"></span>
              <span class="h-3 w-3 rounded-full bg-ink-300 dark:bg-ink-700"></span>
              <span class="ml-3 text-xs font-medium text-ink-500 dark:text-ink-400"
                >Panel SGIVU</span
              >
            </div>

            <div class="grid grid-cols-3 gap-3">
              <div class="rounded-lg bg-white p-3 dark:bg-ink-950">
                <p class="text-xs text-ink-500 dark:text-ink-400">Inventario</p>
                <p class="mt-1 text-xl font-bold text-ink-900 dark:text-white">128</p>
              </div>
              <div class="rounded-lg bg-white p-3 dark:bg-ink-950">
                <p class="text-xs text-ink-500 dark:text-ink-400">Ventas mes</p>
                <p class="mt-1 text-xl font-bold text-ink-900 dark:text-white">37</p>
              </div>
              <div class="rounded-lg bg-white p-3 dark:bg-ink-950">
                <p class="text-xs text-ink-500 dark:text-ink-400">Demanda</p>
                <p class="mt-1 text-xl font-bold text-brand-700 dark:text-brand-400">↑ 12%</p>
              </div>
            </div>

            <div class="mt-4 rounded-lg bg-white p-4 dark:bg-ink-950">
              <p class="mb-3 text-xs font-medium text-ink-500 dark:text-ink-400">
                Pronóstico de demanda
              </p>
              <div class="flex h-24 items-end gap-2">
                @for (h of bars; track $index) {
                  <div
                    class="flex-1 rounded-t bg-brand-500/80 dark:bg-brand-500"
                    [style.height.%]="h"
                  ></div>
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class Hero {
  protected readonly hero = HERO;
  protected readonly heroCta = getHeroCta();
  protected readonly bars = [38, 52, 45, 64, 58, 76, 70, 88];
}
