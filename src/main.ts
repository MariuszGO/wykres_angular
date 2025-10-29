import { bootstrapApplication } from '@angular/platform-browser';
import { importProvidersFrom } from '@angular/core';
import { App } from './app/app';
import { NgxChartsModule } from '@swimlane/ngx-charts';

bootstrapApplication(App, {
  providers: [importProvidersFrom(NgxChartsModule)]
}).catch(err => console.error(err));
