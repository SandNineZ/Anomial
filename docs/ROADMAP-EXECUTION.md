# Roadmap autorizado

Usuário aprovou seguir a lista: confiabilidade da timeline; equivalência preview/export; ferramentas de montagem; vínculo A/V e fades; diagnóstico por camada/efeito. Sem proxies ou cache de mídia em disco.

## Implementação — 22/10/2026

| Item | Implementado | Validação disponível |
|---|---|---|
| Timeline | Commit compartilhado por mover, split, trim, copiar/colar, duplicar, excluir e novas ações; planejamento antes de mutações; rejeição de tempos inválidos; frames válidos e início ≥ 0; ordem persistente das faixas; reorder explícito; IDs novos e referências remapeadas nos clones; limpeza de referências e seleção ao excluir; histórico separado ao abrir/criar projetos | Revisão do código e build. Fluxo de salvar nativo preserva campos adicionais por spread/JSON. Sem teste de interação/save-reopen nesta etapa |
| Preview/export e Bake | Fades/crossfades avaliados pelo mesmo `collectAudibleInstances` usado no preview e mix offline; rampa final até silêncio no export; Bake remapeia IDs de layers, efeitos, keyframes, modificadores, faixas, links e referências; remove clipes externos à work area e limpa dependências; dados de poses inválidos/sem frames úteis são rejeitados | Fluxos de chamadas examinados. Sem comparação visual/renderização de arquivo nesta etapa; paridade de todos os efeitos ainda não está demonstrada |
| Montagem | Overwrite/Insert para arrastar e colar; inserção abre espaço/splita o clipe atingido; ripple delete nas faixas selecionadas; ripple trim de início/fim até a agulha | Menus e atalhos nativos integrados; sintaxe validada |
| Áudio | Link/unlink; seleção, mover, trim, split, excluir/copiar/duplicar respeitam vínculos; cópias recebem novos grupos; fades por alças; crossfade equal-power em cortes adjacentes, duração configurável | Código compartilhado de áudio, limites de fonte e guardas revistos; sem escuta/render de áudio nesta etapa |
| Diagnóstico | Perfilador opcional de CPU por camada e efeito, desativado por padrão; janela de agregação limitada; tabelas nas configurações de playback | Instrumentação e interface compiladas; sem números de desempenho medidos nesta etapa |

## Controles

- Toolbar da timeline: **Overwrite / Insert**. Modo de ferramenta da sessão; não muda o comportamento do Split.
- Botão direito em um clipe → **Timeline editing**.
- **Shift+Delete**: ripple delete; fecha os intervalos selecionados nas respectivas faixas, incluindo clipes vinculados.
- **Ctrl+Alt+[ / ]**: ripple trim start/end até a agulha. O trim inicial fecha o trecho retirado sem mover o início restante da montagem; o final desloca os clipes seguintes.
- **Ctrl+Alt+L**: link. **Ctrl+Alt+Shift+L**: unlink. Atalhos disponíveis no editor nativo de atalhos.
- Duas alças brancas no topo de blocos de áudio/vídeo/precomp: arrastar ajusta fade in/out; setas ajustam um frame; duplo clique zera. Cancelar o arraste não altera o documento; soltar gera um único undo.
- **Audio crossfade at selected cuts** abre a duração em segundos. Selecionar clipes adjacentes da mesma faixa. Requer sobra de mídia após o final esquerdo e antes do início direito; a duração é limitada à sobra disponível e ao tamanho dos clipes. Time remap não participa desse crossfade. A mixagem usa as sobras sem sobrepor visualmente os blocos.
- **Clear fades / crossfades** remove as transições dos clipes selecionados.
- Settings → Playback performance → **Profile layer and effect costs**. Tabelas atualizadas durante renderizações novas de preview; frames já em cache não geram custo novo. Mostra CPU/raster/envio de comandos e esperas de driver, não tempo GPU assíncrono. Totais de camada incluem efeitos; não somar as duas tabelas.

## Regras e limites explícitos

- Ripple e Insert operam nas faixas de destino/selecionadas. Não deslocam indiscriminadamente todas as faixas do projeto.
- Operação que moveria só parte de um grupo vinculado, quebrando sincronismo, é rejeitada. Incluir as faixas envolvidas ou desvincular permite escolher outra edição. Inserir no meio de um clipe vinculado exige split explícito do grupo antes da inserção.
- Em clips vinculados, trim comum respeita o limite mais restritivo. Faixa/clip travado impede a operação inteira correspondente.
- Wind/Vortex/Turbulence/Magnet continuam campos da simulação Rigid Bodies: executar a simulação e Bake para converter resultados em keyframes usados pela composição/export. Este checkpoint não prova funcionamento visual de todos os efeitos nem transforma campos em filtros GPU.
- Sem proxies, novo cache de mídia em disco, dependências adicionadas ou cópias integrais extras do aplicativo. Fontes anteriores relevantes em `provenance/roadmap-before/`.

## Build e evidência

`provenance/last-build.json`: resultado mais recente, hash do pacote, arquivos publicados e comparação dos arquivos empacotados. `applicationExecuted` e `runtimeTestsRun` distinguem build de observação em runtime. Nenhum teste novo foi criado/executado neste checkpoint.

Fontes canônicas: `src/`. Runtime gerado: `runtime/resources/app/`. Pacote: `dist/app.asar`. A instalação fora de `mod-workspace/` permanece separada. Abrir por `Abrir-MOD.cmd`.
