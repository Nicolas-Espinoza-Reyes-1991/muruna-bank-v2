import { bootstrapApplication } from '@angular/platform-browser';
import { ApplicationRef } from '@angular/core';
import { createCustomElement } from '@angular/elements';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app';
import { LegacyWidgetComponent } from './app/legacy-widget';

bootstrapApplication(AppComponent, appConfig)
  .then((appRef: ApplicationRef) => {
    // 🚀 Validación SSR: Solo registramos el Web Component si estamos en el navegador
    if (typeof window !== 'undefined' && typeof customElements !== 'undefined') {
        const widgetElement = createCustomElement(LegacyWidgetComponent, {
          injector: appRef.injector
        });
        if(!customElements.get('muruna-inversiones')) {
            customElements.define('muruna-inversiones', widgetElement);
        }
    }
  })
  .catch((err) => console.error(err));
