# Audio trim startup: runtime evidence

Measured 2026-10-27 (local time). Actual built renderer, native React timeline, project store, trim planner, waveform decoder and WebGL preview. Automated headless replay; no desktop window, OS input automation or existing user profile/project.

## Reproduction and measurements

- Edge/Chromium 156.0.4314.50; 1440 × 900, DPR 1, page visible, normal motion settings. Actual GPU: ANGLE / Intel UHD Graphics / Direct3D11. GPU acceleration was not disabled.
- Fresh native 1920 × 1080, 30 FPS project. Deterministic 24-second, 48 kHz mono PCM16 WAV decoded through the application's waveform code; 24,055 envelope peaks. Clip initially trimmed to 6 seconds. One audio clip per track; one shared asset in the 100-track case.
- Three 2.6-second trim gestures per fresh browser/profile, at 80 screen pixels/second. First gesture is cold with respect to trim preparation; fonts and actual waveform decode finish before measurement. This does not measure cold file import/decode.
- Native trim handles receive scripted DOM PointerEvents, including the existing window gesture/RAF handlers. Pointer capture rejection for synthetic events is handled by the app. This is not OS input or physical pointer-to-display latency.
- RAF frame intervals measure **timeline UI cadence**, not the project's 30 FPS export setting or physical monitor presentation. Ghost widths independently measure whether the clip actually responds. Frame quantization means fewer width changes than RAF callbacks at this pointer speed.
- Compare the first 500 ms with 700–2,400 ms of the same gesture. Observe long tasks, long animation frames, real waveform canvas presence, initial width response and inclusive helper spans. Trace runs additionally record Chromium style/layout/paint work. Nested span/trace totals must not be added together as independent CPU work.

## Findings

| Case | First width response, 3 runs (ms) | UI FPS, first 500 ms | Frames >25 ms, first 500 ms |
| --- | --- | --- | --- |
| Before: 1 track, snap + waveform | 200.0 / 196.9 / 197.8 | 60.04–60.05 | 0 / 0 / 0 |
| Before: Shift bypass, waveform | 65.6 / 47.6 / 51.6 | 60.03–60.05 | 0 / 0 / 0 |
| Before: snap, preview waveform suppressed | 200.2 / 197.5 / 203.9 | 60.03–60.06 | 0 / 0 / 0 |
| Before: 100 tracks, snap + waveform | 200.0 / 199.0 / 197.8 | 57.98 | 1 / 1 / 1 |
| Final: 100 tracks, snap + waveform, cancel | 53.7 / 42.3 / 49.5 | 60.03–60.05 | 0 / 0 / 0 |
| Final: 100 tracks, snap + waveform, commit | 53.3 / 37.3 / 51.8 | 60.04–60.05 | 0 / 0 / 0 |
| Final: trim-in at time zero, commit | 54.4 / 43.6 / 46.5 | 60.04–60.06 | 0 / 0 / 0 |

### Initial snap alignment

The static snap candidates included the selected clip's original edited edge. Capturing within 14 pixels held that edge stationary until the pointer left the radius: 175 ms at 80 px/s, plus scripted/gesture scheduling. Doubling pointer speed shortened the observed wait to about 95–118 ms. Suppressing waveform preview did not remove the wait.

Trim now ignores targets already aligned with each edited edge until the raw displacement first leaves the 14-pixel radius. Returning captures normally. Other targets, nearest-target/tie ordering, live playhead/end targets, Shift bypass, frame alignment and move gestures retain their normal behavior. Departure state belongs to the gesture, survives drag-cache rebuilding and advances while Shift is held.

### Inherited body cursor

On the first move, trim assigned `document.body.style.cursor`. On 100 tracks, Chromium's largest `UpdateLayoutTree` event was **39.147 / 37.275 / 38.243 ms**. The snap arithmetic itself was well below one millisecond.

An A/B that set the same body cursor before the measured gesture reduced the largest style update to **0.296 / 0.196 / 0.193 ms**, with no initial frame over 25 ms. That isolates the inherited cursor invalidation from snapping and waveform drawing. Removing the global cursor writes from clip drag start/end produced **0.299 / 0.218 / 0.245 ms** in the final trace. Existing trim-handle cursor classes remain.

## Correctness and remaining limits

- Final cancel runs preserve clip points `[0,6]`; previews and dragging markers disappear after release.
- Final commit runs reach `[0,9.166666666666666]` for trim-out and `[3.1666666666666665,6]` for trim-in. Native Undo restores `[0,6]`. Commit and Undo in the final 100-track run execute in separate tasks, 250 ms apart.
- Waveform canvases exist in all sampled drag frames after the initial preview callback (155/156 or 156/157). No preview waveform suppression in final runs. Continued dragging stays around 60.05 UI FPS in these cases.
- Extracted-source checks also pass: 12,000 snapping-oracle comparisons, initial departure/return, Shift departure, time zero, adjacent targets, cached geometry/planning and no body-cursor writes in clip move/release callbacks.
- **100-track commit/Undo still creates 117–149 ms long tasks outside the measured drag interval.** Native transaction/history and ensuing full project UI updates were not optimized by this change. Sustained 60 FPS during every editor operation is not established.
- This is a controlled audio reproduction, not the user's saved project. Electron-specific behavior, trusted hardware pointer capture/cursor appearance, audio-device playback latency, heavy video/effects and other GPUs are not covered. The results do not guarantee a fixed FPS for arbitrary projects.

## Reproduce

Build the separate MOD first, then run:

```powershell
node tools/bench-timeline-runtime.cjs
# Substitute the loopback port printed above. Run cases sequentially.
node tools/bench-timeline-headless.cjs 'http://127.0.0.1:PORT/?suite=run&label=recheck&tracks=100' --trace
node tools/bench-timeline-headless.cjs 'http://127.0.0.1:PORT/?suite=run&label=commit&tracks=100&commit=on'
```

The headless runner closes its owned browser and removes only its freshly created temporary profile. Stop the fixture server after testing. No dependency installation is required. Reports are under `provenance/timeline-runtime`; `latest-*.json` retains frame/event/helper samples, `trace-*.json` retains focused trace summaries. Browser startup/CDP may require the sandbox's process permission; no visible window is requested.

Before ASAR: `D688D3C8505E1BCCEFEA2852DD7A3615B992DAFCD81B4B6FAFD1B592406DDC13`.
Final ASAR: `01C8140A31B65F73E0C021FA938FCA4410F8302103FDF8FC4BAC83E25A9F7520`; 16,578 packaged files verified. The installed application outside this workspace was not modified.

REA controlled replay evidence: baseline `ev_78de8551ce9c37074d4d80c740baf55023be3f2442a4c745e5a232de276b03bd`; Shift `ev_b0af68e39c2016d42aa9e78654dc4e40e1396a9db643efcbaa3089ae4627b502`; waveform control `ev_7a23f70f4f8a4f786f26e3fc61e866558070f89931989f7d7ebf5ba96478d4ee`; 100 tracks before `ev_72aa89d759836a2d5acc028bbec5a4f3d06c4d8145f2a486531f92cb03bc4085`. Final trace/commit reports were generated by the standalone headless CDP runner above; they are not REA evidence IDs.
