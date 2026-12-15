# Preview e exportação — 23/10/2026

## Controles de seleção

### Cache combinado GPU + RAM — 25/10/2026

- O cache de texturas continua sendo a primeira camada. Frames removidos por pressão no orçamento GPU podem ir para um LRU de pixels RGBA na RAM. Frames ausentes em ambas as camadas seguem pelo render normal; cache cheio não é condição para bloquear o playback.
- RAM retida limitada ao menor de 256 MiB, limite GPU escolhido nas configurações, 1/32 da RAM total estimada e 1/8 da RAM livre reportada. A redução automática zera esse cache com menos de 1 GiB livre. O limite cobre buffers retidos pelo cache, não o consumo total do processo nem memória aguardando coleta do JavaScript.
- A transferência usa PIXEL_PACK_BUFFER + fenceSync: uma transferência em andamento, consulta com timeout zero e cópia para JS apenas após sinalização. Buffers de transferência e arrays retirados do LRU são reutilizados quando possível. Não há compressão, arquivos temporários ou cache de mídia em disco.
- Transferências limitadas a 16 MiB por frame. Frames maiores permanecem no caminho GPU/render. Arraste, render pesado durante playback e transferências com custo acima de 2 ms suspendem novas cópias; custo excessivo ou falha aplica pausa de 2 s. O custo de enfileirar e de copiar é observado separadamente. A pausa evita repetir imediatamente uma operação cara; não elimina o custo da primeira transferência.
- Retorno da RAM usa uma textura reutilizada. Consultar repetidamente o mesmo frame não repete o upload. Pixels preservam orientação, RGBA e alpha pré-multiplicado do framebuffer original. Frames em transferência não são apresentados antes de estarem disponíveis.
- Edições, fontes, troca de documento, intervalos permitidos, purge e desmontagem invalidam ou liberam as duas camadas. RAM válida pode sobreviver a uma limpeza exclusiva dos recursos GPU. Perda completa do contexto cancela transferências; o motor reconstruído mantém o mecanismo anterior de recuperação do contexto.
- Alocação verifica também os framebuffers internos do renderer, além da superfície final. Falha de alocação reduz a resolução do preview pela metade, libera caches e superfícies de trabalho opcionais, e permite nova tentativa. A qualidade tenta subir gradualmente após 30 s sem outra falha e sem indicação de pouca memória. Preferências e exportação não recebem essa redução.
- Estatísticas existentes exibem limites e uso de GPU/RAM separados. Orçamento GPU inclui staging, textura de upload da RAM e buffer de transferência; os frames em RAM não são contados como texturas GPU.
- `node tools/self-check-timeline.cjs`: adaptadores determinísticos verificam round trip dos pixels, polling sem espera, LRU, limites, reutilização de textura/PBO/arrays, cancelamento e limpeza, invalidação, framebuffers incompletos e redução/restauração de resolução. Não substitui benchmark, reprodução do branco ou playback em driver GPU real. Referência de API: [WebGL 2, buffers de leitura e sincronização](https://registry.khronos.org/webgl/specs/latest/2.0/).

### Recuperação com cache baixo — 25/10/2026

- O canvas de preview conserva seu drawing buffer enquanto aguarda o próximo frame. A superfície de render continua reutilizada e contabilizada; não há cópia de frames na RAM nem novo cache em disco.
- Frames sem uma fonte de imagem/vídeo carregada não substituem o último frame apresentado. Frames aproximados de vídeo continuam permitidos; ausência de fonte e aproximação temporal são estados distintos. Exportação mantém a validação anterior.
- O marcador de playback só avança depois da apresentação. Falhas deixam o frame disponível para nova tentativa; a edição pausada mantém o intervalo de 250 ms entre tentativas malsucedidas.
- Alocação GPU verifica textura, framebuffer e sua completude. Em falha, libera recursos parciais e o cache opcional. Os três caminhos de render só adquirem o mutex após alocar a superfície; uma falha não o prende até o watchdog de 8 s.
- Verificação isolada cobre criação no playhead e propriedade/liberação de superfície com orçamento de cache zero e framebuffer incompleto. Não reproduz o driver GPU, o sintoma visual da captura nem playback no aplicativo. O drawing buffer retido custa uma superfície adicional na resolução do preview.

- O preview sempre renderiza em framebuffer intermediário. Só apresenta a textura após verificar composição, revisão/tempo e ordem dos frames. Um render assíncrono rejeitado não pode mais escrever diretamente no canvas visível.
- Uma superfície de staging é reutilizada durante manipulação, inclusive com cache desligado ou modo de pouca memória. Ela é contabilizada no orçamento GPU, redimensionada quando necessário e liberada ao desmontar o motor. Não há cache de mídia em disco.
- O canvas só muda sua resolução junto da apresentação; não é apagado antecipadamente enquanto o próximo frame ainda está carregando.
- Polígono, oito alças e âncora usam o mesmo projeto imutável e tempo do frame apresentado. Um assinante compartilhado atualiza o SVG; a geometria não depende mais de cada mudança de tempo/documento que ainda não chegou ao canvas. Coordenadas continuam fracionárias, sem arredondamento nem interpolação artificial.
- O motor consome o movimento pendente do ponteiro antes de capturar o projeto do próximo frame. Eventos continuam agrupados por refresh, sem um loop independente por alça.
- Durante um gesto pressionado, frames em andamento podem concluir sequencialmente com a respectiva geometria; isso evita esperar o mouse parar para atualizar o preview. Ao soltar, volta a exigir o estado/tempo corrente. Revisões superadas nunca entram no cache.
- Início de escala/âncora e seleção múltipla consultam layers/matrizes atuais para escrita. O snapshot visual nunca serve como documento editável.
- O custo de decodificação/efeitos ainda limita a cadência real. Não se promete FPS maior que a capacidade do sistema.

## Correção posterior das alças

O usuário confirmou que a outline acompanhava o elemento, mas alças/eixo continuavam saltando. O snapshot compartilhado da primeira revisão não resolveu todo o sintoma.

- O SVG antigo mantinha o polígono em `points`, as alças em `rect.x/y` e o eixo em `circle.cx/cy`/linhas, todos em coordenadas absolutas da composição. A leitura do fonte confirma atualizações independentes desses atributos; não foi inspecionado o estado de pintura do Chromium em runtime.
- O conjunto selecionado agora tem um único grupo com a matriz completa da layer. Polígono, alças e eixo são filhos em coordenadas locais. Durante translação, uma única transformação do grupo desloca todas as partes.
- As alças cancelam escala/shear nos seus eixos locais para conservar o tamanho de 9 px e a orientação anterior. O eixo cancela a transformação linear para manter círculo e cruz sem distorção. Esses ajustes não carregam a translação da layer.
- Não há transições CSS nessas transformações. Pointer capture e conversão do mouse continuam no SVG raiz; handlers consultam o documento atual. Não foram alterados snapping nem os valores gravados nas propriedades.
- Matrizes sem inversa (escala exatamente zero) conservam a outline degenerada e ocultam os controles que dependem de inversão até a escala voltar a ser válida.
- Sintaxe/montagem conferidas. Nenhum teste de gesto ou confirmação visual executado nesta revisão.

## Exportação

- Áudio offline e todos os frames de vídeo compartilham o mesmo projeto imutável capturado ao iniciar o job. O coletor de áudio não consulta mais um projeto vivo enquanto o vídeo usa uma composição antiga.
- As referências completas de composições/assets invalidam o arquivo concluído, URL e caminho exibidos, mesmo quando duração e dimensões não mudaram. Isso cobre substituição de mídia, cortes na mesma track, keyframes, undo/redo e precomps. Open File também confere o documento antes de abrir um resultado.
- Jobs observam alterações de composições/assets/composição ativa e da work area usada. Antes de coletar, codificar frames e salvar, conferem o documento. Uma mudança interrompe o render com erro explícito em vez de concluir um arquivo misturado. Uma gravação nativa já iniciada não pode ser desfeita por esse guard.
- **Entire timeline** é o padrão quando não há escolha explícita salva para a composição. Work area só é restaurada se foi escolhida explicitamente para a mesma composição. Antes, a simples existência de work area podia ativá-la, inclusive sem preferência salva.
- Preferências antigas de Work area não comprovavam escolha explícita e passam uma vez para Entire timeline. A nova marca `rangeCompId` permite guardar uma escolha posterior da Work area para aquela composição. Custom range válido da mesma composição continua preservado.
- O intervalo integral continua vindo do maior `outPoint` dos clipes atuais. Assets na pasta Project sem clipes não entram no áudio nem na duração. Todos os segmentos nativos em `comp.layers` participam; `timelineTracks` e `modTrackId` organizam as linhas e não substituem a lista de clipes.
- O coletor compartilhado mantém os limites de cada segmento, offset de fonte, curva de velocidade integrada, efeitos, fades, mute/solo e áudio de vídeo/precomps. Cada job decodifica suas próprias URLs atuais, sem buffer de exportação persistente entre jobs.
- Falha ao decodificar uma fonte de áudio ou timeout de um frame incompleto agora interrompe a exportação explicitamente. Não conclui silenciosamente um resultado sem essa mídia.
- O decoder ganha modo estrito apenas para exportação; chamadas de preview mantêm a tolerância anterior. Um vídeo sem faixa de áudio é aceito, inclusive com metadados antigos que não informavam `hasAudio`.
- Preparação offline de áudio cede execução à interface a cada 120 frames para permitir cancelamento e detectar alterações. Sem novas dependências, proxies ou caches em disco.
- Work area e Custom range explícitos conservam seu intervalo: podem incluir pausas intencionais. Clipes ocultos/mutados continuam contando para o fim integral da montagem.

## Validação

Sintaxe e montagem dos bundles conferidas com `node tools/build.cjs --check`. Nenhum teste, reprodução, gesto, escuta ou arquivo exportado foi executado nesta revisão, conforme a preferência do usuário. Empacotamento e hashes ficam em `provenance/last-build.json`. A validação estrutural não comprova ausência de saltos nem sincronismo audiovisual em runtime.
