import { describe, expect, it } from 'vitest';
import { getVercelRoutes } from './routes';

describe('getVercelRoutes', () => {
  it('routes the studio root to the static index before the filesystem handler', () => {
    expect(getVercelRoutes(true)).toEqual([
      { src: '^/$', dest: '/index.html' },
      { src: '/api/(.*)', dest: '/' },
      { src: '/health', dest: '/' },
      { handle: 'filesystem' },
      { src: '/(.*)', dest: '/index.html', check: true },
    ]);
  });

  it('routes all requests to the function when studio is disabled', () => {
    expect(getVercelRoutes(false)).toEqual([{ src: '/(.*)', dest: '/' }]);
  });
});
