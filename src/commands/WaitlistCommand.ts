import { ICommand, CommandContext } from './ICommand';

export class WaitlistCommand implements ICommand {
  readonly name = 'waitlist';

  execute(args: string[], { library, session }: CommandContext): void {
    if (!session.isLoggedIn) {
      console.log('Please login first.');
      return;
    }
    if (args.length === 0) {
      console.log('Usage: waitlist [book_name]');
      return;
    }
    const result = library.joinWaitlist(session.currentUser!, args[0]);
    console.log(result.message);
  }
}
