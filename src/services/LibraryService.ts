import { Book } from '../domain/Book';
import { User } from '../domain/User';

export interface BorrowResult {
  success: boolean;
  message: string;
}

export class LibraryService {
  private books: Map<string, Book> = new Map();
  private users: Map<string, User> = new Map();

  getOrCreateUser(name: string): User {
    if (!this.users.has(name)) {
      this.users.set(name, new User(name));
    }
    return this.users.get(name)!;
  }

  findBook(name: string): Book | undefined {
    return this.books.get(name);
  }

  hasBook(name: string): boolean {
    return this.books.has(name);
  }

  addBook(name: string): Book {
    const book = new Book(name);
    this.books.set(name, book);
    return book;
  }

  listBooks(): Book[] {
    return [...this.books.values()];
  }

  borrowBook(user: User, bookName: string): BorrowResult {
    const book = this.books.get(bookName);
    if (!book) {
      return { success: false, message: `Sorry, "${bookName}" is not registered.` };
    }
    if (!book.isAvailable) {
      return { success: false, message: `Sorry, "${bookName}" is currently not available.` };
    }
    book.borrow(user.name);
    user.addBorrow(bookName);
    return { success: true, message: `You borrowed "${bookName}".` };
  }

  returnBook(user: User, bookName: string): BorrowResult {
    const book = this.books.get(bookName);
    if (!book) {
      return { success: false, message: `Sorry, "${bookName}" is not registered.` };
    }
    if (!user.hasBorrowed(bookName)) {
      return { success: false, message: `Sorry, you didn't borrow "${bookName}"` };
    }
    user.removeBorrow(bookName);
    const nextUserName = book.release();
    if (nextUserName) {
      const nextUser = this.users.get(nextUserName);
      if (nextUser) {
        nextUser.addBorrow(bookName);
        nextUser.leaveWaitlist(bookName);
        nextUser.notify(`You got the book "${bookName}" from your waitlist`);
      }
    }
    return { success: true, message: `You returned "${bookName}".` };
  }

  joinWaitlist(user: User, bookName: string): BorrowResult {
    const book = this.books.get(bookName);
    if (!book) {
      return { success: false, message: `Sorry, "${bookName}" is not registered.` };
    }
    if (book.isAvailable) {
      return { success: false, message: `"${bookName}" is currently available. You can borrow it directly.` };
    }
    if (book.isOnWaitlist(user.name)) {
      return { success: false, message: `You are already on the wait list of "${bookName}".` };
    }
    const position = book.addToWaitlist(user.name);
    user.joinWaitlist(bookName);
    return { success: true, message: `You are added to the wait list of "${bookName}", your position is ${position}.` };
  }
}
