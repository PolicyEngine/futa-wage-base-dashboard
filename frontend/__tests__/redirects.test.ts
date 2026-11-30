import { afterEach, expect, it, vi } from 'vitest';

const mountPath = '/us/futa-wage-base-dashboard';
const publicUrl = 'https://www.policyengine.org/us/futa-wage-base-dashboard';
const has = [
  {
    type: 'header',
    key: 'x-forwarded-host',
    value: 'futa-wage-base-dashboard\\.vercel\\.app',
  },
];

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

it.each([mountPath, ''])('loads direct-host redirects with base path %j', async (basePath) => {
  vi.stubEnv('NEXT_PUBLIC_BASE_PATH', basePath);
  const { default: config } = await import('../next.config.js');

  expect(config.basePath).toBe(basePath || undefined);
  expect(await config.redirects()).toStrictEqual([
    { source: '/', basePath: false, has, destination: publicUrl, permanent: true },
    { source: '/', has, destination: publicUrl, permanent: true },
    { source: '/:path*', has, destination: `${publicUrl}/:path*`, permanent: true },
  ]);
});
