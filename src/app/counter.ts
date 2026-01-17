import { BehaviorSubject } from 'rxjs';

export class CounterService {
  private _count = new BehaviorSubject<number>(0);
  count$ = this._count.asObservable();

  increment() {
    this._count.next(this._count.value + 1);
  }
  decrement() {
    this._count.next(this._count.value - 1);
  }
}
