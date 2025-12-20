type LogLevel = "info" | "warn" | "error" | "debug"

interface LogEntry {
  timestamp: string
  level: LogLevel
  message: string
  metadata?: Record<string, any>
}

class Logger {
  private formatLog(level: LogLevel, message: string, metadata?: Record<string, any>): LogEntry {
    return {
      timestamp: new Date().toISOString(),
      level,
      message,
      ...(metadata && { metadata }),
    }
  }

  private output(entry: LogEntry) {
    const isDevelopment = process.env.NODE_ENV === "development"
    
    if (isDevelopment) {
      const colorMap = {
        info: "\x1b[36m", // Cyan
        warn: "\x1b[33m", // Yellow
        error: "\x1b[31m", // Red
        debug: "\x1b[90m", // Gray
      }
      const reset = "\x1b[0m"
      
      console.log(
        `${colorMap[entry.level]}[${entry.level.toUpperCase()}]${reset} ${entry.timestamp} - ${entry.message}`,
        entry.metadata ? JSON.stringify(entry.metadata, null, 2) : ""
      )
    } else {
      // In production, use structured logging
      console.log(JSON.stringify(entry))
    }
  }

  info(message: string, metadata?: Record<string, any>) {
    this.output(this.formatLog("info", message, metadata))
  }

  warn(message: string, metadata?: Record<string, any>) {
    this.output(this.formatLog("warn", message, metadata))
  }

  error(message: string, error?: Error | unknown, metadata?: Record<string, any>) {
    const errorMetadata = {
      ...metadata,
      ...(error instanceof Error && {
        error: {
          message: error.message,
          stack: error.stack,
          name: error.name,
        },
      }),
    }
    this.output(this.formatLog("error", message, errorMetadata))
  }

  debug(message: string, metadata?: Record<string, any>) {
    if (process.env.NODE_ENV === "development") {
      this.output(this.formatLog("debug", message, metadata))
    }
  }
}

export const logger = new Logger()


