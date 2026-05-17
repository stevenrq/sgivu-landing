import { TestBed } from '@angular/core/testing';
import { Landing } from './landing';

describe('Página Landing', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Landing],
    }).compileComponents();
  });

  it('se crea correctamente', () => {
    const fixture = TestBed.createComponent(Landing);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('renderiza un único título principal (h1)', () => {
    const fixture = TestBed.createComponent(Landing);
    fixture.detectChanges();
    const h1s = (fixture.nativeElement as HTMLElement).querySelectorAll('h1');
    expect(h1s.length).toBe(1);
    expect(h1s[0]?.textContent).toContain('compraventa');
  });

  it('muestra el contenido principal y el CTA principal', () => {
    const fixture = TestBed.createComponent(Landing);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('main#contenido-principal')).toBeTruthy();
    const ctas = root.querySelectorAll('a[target="_blank"]');
    expect(ctas.length).toBeGreaterThan(0);
  });
});
