import { ICommand, CommandContext } from './ICommand';

export class CommandRegistry {
  private commands: Map<string, ICommand> = new Map();

  register(command: ICommand): void {
    this.commands.set(command.name, command);
  }

  find(name: string): ICommand | undefined {
    return this.commands.get(name);
  }

  execute(name: string, args: string[], context: CommandContext): void {
    const command = this.find(name);
    if (!command) {
      console.log(`Unknown command: "${name}". Type "help" for available commands.`);
      return;
    }
    command.execute(args, context);
  }
}
