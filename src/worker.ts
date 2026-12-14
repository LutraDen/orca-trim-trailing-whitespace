import type { OrcaWorkerApi } from 'orca/worker'

export default function activate(orca: OrcaWorkerApi): void {
  orca.hooks.on('editor.save.before', (event, next) => {
    const text = event.text.replace(/[ \t]+/g, (spaces, offset) => {
      const after = offset + spaces.length
      return after === event.text.length || /[\r\n]/.test(event.text[after]) ? '' : spaces
    })
    return next({ ...event, text })
  })
}
