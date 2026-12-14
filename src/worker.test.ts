import { assert, mountWorker, test } from 'orca/testing'
import * as main from './worker'

test('trim only trailing spaces and tabs, keeping line endings and indentation', async () => {
  const worker = await mountWorker(main)
  const event = { workspaceId: null, path: '/sample.md', text: '  a b  \r\n \t\n\tc\t ' }
  assert.deepEqual(await worker.hooks.fire('editor.save.before', event), {
    kind: 'continue', event: { ...event, text: '  a b\r\n\n\tc' }
  })
  await worker.deactivate()
})

test('keeps final newline, blank lines, and nonbreaking spaces', async () => {
  const worker = await mountWorker(main)
  const event = { workspaceId: null, path: '/sample.txt', text: 'a  b\u00a0 \n\n' }
  const expected = { ...event, text: 'a  b\u00a0\n\n' }
  for (const input of [event, expected]) {
    assert.deepEqual(await worker.hooks.fire('editor.save.before', input), {
      kind: 'continue', event: expected
    })
  }
  await worker.deactivate()
})
