import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { BRAND, FOOTER_LINKS } from '../../core/site-content';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="border-t border-ink-800 bg-ink-950 py-12 text-ink-300">
      <div
        class="mx-auto flex max-w-6xl flex-col gap-8 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8"
      >
        <div>
          <div class="flex items-center gap-2">
            <span
              class="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white"
            >
              <i class="bi bi-car-front-fill text-lg" aria-hidden="true"></i>
            </span>
            <span class="text-xl font-extrabold tracking-tight text-white">{{ brand.name }}</span>
          </div>
          <p class="mt-3 max-w-xs text-sm text-ink-400">{{ brand.fullName }}.</p>
        </div>

        <nav aria-label="Enlaces del pie de página">
          <ul class="flex flex-wrap gap-x-8 gap-y-3">
            @for (link of links; track link.href) {
              <li>
                <a
                  [href]="link.href"
                  target="_blank"
                  rel="noopener"
                  class="text-sm font-medium text-ink-300 transition-colors hover:text-brand-400"
                  >{{ link.label }}</a
                >
              </li>
            }
          </ul>
        </nav>
      </div>

      <div
        class="mx-auto mt-10 max-w-6xl border-t border-ink-800 px-4 pt-6 text-sm text-ink-500 sm:px-6 lg:px-8"
      >
        © {{ year() }} {{ brand.name }}. Hecho con Angular.
      </div>
    </footer>
  `,
})
export class Footer {
  protected readonly brand = BRAND;
  protected readonly links = FOOTER_LINKS;
  protected readonly year = signal(new Date().getFullYear());
}
