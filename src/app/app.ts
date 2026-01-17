import { Component, Self, SkipSelf } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { CounterService } from './counter';
import { AnalyticsService } from './analytics';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, AsyncPipe],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  providers: [CounterService], // local counter
})
export class AppComponent {
  constructor(
    @Self() public localCounter: CounterService,
    @SkipSelf() public globalCounter: CounterService,
    private analytics: AnalyticsService,
  ) {
    this.analytics.trackAnalytics();
  }

  incrementLocal() {
    this.localCounter.increment();
  }
  decrementLocal() {
    this.localCounter.decrement();
  }
  incrementGlobal() {
    this.globalCounter.increment();
  }
  decrementGlobal() {
    this.globalCounter.decrement();
  }
}
