import P from 'pino';

export const logger = P({
  level: process.env.LOG_LEVEL || 'info',
  transport:
    Bun.env.NODE_ENV !== 'production'
      ? {
          target: 'pino-pretty',
          options: {
            colorize: true,
            translateTime: 'SYS:standard',
            ignore: 'pid,hostname',
          },
        }
      : undefined,
});

/**
 * Enable Bun's verbose fetch output (full request/response headers) only when
 * debugging, since it writes straight to stdout and bypasses pino.
 */
export const VERBOSE_FETCH = logger.isLevelEnabled('debug');
