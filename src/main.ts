import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app';
import { CounterService } from './app/counter';
import { AnalyticsService } from './app/analytics';
import { WeekendAnalyticsService } from './app/weekend-analytics';

export function analyticsFactory() {
  const day = new Date().getDay();
  if (day === 0 || day === 6) {
    return new WeekendAnalyticsService();
  } else {
    return new AnalyticsService();
  }
}

bootstrapApplication(AppComponent, {
  providers: [CounterService, { provide: AnalyticsService, useFactory: analyticsFactory }],
});
