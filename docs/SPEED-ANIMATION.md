# Velocidade animável

## Controles

- `Speed` usa a linha nativa de propriedade: reset, relógio de animação, losango e campo percentual. Padrão 100%; limites 25–400%.
- Relógio pode habilitar animação sem criar keyframes. Losango habilita e insere no frame atual. Com keyframes, editar o valor/reset altera o frame corrente, conforme o comportamento das outras propriedades.
- Ctrl/Shift no reset usa o histórico anterior da propriedade. Undo/redo e agrupamento dos arrastes seguem o mecanismo existente.
- A linha Speed aparece na timeline e no graph editor, com seleção, movimentação, easing e cópia dos keyframes nativos.
- Disponível em áudio, vídeo e precomp. Vídeo sem áudio recebe a seção Playback. Não há uma faixa ou efeito extra para animar velocidade.

## Mapeamento e duração

- Propriedade persistida em `props.<audio|video|precomp>.playbackSpeed`, com valor em porcentagem e keyframes nos tempos da composição.
- Tempo da mídia = offset da fonte + integral da velocidade desde o início do clipe. Não usa tempo multiplicado pela velocidade instantânea, que causaria saltos ao mudar a curva.
- Hold e linear têm integração analítica. Bezier usa integração numérica adaptativa; intervalos já integrados são guardados num WeakMap associado à propriedade imutável. Velocidade instantânea e integração usam os mesmos limites.
- Inversa monotônica da integral determina o novo fim para preservar o trecho da fonte. Blocos ficam alinhados ao FPS; o arredondamento pode deixar menos de um frame após o EOF. Trecho preservado é guardado separadamente da duração arredondada, evitando acumular erro a cada edição.
- Edição calcula duração e deslocamento dos seguidores antes de aplicar. Preserva gaps, ids e faixas; não cria tracks, nem sobrescreve outro bloco por causa do retiming.
- Clipes vinculados recebem a mesma curva relativa ao início. Curvas conflitantes, durações incompatíveis no vínculo, seguidores travados ou deslocamentos que quebrariam outro vínculo rejeitam a alteração. Propriedade anterior é restaurada e há aviso no painel.
- Composição/work area integral acompanham o fim quando já seguiam o conteúdo. Exportação integral continua usando o último bloco atual.

## Integração

- Preview de vídeo, leitura do áudio, compensação de Stretch e exportação usam `remappedSourceTime`/`remappedSourceSpeed` compartilhados. Stretch acompanha a velocidade instantânea; Resample altera pitch junto com velocidade.
- Waveform usa o mesmo mapeamento. Trim/split/overwrite calculam o avanço do offset pela integral; mover/duplicar o clipe desloca seus keyframes com ele. Handles de fonte/crossfade usam a inversa da curva.
- Navegação entre precomp e composição principal usa a inversa da velocidade. Freeze Frame captura o tempo realmente exibido da fonte.
- Custom Time Remap conserva precedência. Controles de velocidade ficam desabilitados quando ele está presente; não há duas curvas de retiming concorrentes. Modificadores de animação não são oferecidos na velocidade nesta revisão.
- Projetos anteriores recebem a propriedade a partir de `modPlayback.rate`, preservando a velocidade escolhida. Configurações de Stretch/HQ continuam em `modPlayback`; metadados originais do arquivo não mudam.

## Validação

Sintaxe e reconstrução dos bundles verificadas pelo build. Não foram adicionados/executados testes, gestos de interface, escuta ou exportação nesta revisão. Esses fluxos ainda precisam de observação no aplicativo; build não comprova correção de todos os casos de vínculos, curvas ou DSP.
