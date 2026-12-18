/**
 * Logger utility for DDEV MCP Server
 * Provides structured logging with different levels
 */

export enum LogLevel {
  DEBUG = 0,
  INFO = 1,
  WARN = 2,
  ERROR = 3
}

export interface LogEntry {
  timestamp: string;
  level: LogLevel;
  context: string;
  message: string;
  meta?: Record<string, unknown>;
}

export class Logger {
  private context: string;
  private logLevel: LogLevel;

  constructor(context: string, logLevel: LogLevel = LogLevel.WARN) {
    this.context = context;
    this.logLevel = logLevel;
  }

  private log(level: LogLevel, message: string, meta?: Record<string, unknown>): void {
    if (level < this.logLevel) {
      return;
    }

    const entry: LogEntry = {
      timestamp: new Date().toISOString(),
      level,
      context: this.context,
      message,
      meta
    };

    const levelName = LogLevel[level];
    const output = `[${entry.timestamp}] [${levelName}] [${this.context}] ${message}`;

    // Always write to stderr: stdout carries the MCP stdio protocol.
    if (meta && Object.keys(meta).length > 0) {
      console.error(output, meta);
    } else {
      console.error(output);
    }
  }

  debug(message: string, meta?: Record<string, unknown>): void {
    this.log(LogLevel.DEBUG, message, meta);
  }

  info(message: string, meta?: Record<string, unknown>): void {
    this.log(LogLevel.INFO, message, meta);
  }

  warn(message: string, meta?: Record<string, unknown>): void {
    this.log(LogLevel.WARN, message, meta);
  }

  error(message: string, meta?: Record<string, unknown>): void {
    this.log(LogLevel.ERROR, message, meta);
  }

  child(childContext: string): Logger {
    return new Logger(`${this.context}:${childContext}`, this.logLevel);
  }
}
