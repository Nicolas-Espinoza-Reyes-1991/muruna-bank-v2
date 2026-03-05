import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root' // Patrón Singleton: Una sola instancia en toda la memoria
})
export class UserStateService {
  // 🚀 Requisito: Uso de Signals para estado global
  public currentUser = signal<string>('Invitado (Sin Loguear)');

  public login(userName: string) {
    this.currentUser.set(userName);
  }

  public logout() {
    this.currentUser.set('Invitado (Sin Loguear)');
  }
}
