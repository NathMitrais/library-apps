export type BookStatus = 'available' | 'borrowed';

export class Book {
  private _borrowedBy: string | null = null;
  private _waitlist: string[] = [];

  constructor(public readonly name: string) {}

  get status(): BookStatus {
    return this._borrowedBy === null ? 'available' : 'borrowed';
  }

  get isAvailable(): boolean {
    return this._borrowedBy === null;
  }

  get borrowedBy(): string | null {
    return this._borrowedBy;
  }

  get waitlist(): readonly string[] {
    return [...this._waitlist];
  }

  borrow(userName: string): void {
    this._borrowedBy = userName;
  }

  release(): string | null {
    this._borrowedBy = null;
    if (this._waitlist.length === 0) return null;
    const next = this._waitlist.shift()!;
    this._borrowedBy = next;
    return next;
  }

  addToWaitlist(userName: string): number {
    this._waitlist.push(userName);
    return this._waitlist.length;
  }

  waitlistPosition(userName: string): number {
    return this._waitlist.indexOf(userName) + 1;
  }

  isOnWaitlist(userName: string): boolean {
    return this._waitlist.includes(userName);
  }
}
