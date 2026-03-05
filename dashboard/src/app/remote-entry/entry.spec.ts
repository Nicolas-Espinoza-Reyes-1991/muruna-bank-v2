import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RemoteEntry } from './entry';
import { UserStateService } from '@muruna-bank-v2/shared-state';
import { By } from '@angular/platform-browser';

describe('RemoteEntry Dashboard (Integration Test)', () => {
  let component: RemoteEntry;
  let fixture: ComponentFixture<RemoteEntry>;
  let userState: UserStateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RemoteEntry],
      providers: [UserStateService]
    }).compileComponents();

    fixture = TestBed.createComponent(RemoteEntry);
    component = fixture.componentInstance;
    userState = TestBed.inject(UserStateService);
    fixture.detectChanges();
  });

  it('debe mostrar el nombre del usuario desde el Signal global', () => {
    userState.login('Arquitecto Muruna');
    fixture.detectChanges();

    const welcomeText = fixture.debugElement.query(By.css('.welcome-banner')).nativeElement.textContent;
    expect(welcomeText).toContain('Arquitecto Muruna');
  });

  it('no debe mostrar el gráfico pesado inicialmente (Lazy Loading/@defer)', () => {
    const grafico = fixture.debugElement.query(By.css('app-grafico-pesado'));
    expect(grafico).toBeNull(); // Prueba que el @defer está funcionando como placeholder
  });
});
