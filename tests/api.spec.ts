import { expect, test } from '../fixtures/test.fixture';

test('GET returns a post', { tag: '@smoke' }, async ({ request }) => {
  const response = await request.get('/posts/1');
  expect(response.status()).toBe(200);
  expect(await response.json()).toMatchObject({ id: 1, userId: 1 });
});

test('POST creates a post', async ({ request }) => {
  const newPost = { userId: 1, title: 'Sample post', body: 'Created by Playwright' };
  const response = await request.post('/posts', { data: newPost });
  expect(response.status()).toBe(201);
  expect(await response.json()).toMatchObject(newPost);
});
