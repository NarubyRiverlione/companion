import { describe, it, expect } from 'vitest'

describe('Dummy Test Suite', () => {
  it('should verify that the test runner is working', () => {
    // Basic math test to ensure test framework is functioning
    expect(2 + 2).toBe(4)
  })

  it('should verify string operations work', () => {
    const greeting = 'Hello, World!'
    expect(greeting).toContain('World')
    expect(greeting.length).toBe(13)
  })

  it('should verify async operations work', async () => {
    const promise = Promise.resolve('test passed')
    await expect(promise).resolves.toBe('test passed')
  })

  it('should verify object assertions work', () => {
    const testObject = {
      name: 'companion',
      version: '0.1.0',
      features: ['cli', 'ai', 'memory'],
    }

    expect(testObject).toMatchObject({
      name: 'companion',
      version: '0.1.0',
    })
    expect(testObject.features).toHaveLength(3)
    expect(testObject.features).toContain('ai')
  })
})
