import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LegacyWidgetComponent } from './legacy-widget';
import { By } from '@angular/platform-browser';

describe('LegacyWidgetComponent (Testing de Integración)', () => {
  let component: LegacyWidgetComponent;
  let fixture: ComponentFixture<LegacyWidgetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LegacyWidgetComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(LegacyWidgetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('debe crear el componente correctamente', () => {
    expect(component).toBeTruthy();
  });

  it('debe integrar la vista y la lógica al hacer clic (Simular)', () => {
    // 1. Estado inicial vacío
    expect(component.resultado).toBe('');

    // 2. Buscamos el botón en el DOM y hacemos clic
    const boton = fixture.debugElement.query(By.css('.action-btn'));
    boton.triggerEventHandler('click', null);

    // 3. Forzamos a Angular a detectar el cambio (Reactividad)
    fixture.detectChanges();

    // 4. Verificamos que la variable interna cambió
    expect(component.resultado).toBe('$ 5,500,000 CLP');

    // 5. Verificamos que el DOM se actualizó (Testing UI)
    const divResultado = fixture.debugElement.query(By.css('[data-testid="resultado-simulacion"]'));
    expect(divResultado.nativeElement.textContent).toContain('$ 5,500,000 CLP');
  });
});
