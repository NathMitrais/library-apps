import { ICommand, CommandContext } from './ICommand';

export class BorrowCommand implements ICommand {
  readonly name = 'borrow';

  execute(args: string[], { library, session }: CommandContext): void {
    if (!session.isLoggedIn) {
      console.log('Please login first.');
      return;
    }
    if (args.length === 0) {
      console.log('Usage: borrow [book_name]');
      return;
    }
    const result = library.borrowBook(session.currentUser!, args[0]);
    console.log(result.message);
  }
}
