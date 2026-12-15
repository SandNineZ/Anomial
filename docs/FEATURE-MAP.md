# Mapa de funcionalidades

Nomes de exports observados; rótulos funcionais baseados no código e no histórico do MOD. Variáveis minificadas preservadas. As linhas abaixo pertencem aos módulos recuperados.

Preview: cache combinado GPU/RAM com transferências assíncronas limitadas, LRU, reaproveitamento de buffers e recuperação de falhas de alocação em resolução reduzida. [Comportamento, limites e verificações](PREVIEW-EXPORT-SYNC.md).

| Área | Fonte |
|---|---|
| Painel principal, timeline e propriedades | [module-76535--Editor.js](../src/modules/2mb3uhak2l-1d/module-76535--Editor.js) |
| Estado do projeto, undo, efeitos e avaliação | [module-62749_64453_78502--beginHistoryGesture-decomposeSpaceMatr.js](../src/modules/373tl56ksg-q9/module-62749_64453_78502--beginHistoryGesture-decomposeSpaceMatr.js) |
| Composição GPU e renderização | [module-7128--Renderer.js](../src/modules/2murlons8pp8y/module-7128--Renderer.js) |
| Leitura e decodificação de vídeo | [module-47944--VideoSourceManager-drawableSize.js](../src/modules/06p0_d4hxsrbh/module-47944--VideoSourceManager-drawableSize.js) |
| Reprodução e mixagem de áudio | [module-28917--AudioMixer-BASS_HZ.js](../src/modules/2murlons8pp8y/module-28917--AudioMixer-BASS_HZ.js) |
| Exportação | [module-71998--ExportDialog.js](../src/modules/0qkrqj1snogm5/module-71998--ExportDialog.js) |
| Janela Rigid Bodies / Bake | [module-19831--RigidBodyWindow.js](../src/modules/3sop09sshkzn8/module-19831--RigidBodyWindow.js) |
| Puppet mesh / cache geométrico | [module-9900_30340_42506--ProgramCache-ImageSourceCache.js](../src/modules/2murlons8pp8y/module-9900_30340_42506--ProgramCache-ImageSourceCache.js) |
| EXR / leitura paralela | [module-83957_76958--EXR_WORKER_POOL_SIZE-decodeExrOffThrea.js](../src/modules/0fbmk5ib9ynm1/module-83957_76958--EXR_WORKER_POOL_SIZE-decodeExrOffThrea.js) |

## Pontos de entrada do Editor

- Snapping da timeline: `modTimelineSnap`, linha 224.
- Configurações visuais: `ModWorkspaceSettings`, linha 1962.
- Configurações de timeline: `ModWorkflowSettings`, linha 1708.
- Perfil de playback: `ModPlaybackSettings`, linha 1894.
- Controle adaptativo: `ModPlaybackController`, linha 1728.
- Cache GPU de frames: `ru`, linha 4917.
- Campos / botão de keyframe: `df`, linha 17175.
- Keyframes nas faixas: `cq`, linha 22222.
- Graph editor: `uI`, linha 25080.
- Agulha: `uR`, linha 27869.
- Timeline: `uD`, linha 28038.
- Motor de preview / relógio: `mH`, linha 37624.

## Tracks / copiar / colar / overwrite

- `modTimelinePreviewEnd`, linha 26156.
- `modTimelinePlaybackRange`, linha 26174.
- `modClipboardTracks`, linha 26209.
- `modClipboardFocus`, linha 26224.
- `modClipboardPlan`, linha 26230.
- `modClipboardInsert`, linha 26299.
- `modTrackNumber`, linha 26413.
- `modNextProjectTrackName`, linha 26425.
- `modRefreshTrackNames`, linha 26435.
- `modTrackOf`, linha 26495.
- `modEnsureTracks`, linha 26686.
- `modTrackReorderPlan`, linha 26701.
- `modOrderTrackClips`, linha 26712.
- `modOverwriteClips`, linha 26754.

## Processo Electron

- `src/electron/main.js`: janela, protocolo local, arquivos e IPC.
- `src/electron/preload.js`: API exposta ao renderer.
- `src/electron/config.js`: configuração nativa.
- `src/out/`: HTML, CSS, imagens e bootstraps preservados.

## Dependências e análise

- `provenance/sbom/`: SBOM e comparação de versões.
- `provenance/rea-fuses.json`: executável admite app fora do ASAR; nenhum fuse alterado.
- `provenance/rea-entrypoints-summary.json`: análise estática focada, com limites e referências de Evidence.
- `provenance/rea-partial-summary.json`: resultado preservado da análise ampla interrompida.
- `provenance/recovery-manifest.json`: factories, aliases, export groups, imports candidatos, ranges e hashes.

Esta recuperação não demonstra funcionamento dos efeitos nem substitui observação de runtime.

## Gravação por microfone

Toolbar, escolha de entrada, bloco/waveform ao vivo e inserção atômica: [MICROPHONE-RECORDING.md](MICROPHONE-RECORDING.md).

## Masking

Aba de máscaras, biblioteca vetorial do projeto, editor Bézier, seleção por cor em worker e bake de paths: [MASKING.md](MASKING.md).

## Interação da timeline

Edição durante playback, duração padrão de imagens, prévia de arraste, novas tracks por drop, seleção de tracks vazias e cores individuais: [TIMELINE-INTERACTION.md](TIMELINE-INTERACTION.md).

Importação, análise de áudio, waveforms e inserção em lote: [MEDIA-IMPORT.md](MEDIA-IMPORT.md).
