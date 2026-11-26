import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import Fastify from 'fastify';
import { describe, expect, it } from 'vitest';
import { makeWebHandler } from '../src/web.js';

function site(name: string): string {
  const dir = mkdtempSync(path.join(tmpdir(), `purrpose-${name}-`));
  mkdirSync(path.join(dir, 'media'), { recursive: true });
  writeFileSync(path.join(dir, 'index.html'), `<html>${name}</html>`);
  writeFileSync(path.join(dir, 'nazi.html'), `<html>${name} nazi</html>`);
  writeFileSync(path.join(dir, 'media', 'clip.mp4'), Buffer.from('0123456789'));
  return dir;
}

describe('serving the app and the landing', () => {
  const serve = makeWebHandler(site('app'), { dir: site('landing'), hosts: ['purrpose.ir', 'www.purrpose.ir'] });
  const app = Fastify();
  app.setNotFoundHandler(async (req, reply) => {
    if (!(await serve(req, reply))) await reply.code(404).send();
  });

  it('sends www to the bare domain, keeps the landing indexable and the app out of search', async () => {
    const www = await app.inject({ url: '/?a=1', headers: { host: 'www.purrpose.ir' } });
    expect(www.statusCode).toBe(301);
    expect(www.headers.location).toBe('https://purrpose.ir/?a=1');

    const landing = await app.inject({ url: '/', headers: { host: 'purrpose.ir' } });
    expect(landing.body).toContain('landing');
    expect(landing.headers['x-robots-tag']).toBeUndefined();

    const pact = await app.inject({ url: '/commitment/abc', headers: { host: 'app.purrpose.ir' } });
    expect(pact.body).toContain('app');
    expect(pact.headers['x-robots-tag']).toBe('noindex, nofollow');
  });

  it('serves clean page addresses and videos in byte ranges (iPhones need them)', async () => {
    const page = await app.inject({ url: '/nazi', headers: { host: 'purrpose.ir' } });
    expect(page.body).toContain('landing nazi');

    const part = await app.inject({ url: '/media/clip.mp4', headers: { host: 'purrpose.ir', range: 'bytes=2-5' } });
    expect(part.statusCode).toBe(206);
    expect(part.body).toBe('2345');
    expect(part.headers['content-range']).toBe('bytes 2-5/10');
    expect(part.headers['content-type']).toBe('video/mp4');

    const whole = await app.inject({ url: '/media/clip.mp4', headers: { host: 'purrpose.ir' } });
    expect(whole.statusCode).toBe(200);
    expect(whole.body).toBe('0123456789');
    expect(whole.headers['accept-ranges']).toBe('bytes');

    const bad = await app.inject({ url: '/media/clip.mp4', headers: { host: 'purrpose.ir', range: 'bytes=20-30' } });
    expect(bad.statusCode).toBe(416);
  });
});
