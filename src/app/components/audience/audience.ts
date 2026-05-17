import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AUDIENCE, AUDIENCE_CHECKLIST, AUDIENCE_TITLE } from '../../core/site-content';

@Component({
  selector: 'app-audience',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="para-quien"
      aria-labelledby="audience-titulo"
      class="scroll-mt-20 bg-white py-20 dark:bg-ink-950 lg:py-24"
    >
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-2xl text-center">
          <h2
            id="audience-titulo"
            class="text-3xl font-bold tracking-tight text-ink-950 sm:text-4xl dark:text-white"
          >
            {{ title }}
          </h2>
          <p class="mt-3 text-ink-600 dark:text-ink-300">
            SGIVU está diseñado para negocios que mueven vehículos todos los días.
          </p>
        </div>

        <ul class="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          @for (item of audience; track item.title) {
            <li
              class="flex flex-col rounded-xl border border-ink-200 bg-ink-50 p-6 dark:border-ink-800 dark:bg-ink-900"
            >
              <span
                class="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-100 text-brand-700 dark:bg-brand-950 dark:text-brand-400"
              >
                <i [class]="'bi text-2xl ' + item.icon" aria-hidden="true"></i>
              </span>
              <h3 class="mt-5 text-lg font-semibold text-ink-900 dark:text-white">
                {{ item.title }}
              </h3>
              <p class="mt-2 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                {{ item.description }}
              </p>
            </li>
          }
        </ul>

        <div
          class="mx-auto mt-14 max-w-2xl rounded-2xl border border-brand-200 bg-brand-50 p-8 dark:border-brand-900 dark:bg-brand-950"
        >
          <h3 class="text-xl font-semibold text-ink-900 dark:text-white">SGIVU es para ti si…</h3>
          <ul class="mt-5 space-y-3">
            @for (check of checklist; track check) {
              <li class="flex items-start gap-3">
                <i
                  class="bi bi-check-circle-fill mt-0.5 text-brand-700 dark:text-brand-400"
                  aria-hidden="true"
                ></i>
                <span class="text-ink-700 dark:text-ink-200">{{ check }}</span>
              </li>
            }
          </ul>
        </div>
      </div>
    </section>
  `,
})
export class Audience {
  protected readonly title = AUDIENCE_TITLE;
  protected readonly audience = AUDIENCE;
  protected readonly checklist = AUDIENCE_CHECKLIST;
}
