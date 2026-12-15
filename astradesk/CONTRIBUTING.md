# Contributing to AstraDesk

If a click lands a few pixels off on your display or AstraDesk cuts you off mid-sentence, I’d like to hear about it. A [bug report](https://github.com/anilkumara9/astradesk/issues/new?template=bug.yml) with a command I can try is a good place to start.

## Run a local copy

Fork the repository, clone your fork and run these commands with Node.js 24 and npm.

```sh
npm ci
npm run check
npm run smoke
npm start
```

The smoke test opens real windows in an isolated profile. It uses a simulated screen and makes no model calls. Run it in a graphical session or use `xvfb-run -a npm run smoke` on a Linux CI host.

Two optional tests contact providers. `npm run test:chatgpt` sends a fixed question and the bundled icon through your signed-in Codex account and uses some of your allowance. The [Gemini Live test](docs/latency.md#run-it-yourself) sends a changing test image, simulates desktop actions and may incur API charges.

## Find your way around

| Area | Start here |
| --- | --- |
| Command recognition, tool contract and batch validation | [commands.js](app/commands.js) |
| Window lifecycle, interruption and action execution | [main.js](app/main.js) |
| Desktop drivers | [native.js](app/native.js) and [linux.js](app/linux.js) |
| Renderer and trusted bridge | [bar.js](app/bar.js) and [preload.js](app/preload.js) |
| Audio and speech boundaries | [audio.js](app/audio.js) and [speech.js](app/speech.js) |
| Model sessions | [gemini.js](app/gemini.js), [gemini-wire.js](app/gemini-wire.js), [codex.js](app/codex.js), [realtime.js](app/realtime.js), [local-vision.js](app/local-vision.js), [minicpm.js](app/minicpm.js) and [openrouter.js](app/openrouter.js) |
| Setup and provider selection | [setup.js](app/setup.js), [providers.js](app/providers.js) and [permissions.js](app/permissions.js) |
| Icons and banner | Edit the SVG files, then run `npm run assets` |

## Before opening a pull request

- Describe what changed, which OS you tried it on and what you couldn’t test. Call out new dependencies, permissions and network destinations.
- Keep built-in commands independent of the model. If you measured a speedup, include the machine, sample count, timing boundaries and whether the app or model connection was already running.
- Validate the whole batch before acting on the desktop. Check for cancellation after asynchronous work. Never pass a model-generated command to a shell.
- Keep credentials in the main process. Use synthetic images, simulated connections and harmless sample text in tests.
- Run `npx prettier --write app scripts test package.json` and `npm run check`. For packaging changes, also run `npm run pack` and inspect the unpacked app.

## Update the screenshots and artwork

Run `npm run screenshots` in a graphical session to capture the README gallery. It uses sample data and captures only AstraDesk’s own windows. Run `npm run demo-previews` to rebuild both README play buttons from the clean video posters. Set the durations in [the preview script](scripts/demo-previews.js) when replacing a demo. Edit the SVG sources and run `npm run assets` to regenerate the artwork, including the [social card](docs/social.png). On your fork, upload the card under **Settings → General → Social preview**.

## Update the engineering post

Edit the [article](docs/inside-astradesk/README.md) and run `npm run post` to rebuild its GitHub Pages copy and charts. The interactive figure reads the [recorded points](docs/benchmarks/README.md) at build time. Check the medians and targets offline with `npm run results`. For a new benchmark, save the original responses and record any scoring corrections separately.

## Package a build

Run `npm run dist -- --publish never` on the OS and architecture you’re targeting. For Linux x64, you can use `npm run dist:linux`. Building on the target OS lets npm install the correct optional Koffi binary. The packaging check flags unexpected top-level files and missing native binaries on macOS and Windows.

For release checks, use `npm run verify:mac -- path/to/AstraDesk.zip` on a Mac. The [Windows workflow](.github/workflows/verify-downloads.yml) checks the signer, installs Setup, compares the files with the portable ZIP and uninstalls on a clean runner. Forks should set their own publisher in that workflow.

To publish updates, attach the final packages and the matching platform metadata (`latest-mac.yml`, `latest-linux.yml` or `latest.yml`) to the same stable `vX.Y.Z` release. Check filenames, sizes and SHA-512 digests against the final files after signing, notarization and stapling. Update the download links in the main and translated READMEs together.

Keep signing credentials out of the repository. For a fork, change the app ID, branding, publisher and update destinations in [package.json](package.json) and [app/updates.js](app/updates.js) before distributing builds.

Contributions are accepted under the [MIT license](LICENSE).
