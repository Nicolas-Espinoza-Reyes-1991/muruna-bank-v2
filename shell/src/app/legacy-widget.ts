import { Component, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  imports: [CommonModule],
  selector: 'app-legacy-widget',
  template: `
    <div class="widget-container">
      <h3>📈 Simulador de Inversiones</h3>
      <button class="action-btn" (click)="simular()">Simular Rendimiento</button>
      <div *ngIf="resultado" class="result" data-testid="resultado-simulacion">
        Proyección a 12 meses: <strong>{{ resultado }}</strong>
      </div>
    </div>
  `,
  styles: [`
    .widget-container { border: 2px dashed #0369a1; padding: 1.5rem; font-family: system-ui; }
    .action-btn { background: #0369a1; color: white; padding: 0.5rem 1rem; cursor: pointer; border: none; border-radius: 4px;}
    .result { background: #dcfce7; padding: 1rem; margin-top: 1rem; border-radius: 4px; color: #166534;}
  `],
  // 🚀 Esto aísla el CSS para que no choque con el sistema viejo del banco
  encapsulation: ViewEncapsulation.ShadowDom
})
export class LegacyWidgetComponent {
  resultado = '';
  simular() {
    this.resultado = '$ 5,500,000 CLP';
  }
}
