import { describe, it, expect } from 'vitest';
import { fetchTrends } from '../src/index.js';

describe('tiktok-viral-trends', () => {
  it('should fetch viral trends list with default fallbacks', async () => {
    const list = await fetchTrends();
    expect(list.length).toBeGreaterThan(0);
    expect(list[0]).toHaveProperty('playCount');
  });
});