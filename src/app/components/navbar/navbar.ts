import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ThemeToggle } from '../../shared/theme-toggle/theme-toggle';
import { BRAND, NAV, getPrimaryCta } from '../../core/site-content';

@Component({
  selector: 'app-navbar',
  imports: [ThemeToggle],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header
      class="sticky top-0 z-40 w-full border-b border-ink-100 bg-white/90 backdrop-blur dark:border-ink-800 dark:bg-ink-950/90"
    >
      <nav
        aria-label="Navegación principal"
        class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8"
      >
        <a href="#contenido-principal" class="flex items-center gap-2" aria-label="SGIVU — inicio">
          <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-700 text-white">
            <i class="bi bi-car-front-fill text-lg" aria-hidden="true"></i>
          </span>
          <span class="text-xl font-extrabold tracking-tight text-ink-950 dark:text-white">{{
            brand.name
          }}</span>
        </a>

        <ul class="hidden items-center gap-7 md:flex">
          @for (link of nav; track link.fragment) {
            <li>
              <a
                [href]="'#' + link.fragment"
                class="text-sm font-medium text-ink-700 transition-colors hover:text-brand-700 dark:text-ink-200 dark:hover:text-brand-400"
                >{{ link.label }}</a
              >
            </li>
          }
        </ul>

        <div class="flex items-center gap-2">
          <a
            [href]="primaryCta.href"
            target="_blank"
            rel="noopener"
            class="rounded-md bg-brand-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
            >{{ primaryCta.label }}</a
          >
          <app-theme-toggle />
        </div>
      </nav>
    </header>
  `,
})
export class Navbar {
  protected readonly brand = BRAND;
  protected readonly nav = NAV;
  protected readonly primaryCta = getPrimaryCta();
}
