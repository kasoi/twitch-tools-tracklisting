export function createLogger(module: string) {
  const prefix = (level: string) =>
    `[${new Date().toISOString()}] [${module}] ${level}`;

  return {
    info: (msg: string, ...args: unknown[]) =>
      console.log(prefix('INFO'), msg, ...args),
    warn: (msg: string, ...args: unknown[]) =>
      console.warn(prefix('WARN'), msg, ...args),
    error: (msg: string, ...args: unknown[]) =>
      console.error(prefix('ERROR'), msg, ...args),
  };
}
