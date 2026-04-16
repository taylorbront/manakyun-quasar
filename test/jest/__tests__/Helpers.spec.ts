import { expect, it, jest, test } from '@jest/globals'
import { installQuasarPlugin } from '@quasar/quasar-app-extension-testing-unit-jest'
// import { mount, shallowMount } from '@vue/test-utils'
// import { useFakeTimers } from '@vue/test-utils'
import { minDelay } from '../../../src/helpers/helpers'

// Specify here Quasar config you'll need to test your component
installQuasarPlugin()

jest.useFakeTimers()
const testResult = 32
const spy = jest.fn()
const somePromise = new Promise<number>((resolve) => {
  setTimeout(() => {
    resolve(testResult)
  }, 1000)
})
const delayedPromise: Promise<number> = minDelay(somePromise, 2000)

test('should not resolve until timeout has elapsed', async () => {
  delayedPromise.then(spy) // <= resolve after 100ms

  jest.advanceTimersByTime(200) // <= advance less than 100ms
  await Promise.resolve() // let any pending callbacks in PromiseJobs run
  expect(spy).not.toHaveBeenCalled() // SUCCESS

  jest.advanceTimersByTime(1200) // <= advance less than 100ms
  await Promise.resolve() // let any pending callbacks in PromiseJobs run
  expect(spy).not.toHaveBeenCalled() // SUCCESS

  jest.advanceTimersByTime(3000) // <= advance the rest of the time
  await Promise.resolve() // let any pending callbacks in PromiseJobs run
  expect(spy).toHaveBeenCalled() // SUCCESS
})
