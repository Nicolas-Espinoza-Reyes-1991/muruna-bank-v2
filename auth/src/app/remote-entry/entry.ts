import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
// 🚀 Importamos mediante el Alias de Nx (Gobierno Técnico)
import { UserStateService } from '@muruna-bank-v2/shared-state';

@Component({
  standalone: true,
  imports: [CommonModule],
  selector: 'app-auth-entry',
  template: `
    <div class="auth-container">
      <h2>🔐 Portal de Acceso</h2>
      <p>Estado actual: <strong>{{ userState.currentUser() }}</strong></p>
      <button class="login-btn" (click)="ingresar()">Iniciar Sesión como VIP</button>
    </div>
  `,
  styles: [`
    .auth-container { border: 2px solid #64748b; padding: 2rem; border-radius: 8px; font-family: system-ui; max-width: 400px; margin: 1rem auto;}
    .login-btn { background: #0f172a; color: white; padding: 0.75rem 1.5rem; border: none; border-radius: 4px; cursor: pointer; width: 100%;}
  `]
})
export class RemoteEntry {
  public userState = inject(UserStateService);

  ingresar() {
    this.userState.login('Cliente VIP - Nicolás');
  }
}
