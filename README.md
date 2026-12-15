# Trim Trailing Whitespace for Orca

![A pixel otter sweeping away stray spaces in the LutraDen workshop](images/cover.webp)

Remove spaces and tabs at the end of every line when you explicitly save a text file in Orca. One installation covers all projects.

**Markdown users** — saving also removes the two trailing spaces used for hard line breaks. Disable the plugin before saving files that rely on those spaces. There are no file exclusions.

## Install

Requires Orca 1.4.248 or later. Run this in a terminal with the Orca CLI installed.

```sh
orca plugin install LutraDen/orca-trim-trailing-whitespace@v0.1.1
```

Orca asks for approval because the plugin runs a Node.js worker with your user account’s permissions. Review [the worker](src/worker.ts) and the permissions, then run the approval command Orca prints if you trust the release. The worker only transforms the text Orca passes to it. It makes no network requests and writes no files itself.

If you already use a local copy, disable it first under **Settings → Plugins**. You can also disable the published plugin there at any time.

## Try it

![Illustration of a Python function before and after saving. Highlighted trailing spaces and tabs disappear while indentation and blank lines remain.](images/before-after.png)

In a scratch file, type the left column and press **⌘S** on macOS or **Ctrl+S** on Windows or Linux. Each dot below represents a space.

| Before | After |
| --- | --- |
| `··return value··` | `··return value` |
| `a··b··` | `a··b` |

The plugin preserves indentation on nonempty lines, spacing between words, blank lines, and the original line endings. A whitespace-only line becomes empty. It leaves the presence or absence of a final newline alone.

The hook runs on explicit saves, including lines you did not edit. Auto Save does not trigger it. Orca can continue saving if the worker fails.

## Verify locally

```sh
orca plugin validate .
orca plugin test .
```

## Security and privacy

On each explicit save, Orca gives the worker the entire text buffer, which can include secrets, along with file and workspace metadata. The [worker](src/worker.ts) uses only the text and returns the event to Orca with the trimmed text. It does not log, store or transmit the contents, run shell commands, or collect analytics.

The [manifest](orca-plugin.json) requests no additional Orca capabilities. The trusted worker still runs with your operating system permissions. Review changes before approving updates. Disable it before editing files where trailing whitespace is significant, including fixed-width records and literal strings.

To report a security issue, use GitHub’s private vulnerability reporting option if available. Keep credentials and private file contents out of public issues.

## License

[MIT](LICENSE) © 2026 [LutraPix](https://github.com/LutraPix)
