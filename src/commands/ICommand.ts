import { LibraryService } from '../services/LibraryService';
import { SessionService } from '../services/SessionService';

export interface CommandContext {
  library: LibraryService;
  session: SessionService;
}

export interface ICommand {
  readonly name: string;
  execute(args: string[], context: CommandContext): void;
}
