import { afterEach, describe, expect, it, vi } from 'vitest'

describe('env', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.resetModules()
  })

  it('falls back to defaults when numeric vars are empty', async () => {
    vi.stubEnv('PORT', '')
    vi.stubEnv('DB_POOL_MAX', '')
    const { env } = await import('../src/env.js')
    expect(env.port).toBe(4000)
    expect(env.dbPoolMax).toBe(10)
  })
})
