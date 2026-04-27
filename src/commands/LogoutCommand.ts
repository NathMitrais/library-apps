import { ICommand, CommandContext } from './ICommand';

export class LogoutCommand implements ICommand {
  readonly name = 'logout';

  execute(_args: string[], { session }: CommandContext): void {
    if (!session.isLoggedIn) {
      console.log('You are not logged in.');
      return;
    }
    const name = session.currentUser!.name;
    session.logout();
    console.log(`Goodbye, ${name}!`);
  }
}
