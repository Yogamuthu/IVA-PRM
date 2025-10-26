import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { App } from './app/app';
import { routes } from './app/app.routes';  // ✅ use centralized routes
import { provideAnimations } from '@angular/platform-browser/animations'; // ✅ ADD THIS


bootstrapApplication(App, {
  providers: [

    provideRouter(routes),
     provideAnimations(), // ✅ ADD THIS LINE

  ]
});
