import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PAIN_POINTS, PAIN_TITLE } from '../../core/site-content';

@Component({
  selector: 'app-pain-points',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section aria-labelledby="pain-titulo" class="bg-ink-50 py-20 dark:bg-ink-900 lg:py-24">
      <div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <h2
          id="pain-titulo"
          class="text-center text-3xl font-bold tracking-tight text-ink-950 sm:text-4xl dark:text-white"
        >
          {{ title }}
        </h2>
        <p class="mx-auto mt-3 max-w-2xl text-center text-ink-600 dark:text-ink-300">
          Si gestionas una compraventa de vehículos, probablemente reconozcas estos problemas.
        </p>

        <ul class="mt-12 grid gap-4 sm:grid-cols-2">
          @for (point of points; track point.text) {
            <li
              class="flex items-start gap-4 rounded-xl border border-ink-200 bg-white p-5 dark:border-ink-800 dark:bg-ink-950"
            >
              <span
                class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-ink-100 text-ink-600 dark:bg-ink-800 dark:text-ink-300"
              >
                <i [class]="'bi text-xl ' + point.icon" aria-hidden="true"></i>
              </span>
              <p class="text-ink-700 dark:text-ink-200">{{ point.text }}</p>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class PainPoints {
  protected readonly title = PAIN_TITLE;
  protected readonly points = PAIN_POINTS;
}
