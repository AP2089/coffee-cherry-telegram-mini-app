import { describe, expect, it } from 'vitest'
import { formatCoffeeName, formatPrice } from '~/utils/format'

describe('format', () => {
  it('formats price in RUB without fraction digits', () => {
    expect(formatPrice(1900)).toMatch(/1[\s\u00a0]?900/)
    expect(formatPrice(1900)).toMatch(/₽|RUB/)
  })

  it('capitalizes first letter of coffee name', () => {
    expect(formatCoffeeName('BLOOM')).toBe('Bloom')
    expect(formatCoffeeName('velvet')).toBe('Velvet')
  })

  it('returns empty string for empty name', () => {
    expect(formatCoffeeName('')).toBe('')
  })
})
