import { User } from '../domain/User';
import { LibraryService } from '../services/LibraryService';

export function displayUserStatus(user: User, library: LibraryService): void {
  const borrowed = user.borrowedBooks;
  const waitlists = user.waitlists;

  if (borrowed.length > 0) {
    console.log('Your borrowed books:');
    borrowed.forEach((b, i) => console.log(`${i + 1}. ${b}`));
  } else {
    console.log("You don't have any books borrowed yet.");
  }

  if (waitlists.length > 0) {
    console.log('Your wait lists:');
    waitlists.forEach((bookName, i) => {
      const book = library.findBook(bookName);
      const position = book ? book.waitlistPosition(user.name) : 0;
      console.log(`${i + 1}. ${bookName} - position ${position}`);
    });
  }
}
