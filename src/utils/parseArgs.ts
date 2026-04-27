export function parseArgs(input: string): string[] {
  const args: string[] = [];
  const regex = /[^\s"]+|"([^"]*)"/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(input)) !== null) {
    args.push(match[1] !== undefined ? match[1] : match[0]);
  }
  return args;
}
