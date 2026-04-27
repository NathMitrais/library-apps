export class User {
  private _borrowedBooks: string[] = [];
  private _waitlists: string[] = [];
  private _pendingNotifications: string[] = [];

  constructor(public readonly name: string) {}

  get isAdmin(): boolean {
    return this.name === 'admin';
  }

  get borrowedBooks(): readonly string[] {
    return [...this._borrowedBooks];
  }

  get waitlists(): readonly string[] {
    return [...this._waitlists];
  }

  addBorrow(bookName: string): void {
    this._borrowedBooks.push(bookName);
  }

  removeBorrow(bookName: string): void {
    this._borrowedBooks = this._borrowedBooks.filter(b => b !== bookName);
  }

  hasBorrowed(bookName: string): boolean {
    return this._borrowedBooks.includes(bookName);
  }

  joinWaitlist(bookName: string): void {
    this._waitlists.push(bookName);
  }

  leaveWaitlist(bookName: string): void {
    this._waitlists = this._waitlists.filter(b => b !== bookName);
  }

  isOnWaitlist(bookName: string): boolean {
    return this._waitlists.includes(bookName);
  }

  notify(message: string): void {
    this._pendingNotifications.push(message);
  }

  consumeNotifications(): string[] {
    const notes = [...this._pendingNotifications];
    this._pendingNotifications = [];
    return notes;
  }
}
