import * as readline from 'readline';
import { LibraryService } from './services/LibraryService';
import { SessionService } from './services/SessionService';
import { CommandRegistry } from './commands/CommandRegistry';
import { LoginCommand } from './commands/LoginCommand';
import { LogoutCommand } from './commands/LogoutCommand';
import { AddCommand } from './commands/AddCommand';
import { ListCommand } from './commands/ListCommand';
import { BorrowCommand } from './commands/BorrowCommand';
import { ReturnCommand } from './commands/ReturnCommand';
import { WaitlistCommand } from './commands/WaitlistCommand';
import { StatusCommand } from './commands/StatusCommand';
import { parseArgs } from './utils/parseArgs';

const library = new LibraryService();
const session = new SessionService();
const context = { library, session };

const registry = new CommandRegistry();
[
  new LoginCommand(),
  new LogoutCommand(),
  new AddCommand(),
  new ListCommand(),
  new BorrowCommand(),
  new ReturnCommand(),
  new WaitlistCommand(),
  new StatusCommand(),
].forEach(cmd => registry.register(cmd));

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: '$ ',
});

rl.prompt();

rl.on('line', (line: string) => {
  const trimmed = line.trim();
  if (trimmed) {
    const parts = parseArgs(trimmed);
    registry.execute(parts[0], parts.slice(1), context);
    console.log('');
  }
  rl.prompt();
});

rl.on('close', () => {
  process.exit(0);
});
