import { ICommand, CommandContext } from './ICommand';

export class ReturnCommand implements ICommand {
  readonly name = 'return';

  execute(args: string[], { library, session }: CommandContext): void {
    if (!session.isLoggedIn) {
      console.log('Please login first.');
      return;
    }
    if (args.length === 0) {
      console.log('Usage: return [book_name]');
      return;
    }
    const result = library.returnBook(session.currentUser!, args[0]);
    console.log(result.message);
  }
}
