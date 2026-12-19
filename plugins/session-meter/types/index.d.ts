// The values session-meter keeps for the session.

// A point in time, counted in milliseconds.
export type Milliseconds = number

declare module 'claude-code' {
  interface PluginState {
    'session-meter': {
      // When the session started. 0 means "not set yet".
      startedAt: Milliseconds
      // The time at the last redraw.
      now: Milliseconds
      // How many prompts have been sent.
      prompts: number
    }
  }
}
