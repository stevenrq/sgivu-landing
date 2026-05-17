import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ThemeService } from '../../core/theme';

@Component({
  selector: 'app-theme-toggle',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      type="button"
      class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:bg-ink-100 dark:border-ink-700 dark:text-ink-100 dark:hover:bg-ink-800"
      [attr.aria-pressed]="isDark()"
      [attr.aria-label]="isDark() ? 'Activar tema claro' : 'Activar tema oscuro'"
      (click)="theme.toggle()"
    >
      <i
        class="bi text-lg"
        [class.bi-sun]="isDark()"
        [class.bi-moon-stars]="!isDark()"
        aria-hidden="true"
      ></i>
    </button>
  `,
})
export class ThemeToggle {
  protected readonly theme = inject(ThemeService);
  protected readonly isDark = computed(() => this.theme.theme() === 'dark');
}
