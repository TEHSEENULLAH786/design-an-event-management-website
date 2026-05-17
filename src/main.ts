import { bootstrapApplication } from '@angular/platform-browser';
import { Router, NavigationEnd } from '@angular/router';
import { App } from './app/app';
import { appConfig } from './app/app.config';

bootstrapApplication(App, appConfig)
  .then((appRef) => {
    if (window.parent && window.parent !== window) {
      const post = () => {
        try {
          window.parent.postMessage(
            {
              type: 'preview:navigation',
              href: window.location.href,
              pathname: window.location.pathname,
              search: window.location.search,
              hash: window.location.hash,
            },
            '*',
          );
        } catch {}
      };
      try {
        const router = appRef.injector.get(Router);
        router.events.subscribe((event) => {
          if (event instanceof NavigationEnd) post();
        });
      } catch {}
      post();
    }
  })
  .catch((err) => console.error(err));
