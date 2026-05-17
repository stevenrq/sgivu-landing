import { ChangeDetectionStrategy, Component } from '@angular/core';
import { STEPS, STEPS_TITLE } from '../../core/site-content';

@Component({
  selector: 'app-how-it-works',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="como-funciona"
      aria-labelledby="steps-titulo"
      class="scroll-mt-20 bg-ink-50 py-20 dark:bg-ink-900 lg:py-24"
    >
      <div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-2xl text-center">
          <h2
            id="steps-titulo"
            class="text-3xl font-bold tracking-tight text-ink-950 sm:text-4xl dark:text-white"
          >
            {{ title }}
          </h2>
          <p class="mt-3 text-ink-600 dark:text-ink-300">
            De un inventario desordenado a decisiones con datos en tres pasos.
          </p>
        </div>

        <ol class="mt-14 grid gap-8 md:grid-cols-3">
          @for (step of steps; track step.number) {
            <li class="relative">
              <span
                class="flex h-12 w-12 items-center justify-center rounded-full bg-brand-700 text-lg font-bold text-white"
                aria-hidden="true"
                >{{ step.number }}</span
              >
              <h3 class="mt-5 text-lg font-semibold text-ink-900 dark:text-white">
                <span class="sr-only">Paso {{ step.number }}: </span>{{ step.title }}
              </h3>
              <p class="mt-2 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                {{ step.description }}
              </p>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
})
export class HowItWorks {
  protected readonly title = STEPS_TITLE;
  protected readonly steps = STEPS;
}
