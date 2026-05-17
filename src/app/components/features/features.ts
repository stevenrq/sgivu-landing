import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FEATURES, FEATURES_TITLE } from '../../core/site-content';

@Component({
  selector: 'app-features',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="funcionalidades"
      aria-labelledby="features-titulo"
      class="scroll-mt-20 bg-white py-20 dark:bg-ink-950 lg:py-24"
    >
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-2xl text-center">
          <h2
            id="features-titulo"
            class="text-3xl font-bold tracking-tight text-ink-950 sm:text-4xl dark:text-white"
          >
            {{ title }}
          </h2>
          <p class="mt-3 text-ink-600 dark:text-ink-300">
            Cada módulo resuelve una parte real de tu operación diaria.
          </p>
        </div>

        <ul class="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          @for (feature of features; track feature.title) {
            <li
              class="rounded-xl border border-ink-200 bg-ink-50 p-6 transition-shadow hover:shadow-md dark:border-ink-800 dark:bg-ink-900"
            >
              <span
                class="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-100 text-brand-700 dark:bg-brand-950 dark:text-brand-400"
              >
                <i [class]="'bi text-2xl ' + feature.icon" aria-hidden="true"></i>
              </span>
              <h3 class="mt-5 text-lg font-semibold text-ink-900 dark:text-white">
                {{ feature.title }}
              </h3>
              <p class="mt-2 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                {{ feature.description }}
              </p>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class Features {
  protected readonly title = FEATURES_TITLE;
  protected readonly features = FEATURES;
}
