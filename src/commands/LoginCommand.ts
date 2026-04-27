import { ICommand, CommandContext } from './ICommand';
import { displayUserStatus } from '../utils/display';

export class LoginCommand implements ICommand {
  readonly name = 'login';

  execute(args: string[], { library, session }: CommandContext): void {
    if (args.length === 0) {
      console.log('Usage: login [name]');
      return;
    }
    if (session.isLoggedIn) {
      console.log(`Already logged in as ${session.currentUser!.name}. Please logout first.`);
      return;
    }

    const userName = args[0];
    const user = library.getOrCreateUser(userName);
    session.login(user);

    const notifications = user.consumeNotifications();

    console.log(`Hello, ${userName}!`);

    if (user.isAdmin) {
      console.log('You have access to library management.');
      return;
    }

    notifications.forEach(n => console.log(n));
    displayUserStatus(user, library);
  }
}
