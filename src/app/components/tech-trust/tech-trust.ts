import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TECH, TECH_INTRO, TECH_TITLE } from '../../core/site-content';

@Component({
  selector: 'app-tech-trust',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="tecnologia"
      aria-labelledby="tech-titulo"
      class="scroll-mt-20 bg-white py-20 dark:bg-ink-950 lg:py-24"
    >
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-2xl text-center">
          <h2
            id="tech-titulo"
            class="text-3xl font-bold tracking-tight text-ink-950 sm:text-4xl dark:text-white"
          >
            {{ title }}
          </h2>
          <p class="mt-3 text-ink-600 dark:text-ink-300">{{ intro }}</p>
        </div>

        <ul class="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          @for (item of tech; track item.name) {
            <li
              class="flex items-start gap-4 rounded-xl border border-ink-200 bg-ink-50 p-6 dark:border-ink-800 dark:bg-ink-900"
            >
              <span
                class="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-ink-100 text-ink-700 dark:bg-ink-800 dark:text-ink-200"
              >
                <i [class]="'bi text-xl ' + item.icon" aria-hidden="true"></i>
              </span>
              <div>
                <h3 class="font-semibold text-ink-900 dark:text-white">{{ item.name }}</h3>
                <p class="mt-1 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                  {{ item.detail }}
                </p>
              </div>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class TechTrust {
  protected readonly title = TECH_TITLE;
  protected readonly intro = TECH_INTRO;
  protected readonly tech = TECH;
}
