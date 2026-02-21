import { ApplicationConfig, inject, provideZoneChangeDetection,  APP_INITIALIZER  } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { InitSerService } from './Services/init-ser.service';
import { lastValueFrom } from 'rxjs';
import { authInterceptor } from './Interceptors/auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }), provideRouter(routes),provideHttpClient(withInterceptors([authInterceptor])),
    {
      provide: APP_INITIALIZER,
      multi: true,
      useFactory: () => {
        const init = inject(InitSerService);
            return async () => {
      try {
        await lastValueFrom(init.init());
      } finally {
        const splash = document.getElementById('init-splash');
        if (splash) {
          splash.style.opacity = '0';
          splash.style.pointerEvents = 'none';
          setTimeout(() => splash.remove(), 300);
        }
      }
    };
      }
    }
  ]
};
