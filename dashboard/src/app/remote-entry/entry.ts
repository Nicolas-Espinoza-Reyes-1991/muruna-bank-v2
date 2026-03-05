import { Component, inject, NgZone, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserStateService } from '@muruna-bank-v2/shared-state';

@Component({
  standalone: true,
  selector: 'app-grafico-pesado',
  template: `<div class="chart">📊 [Gráfico Financiero Pesado Renderizado]</div>`,
  styles: [`.chart { background: #fef08a; padding: 2rem; text-align: center; border-radius: 8px; margin-top: 1rem; color: #854d0e; font-weight: bold;}`]
})
export class GraficoPesadoComponent {}

@Component({
  standalone: true,
  imports: [CommonModule, GraficoPesadoComponent],
  selector: 'app-dashboard-entry',
  template: `
    <div class="dashboard-container">
      <h2>🏦 Mi Resumen Bancario</h2>

      <div class="welcome-banner">
        <p>Bienvenido: <strong>{{ userState.currentUser() }}</strong></p>
        <p class="timer">Tiempo de sesión restante: <strong>{{ tiempoRestante }}</strong> segundos</p>
      </div>

      <button #btnMostrar class="reveal-btn">Interactúa para cargar tus gráficos</button>

      @defer (on interaction(btnMostrar)) {
        <app-grafico-pesado></app-grafico-pesado>
      } @placeholder {
        <div class="placeholder">Esperando interacción para descargar JavaScript...</div>
      }
    </div>
  `,
  styles: [`
    .dashboard-container { max-width: 800px; margin: 2rem auto; font-family: system-ui; }
    .welcome-banner { background: #e0f2fe; color: #0369a1; padding: 1.5rem; border-radius: 8px; margin-bottom: 1rem;}
    .timer { font-size: 0.9rem; color: #dc2626; margin-top: 0.5rem; font-weight: bold; }
    .reveal-btn { background: #0284c7; color: white; padding: 1rem; border: none; border-radius: 8px; cursor: pointer; width: 100%; font-size: 1.1rem; }
    .placeholder { margin-top: 1rem; padding: 2rem; border: 2px dashed #cbd5e1; text-align: center; color: #64748b;}
  `]
})
export class RemoteEntry implements OnInit, OnDestroy {
  public userState = inject(UserStateService);
  private ngZone = inject(NgZone);
  public tiempoRestante = 300;
  private intervaloId: any;

  ngOnInit() {
    this.ngZone.runOutsideAngular(() => {
      this.intervaloId = setInterval(() => {
        this.tiempoRestante--;
        if (this.tiempoRestante % 10 === 0) this.ngZone.run(() => {});
      }, 1000);
    });
  }

  ngOnDestroy() {
    if (this.intervaloId) clearInterval(this.intervaloId);
  }
}
