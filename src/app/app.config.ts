import { AnalyticsService } from './analytics';
import { WeekendAnalyticsService } from './weekend-analytics';

export function analyticsFactory() {
  const day = new Date().getDay(); // 0=Sunday, 6=Saturday
  if (day === 0 || day === 6) {
    return new WeekendAnalyticsService();
  } else {
    return new AnalyticsService();
  }
}

// Example of how to provide globally
export const PROVIDERS = [
  {
    provide: AnalyticsService,
    useFactory: analyticsFactory,
  },
];
