# Media import: reduced work and runtime evidence

2026-10-28, America/Sao_Paulo. Changes are in the editable MOD only.

## Changes

- A file's fingerprint and ordinary metadata probe run concurrently. The fingerprint algorithm and duplicate detection keys are unchanged.
- After IndexedDB confirms the original Blob write, import creates its object URL from that same Blob. It no longer reads the just-written Blob back from IndexedDB. This covers ordinary files, animated-image conversion, image sequences and replacement. No proxy, transcoded import cache or new dependency was added.
- Metadata-only audio/video elements remove their source after the probe, releasing decoder/network resources. Temporary metadata URLs still close on success and failure.
- Audio analysis shares the pending Promise for an asset. It no longer polls a pending decode at 100 ms intervals. Jobs released with the document cannot publish stale results.
- Analysis uses one decoder at a time. A two-decoder experiment finished batches sooner but produced larger completion stalls; the final version favors responsiveness and lower concurrent PCM allocation.
- Mono PCM is reused without another full-size copy. Multichannel averaging and peak extraction retain the previous arithmetic and normalization. Analysis yields after approximately 3 ms of work, checking at bounded intervals; this is cooperative scheduling, not a guaranteed hard frame deadline.
- Peak extraction completes before publication. Reading `getWaveformPeaks` no longer scans the entire PCM synchronously during waveform painting/React layout effects. Spectrum and analysis consumers retain the full mono PCM and original analysis sample rate.
- Ready notifications identify the asset. Unrelated ordinary clip waveforms and the source viewer ignore them. Precomp waveforms retain their broader invalidation because they may contain the changed audio. Legacy envelope notifications remain compatible.
- Ordinary waveforms subscribe to their own asset, rather than every asset/composition in the project. Adding another file does not repaint existing waveforms. Precomp rendering still follows its nested compositions/assets.
- File drops and asset-only drops into the custom timeline use one native project/history transaction. Header drops preserve separate tracks and insertion order. Native Insert/Overwrite helpers, collision/lock/link checks, clip creation, frame quantization, naming, solo behavior and final document normalization remain in use. Precomp/mixed composition-reference flows retain their existing path.
- Timeline rows no longer subscribe to the global document revision in addition to their actual layer/selection/property dependencies.
- Hidden Parent/Stencil columns do not build unused candidate lists. Parent traversal uses an index; immutable matte candidate checks share an index. Mutable/draft arrays rebuild it, preserving cycle validation during edits. This removes repeated map construction and linear parent searches from row rendering.

## Actual renderer measurements

Headless Edge/Chromium 156, Intel UHD Graphics via ANGLE/Direct3D11, viewport 1440 × 900, DPR 1. Actual compiled renderer, React, native project store, IndexedDB, file metadata, WAV decoding and custom timeline drop handlers. Fresh temporary profile per case; no desktop window, OS mouse automation or saved user project.

The audio fixture is a 180-second, 48 kHz mono PCM16 WAV (17,280,044 bytes), generated in memory. The base project has 100 audio tracks, one shared existing asset and 30 FPS composition settings. Batch cases import four separately named files with the same deterministic content; their fingerprints remain identical. Input fixtures are prepared before measurement. Import runs use no CPU tracing for the comparison below.

| Metric | Before | Final |
| --- | ---: | ---: |
| One audio: clips observed after Drop | 679 ms | 245 ms |
| One audio: peaks available | 1,203 ms | 722 ms |
| One audio: waveform paint calls | 202 | 2 |
| Four audios: project updates | 12 | 1 |
| Four audios: clips observed after Drop | 818 ms | 737 ms |
| Four audios: all peaks available | 2,019 ms | 2,220 ms |
| Four audios: waveform paint calls | 505 | 2 |
| Four audios: completion UI FPS | 34.31 | 58.37 |
| Four audios: largest completion frame | 199.9 ms | 33.2 ms |
| Four audios: whole import UI FPS | 34.94 | 54.65 |

Completion means the interval from 100 ms before all peaks become available through 500 ms afterward. RAF intervals measure timeline UI cadence, not 30 FPS video export or physical display presentation. Clip observation is sampled from the real project after the event loop can respond; it is not a hardware input-to-display latency measurement. Individual runs vary with scheduling, storage and GC; these are controlled before/after observations, not statistical guarantees.

The tradeoff is explicit: serial decode took about 10% longer to finish all four waveforms in this run, while avoiding the large completion stalls. The two-decoder control completed peaks in 1,524 ms but recorded a 99.7 ms completion frame and 46.72 completion FPS; another Stencil run reached 66.6 ms. This faster configuration was discarded.

CPU profiling identified the previous matte-map rebuild and parent traversal among the largest JavaScript costs while adding clips. On the intermediate four-file build, matte checks had about 86.8 ms of sampled self time and the row's parent traversal about 35.8 ms. These are sampling estimates; native/idle time is separate, and nested trace durations must not be summed as independent work.

## Correctness checks

- `node tools/self-check-media-import.cjs`: bit-identical PCM and normalized peaks for mono, stereo and six-channel samples; no input mutation; mono storage reuse; cooperative yielding; bounded/duplicate/released/failed jobs; durable-write ordering; no URL on write failure; immutable matte index reuse and fresh mutable checks.
- `node tools/self-check-timeline.cjs`: existing timeline checks plus atomic insertion, media-type/track locks, stale destination, invalid duration, native Insert shifting, overwrite, asset reuse, separate header tracks/order and a real installed Immer draft. Returned IDs remain usable after the draft closes.
- Runtime: one native Undo restores the original clip and asset counts after each final audio, PNG and MP4 import. Parent and Stencil audio batches both use one project update. PNG dimensions are 64 × 64; MP4 dimensions 64 × 64, duration 1 second and metadata FPS 12.
- Final small visual fixture cases: PNG clip observed at 57.8 ms, roughly 60.06 UI FPS; MP4 at 99.4 ms, roughly 58.85 UI FPS. They are correctness probes, not evidence about large/high-resolution video performance. The MP4 fixture is generated with the already-installed FFmpeg only by the benchmark server; the application does not gain an FFmpeg dependency.
- Regression replay: actual audio trim with waveform, snap, commit and Undo on 100 tracks. First 500 ms stayed around 60 FPS; one-to-three isolated 33 ms frames occurred in later intervals. No claim of universally drop-free editing.

## Remaining limits

The final 100-track audio cases still contain **86–101 ms long tasks during the initial insertion**. Total import is not a sustained 60 FPS operation. Native metadata/decode, React reconciliation, layout/paint, fingerprinting, storage and GC still cost time. Undo is verified for correctness outside the import measurement window.

No saved user project, physical audio device, Electron-specific file IPC, full codec matrix, EXR/animated-image/sequences or heavy video/effects were exercised end to end here. Their existing paths remain, but build/source checks do not establish runtime performance for them. Large batch completion can take longer under the bounded decode queue. Existing full-PCM retention for spectrum analysis remains; no additional long-lived decoded-audio cache was introduced.

## Reproduce and retained reports

```powershell
node tools/bench-timeline-runtime.cjs
# Use its printed loopback port; run scenarios sequentially.
node tools/bench-timeline-headless.cjs 'http://127.0.0.1:PORT/?suite=import&label=recheck&tracks=100&seconds=180&count=4&undo=on'
```

The runner closes its browser and removes its own temporary profile. The fixture server must be stopped afterward. Benchmark wrappers and fixture exports exist only in responses served by that server; they are absent from the packaged application.

Focused reports: `provenance/timeline-runtime/trace-import-before-one.json`, `trace-import-before-four.json`, `trace-import-batch-profile.json`, `trace-import-final-four.json` (discarded parallel-decode control), `trace-import-serial-one.json`, `trace-import-serial-four.json`, `trace-import-serial-matte.json`, `trace-import-serial-image.json`, `trace-import-serial-video.json`, `trace-import-regression-trim.json`. Corresponding `latest-*.json` files retain frame and helper samples.

Final ASAR SHA256: `64C20901F83C002313BC810C8314F1292253201EDC0E662D8D498290054B383E`; 16,578 files verified. The installed application outside the workspace was not modified.
