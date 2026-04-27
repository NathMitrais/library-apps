import { User } from '../domain/User';

export class SessionService {
  private _currentUser: User | null = null;

  get currentUser(): User | null {
    return this._currentUser;
  }

  get isLoggedIn(): boolean {
    return this._currentUser !== null;
  }

  login(user: User): void {
    this._currentUser = user;
  }

  logout(): void {
    this._currentUser = null;
  }
}
