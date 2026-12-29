import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

const page = readFileSync('index.html', 'utf8');

// The publish page lists the classes and creates the assignment from the browser.
it('lets the publish page reach the Classroom API', () => {
  const connect = /connect-src ([^;"]*)/.exec(page)?.[1] ?? '';
  expect(connect.split(' ')).toContain('https://classroom.googleapis.com');
});
