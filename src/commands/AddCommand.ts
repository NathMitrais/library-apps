import { ICommand, CommandContext } from './ICommand';

export class AddCommand implements ICommand {
  readonly name = 'add';

  execute(args: string[], { library, session }: CommandContext): void {
    if (!session.isLoggedIn) {
      console.log('Please login first.');
      return;
    }
    if (!session.currentUser!.isAdmin) {
      console.log('Only admin can add books.');
      return;
    }
    if (args.length === 0) {
      console.log('Usage: add [book_name]');
      return;
    }
    const bookName = args[0];
    if (library.hasBook(bookName)) {
      console.log(`Book "${bookName}" already exists in the library.`);
      return;
    }
    library.addBook(bookName);
    console.log(`Book "${bookName}" has been added to the library.`);
  }
}
