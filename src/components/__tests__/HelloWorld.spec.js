import { expect, test } from 'vite-plus/test'
import { render } from 'vitest-browser-vue'
import HelloWorld from '../HelloWorld.vue'

test('renders msg prop as h1', async () => {
  const { getByRole } = render(HelloWorld, { props: { msg: 'Hello Vitest' } })
  await expect.element(getByRole('heading', { level: 1 })).toHaveTextContent('Hello Vitest')
})

test('counter button starts at 0', async () => {
  const { getByRole } = render(HelloWorld, { props: { msg: 'Test' } })
  await expect.element(getByRole('button')).toHaveTextContent('count is 0')
})

test('counter increments on click', async () => {
  const { getByRole } = render(HelloWorld, { props: { msg: 'Test' } })
  const button = getByRole('button')

  await button.click()
  await expect.element(button).toHaveTextContent('count is 1')

  await button.click()
  await expect.element(button).toHaveTextContent('count is 2')

  await button.click()
  await expect.element(button).toHaveTextContent('count is 3')
})
