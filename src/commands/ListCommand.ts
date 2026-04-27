import { ICommand, CommandContext } from './ICommand';

export class ListCommand implements ICommand {
  readonly name = 'list';

  execute(_args: string[], { library, session }: CommandContext): void {
    if (!session.isLoggedIn) {
      console.log('Please login first.');
      return;
    }
    const books = library.listBooks();
    if (books.length === 0) {
      console.log('No books are registered');
      return;
    }
    books.forEach((book, i) => {
      console.log(`${i + 1}. ${book.name} (${book.status})`);
    });
  }
}
