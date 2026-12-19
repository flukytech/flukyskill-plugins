// session-meter: one line above the prompt showing how long this session
// has been running and how many prompts have been sent.

import { atom, read, update } from 'claude-code'
import type { Register } from 'claude-code'

const MINUTE = 60_000 // one minute, in milliseconds
const BREAK_EVERY = 25 // minutes between chai breaks

// The three values we keep. Changing one redraws the line.
const startedAt = atom({ plugin: 'session-meter', key: 'startedAt' } as const, 0)
const now = atom({ plugin: 'session-meter', key: 'now' } as const, 0)
const prompts = atom({ plugin: 'session-meter', key: 'prompts' } as const, 0)

export const register: Register = on => {
  // When the session starts: note the time, then tick once a minute.
  on('session.start', async ($, e, next) => {
    const time = await $.clock.now()

    // Keep the first start time, so editing this mod does not reset it.
    await update($, startedAt, old => (old === 0 ? time : old))
    await update($, now, () => time)

    // Every minute, store the new time. That redraws the line.
    $.clock.every(MINUTE, async () => {
      const tick = await $.clock.now()
      await update($, now, () => tick)
    })

    return next(e)
  })

  // Count each prompt as it is sent.
  on('prompt.submit', async ($, e, next) => {
    // If counting ever fails, ignore it: the prompt must still go through.
    await update($, prompts, count => count + 1).catch(() => {})

    return next(e)
  })

  // Draw the line in the band above the prompt.
  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    const start = await read($, startedAt)

    // Nothing to show before the session has started.
    if (start === 0) {
      return next(e)
    }

    const minutes = Math.floor(((await read($, now)) - start) / MINUTE)
    const sent = await read($, prompts)

    // True for one minute at 25, 50, 75... minutes.
    const isBreakTime = minutes > 0 && minutes % BREAK_EVERY === 0

    const { Box, Text } = $.ui.resolve(e)

    return (
      <Box>
        <Text dimColor>
          {minutes} min · {sent} {sent === 1 ? 'prompt' : 'prompts'}
        </Text>
        {isBreakTime ? <Text color="yellow"> · time for a chai break</Text> : null}
      </Box>
    )
  })
}
