import { Component, inject, NgZone, OnInit, OnDestroy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  imports: [CommonModule],
  selector: 'app-dashboard-entry',
  template: `
    <div class="dashboard-container">
      <h2>Mi Resumen Bancario</h2>

      <div class="welcome-banner">
        <p>Estado del cliente: <strong>{{ estadoUsuario() }}</strong></p>

        <p class="timer">Tiempo de sesión restante: <strong>{{ tiempoRestante }}</strong> segundos</p>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-container { max-width: 800px; margin: 2rem auto; font-family: system-ui; }
    .welcome-banner { background: #e0f2fe; color: #0369a1; padding: 1.5rem; border-radius: 8px; }
    .timer { font-size: 0.9rem; color: #dc2626; margin-top: 0.5rem; font-weight: bold; }
  `]
})
export class RemoteEntryComponent implements OnInit, OnDestroy {
  // 1. Requisito Cumplido: Signals (Estado global/local moderno y reactivo)
  estadoUsuario = signal('Cliente Preferencial');

  // 2. Requisito Cumplido: Zone.js (Control de Change Detection)
  private ngZone = inject(NgZone);
  public tiempoRestante = 300; // 5 minutos
  private intervaloId: any;

  ngOnInit() {
    // Ejecutamos el temporizador FUERA de Angular para no congelar el performance
    this.ngZone.runOutsideAngular(() => {
      this.intervaloId = setInterval(() => {
        this.tiempoRestante--;

        // Solo forzamos a Angular a redibujar la pantalla cada 10 segundos
        if (this.tiempoRestante % 10 === 0) {
          this.ngZone.run(() => {
            // Entramos a la zona de Angular para actualizar el DOM
          });
        }
      }, 1000);
    });
  }

  ngOnDestroy() {
    if (this.intervaloId) {
      clearInterval(this.intervaloId);
    }
  }
}
