export const DB_PATH = Bun.env.DB_PATH || 'session_data';
export const MAX_SESSIONS = Bun.env.MAX_SESSIONS
  ? parseInt(Bun.env.MAX_SESSIONS)
  : 100;
/**
 * Auto-connect saved sessions on startup. Set to `false` to only load
 * sessions into memory; connect them later via `POST /connections/start`.
 */
export const AUTO_CONNECT_ON_STARTUP =
  Bun.env.AUTO_CONNECT_ON_STARTUP?.toLowerCase() !== 'false';
