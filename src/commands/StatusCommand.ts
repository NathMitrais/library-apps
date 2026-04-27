import { ICommand, CommandContext } from './ICommand';
import { displayUserStatus } from '../utils/display';

export class StatusCommand implements ICommand {
  readonly name = 'status';

  execute(_args: string[], { library, session }: CommandContext): void {
    if (!session.isLoggedIn) {
      console.log('Please login first.');
      return;
    }
    displayUserStatus(session.currentUser!, library);
  }
}
