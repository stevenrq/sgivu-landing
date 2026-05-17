import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DEMAND } from '../../core/site-content';

@Component({
  selector: 'app-demand-prediction',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section aria-labelledby="demand-titulo" class="bg-ink-950 py-20 text-white lg:py-24">
      <div
        class="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8"
      >
        <div>
          <p
            class="inline-flex items-center gap-2 rounded-full border border-brand-800 bg-brand-950 px-3 py-1 text-sm font-medium text-brand-300"
          >
            <i class="bi bi-graph-up-arrow" aria-hidden="true"></i>
            {{ demand.eyebrow }}
          </p>
          <h2 id="demand-titulo" class="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
            {{ demand.title }}
          </h2>
          <p class="mt-5 text-lg leading-relaxed text-ink-300">{{ demand.body }}</p>

          <ul class="mt-8 space-y-3">
            @for (bullet of demand.bullets; track bullet) {
              <li class="flex items-start gap-3">
                <i class="bi bi-check-circle-fill mt-0.5 text-brand-400" aria-hidden="true"></i>
                <span class="text-ink-200">{{ bullet }}</span>
              </li>
            }
          </ul>
        </div>

        <div aria-hidden="true">
          <div class="rounded-2xl border border-ink-800 bg-ink-900 p-6">
            <p class="text-sm text-ink-400">Demanda pronosticada — próximos 6 meses</p>
            <div class="mt-6 flex h-48 items-end gap-3">
              @for (point of forecast; track point.label) {
                <div
                  class="flex-1 rounded-t bg-gradient-to-t from-brand-700 to-brand-400"
                  [style.height.%]="point.value"
                ></div>
              }
            </div>
            <div class="mt-2 flex gap-3">
              @for (point of forecast; track point.label) {
                <span class="flex-1 text-center text-xs text-ink-500">{{ point.label }}</span>
              }
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class DemandPrediction {
  protected readonly demand = DEMAND;
  protected readonly forecast = [
    { label: 'Ene', value: 45 },
    { label: 'Feb', value: 58 },
    { label: 'Mar', value: 52 },
    { label: 'Abr', value: 70 },
    { label: 'May', value: 82 },
    { label: 'Jun', value: 90 },
  ];
}
