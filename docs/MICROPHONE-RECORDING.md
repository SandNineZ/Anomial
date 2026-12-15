# Timeline microphone recording

- Project Tree, Parent/Stencil, Simulation/Bake, New Track and Record share 28 px outlined square buttons with 4 px gaps and 16 px icons. The divider uses the button border color. Record's center circle is filled even while idle; only its icon turns red during countdown/capture.
- The regular recording menu shows Audio Input, Countdown, Open Recording Files... and Cancel/Start actions. The file button opens the temporary/recovery WAV folder. Recovery controls and errors appear only when needed; explanatory paragraphs remain removed.
- First use opens an app-style input selector. The selected device ID is remembered locally. Right-click Record to reopen it. A missing device returns to selection; it never silently switches a specifically chosen input.
- The menu includes Countdown: 0–60 seconds, remembered locally, default 3 seconds. Zero starts immediately. Countdown displays the remaining number in the button and fills a progress ring; click again to cancel without creating a take. Capture starts only after the countdown completes.
- Recording starts at the frame-aligned playhead; click the red Record button again to finish. The playhead and viewport advance with the capture clock.
- The focused unlocked empty/audio track receives the take. A visual/locked destination uses a new audio track. No existing project media changes during capture. The final insertion uses the captured Overwrite/Insert mode and the existing track/splitting helpers. Locked/changed destinations fall back to a fresh track.
- An AudioWorklet captures mono PCM at the device context sample rate, without monitoring or browser echo/noise/gain processing. It sends 2048-sample chunks. Live peaks use 100 bins/second; canvas drawing is restricted to the visible timeline width and skips unchanged data.
- PCM chunks stream over IPC into a native WAV in the profile's `Recordings` folder. Writes are ordered and use periodic data sync (250 ms), with a full sync at Stop. A separate synced JSON journal records the project/composition/track/start/sample rate before capture begins. The renderer retains peaks and a short write queue, not the full PCM take. Slow storage ends capture when the queue exceeds five seconds; storage errors preserve the written prefix and notify the user.
- The live clip is transient. Stop flushes the partial buffer, closes the stream/context, drains writes and imports the completed WAV through the native media store. The stored Blob is read back and its size checked before insertion. Asset + track + clip + overlap edits commit in one native history transaction. The native project session is persisted before temporary-file cleanup.
- New recording assets have `modMicrophoneRecording: true` and no external `filePath`. Project files embed their audio; the generic 48 MB linked-media embedding budget does not reject larger recordings. Missing recorded media fails project saving explicitly. Playback, trimming, fades, effects, undo/redo and export use the native embedded asset.
- Native close/save/open commands finish capture first. Failed insertion retains the WAV on disk, with Retry and Save WAV controls. Export is refused while a take is unfinished.
- On startup/menu open, uninserted recordings are listed for recovery. WAV headers are repaired from physical file length, dropping any incomplete final sample. Renderer crashes/reloads close outstanding handles in the main process; a main-process crash is recovered on the next run. Restore uses the original composition when it belongs to the current project; otherwise a new track at the current playhead. Save WAV exposes a separate copy of the source file.
- Successful insertion and project-session persistence remove the temporary WAV and its JSON journal. Cleanup failures notify the user and leave a cleanup marker for retry on startup. Interrupted/failed/uninserted takes remain recoverable. Explicit Save WAV copies are synced before originals can be removed; saving over the temporary file itself is rejected.
- Older recordings made with external source-file references are not blindly purged: existing saved projects may still reference those files. New successful takes do not accumulate backup WAVs.

## Limits and checks

- Temporary WAV storage costs about 5.8 MB/minute at 48 kHz mono during capture. Final import may load the completed file into RAM; after finalization the durable copy is in the native project media store and saved project files, with no extra WAV backup. Large embedded recordings increase project size and save-time memory use.
- A failure preserves written audio, not samples still in the worklet/IPC queue. Power/storage failure can also lose the most recent unsynced writes. Recovery cannot reconstruct audio never written to disk.
- WAV uses the standard 32-bit size fields; capture finishes before that limit. No proxies, dependencies or generated playback cache were added.
- `node tools/self-check-microphone.cjs` checks PCM conversion/flush, countdown math, continuous writes, stale/torn WAV recovery, cleanup/retry, separately saved copy retention, embedded-project audio round-trip after deleting the WAV, large-recording routing, missing-media failure and IPC validation. It also force-terminates a separate Node writer before Finish and verifies every recovered sample. It does not access a microphone or kill the real app.
- Physical input, Windows privacy permission, device latency and audible results require an actual recording on the target setup. These are not established by source validation or the self-check.

## Sources

- `module-76535--Editor.js`: controller, worklet, device dialog, live waveform and toolbar/track integration.
- `module-62749_64453_78502--beginHistoryGesture-decomposeSpaceMatr.js`: `insertRecordedAudio`, shared track/history transaction.
- `module-8499_16791--isCommandAvailable-registerCommand.js`: native command/close and unload guards.
- `module-71998--ExportDialog.js`: unfinished-take export guard.
- `413_6ho4-e2ke.css`: toolbar and transient recording clip styles.
- `src/electron/main.js` / `preload.js`: disk recording, journal, recovery and save/reveal IPC.
