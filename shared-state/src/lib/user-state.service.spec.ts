import { TestBed } from '@angular/core/testing';
import { UserStateService } from './user-state.service';

describe('UserStateService (Unit Test)', () => {
  let service: UserStateService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UserStateService);
  });

  it('debe tener el valor inicial como Invitado', () => {
    expect(service.currentUser()).toBe('Invitado (Sin Loguear)');
  });

  it('debe actualizar el Signal al iniciar sesión', () => {
    service.login('Nicolás Arq');
    expect(service.currentUser()).toBe('Nicolás Arq');
  });

  it('debe volver al estado inicial al cerrar sesión', () => {
    service.login('Usuario');
    service.logout();
    expect(service.currentUser()).toBe('Invitado (Sin Loguear)');
  });
});
