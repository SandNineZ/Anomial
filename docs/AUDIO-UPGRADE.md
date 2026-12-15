# Áudio — 22/10/2026

## Revisão: High Quality com alinhamento de forma de onda

- Antes, o toggle trocava apenas a interpolação sinc de 16 para 32 coeficientes. Agora o modo econômico usa dois grãos Hann/16 coeficientes; HQ usa quatro grãos/32 coeficientes e alinhamento por similaridade de forma de onda. Há diferença real no caminho de processamento.
- HQ procura correlação normalizada do trecho que está entrando com o grão dominante na sobreposição. Busca grossa/refinamento com orçamento limitado; candidatos de baixa confiança mantêm o alinhamento original. Uma mesma posição é usada nos dois canais, evitando deslocar L/R separadamente.
- Offsets são alterados somente na passagem do grão pelo zero da janela Hann. Detector rápido/lento de energia suspende realinhamento na região de novos ataques para evitar buscar outro ataque distante. Essa proteção não é separação harmônico/percussiva nem garante transientes idênticos à fonte.
- Busca limitada a aproximadamente 12 ms para trás e pequena margem causal para frente, conforme sample rate. O reposicionamento pode alterar microtiming local; não há promessa de latência zero. Sem alocações de arrays por bloco nem trigonometria por coeficiente sinc. HQ consome mais CPU; modo econômico reduz o custo para sistemas fracos.
- Alternância mantém o mesmo AudioWorklet/cadeia e mistura gradualmente os dois caminhos. Sem reinicializar buffers ao clicar no toggle. Pitch independente também usa essa qualidade, por compartilhar o processador.
- O painel mostra **Granular stretch** ou **Waveform-aligned stretch** conforme o modo efetivo escolhido. Em 100%, o painel mostra velocidade/tom originais: sem mudança de velocidade, ambos são bypass e não devem produzir diferença sonora.
- Método próprio inspirado na [similaridade de ondas de WSOLA](https://www.mdpi.com/2076-3417/6/2/57), aplicado aos grãos do processador existente. Não é uma implementação completa do WSOLA clássico nem o [élastique utilizado no FL Studio](https://www.image-line.com/fl-studio-learning/fl-studio-online-manual/html/chansettings_sampler.htm). A qualidade relativa depende do material, velocidade e CPU; não foi medida por escuta nesta revisão.
- Sintaxe dos fontes, bundles e string do AudioWorklet validada. Nenhum teste de DSP, escuta ou exportação foi executado nesta revisão.

## Correção: silêncio completo ao ativar Stretch

- Causa localizada no mixer: `sync()` declara `a` como volume numérico. A verificação adicionada de `a.audioWorkletsReady(context)` resolvia esse `a` local, em vez do import de módulo 37387, gerando TypeError antes de iniciar as vozes de áudio.
- O import recebeu nome explícito `modAudioWorklets`; carregamento e consulta de prontidão usam esse namespace. A análise de bindings por AST confirmou que ambas as referências agora resolvem o import correto. Na versão anterior, a segunda resolvia `Math.max(0, Math.min(1, ...previewVolume...))`.
- Esta correção não altera velocidade, duração ou parâmetros salvos. Validação estática/build; sem teste de playback, escuta ou exportação nesta revisão.

## Revisão: Stretch e velocidade

- Comportamento confirmado pelo usuário: um clipe de 10 s a 200% fica com 5 s, preservando o tom com Stretch ligado. A 50% fica com 20 s. Ativar/desativar Stretch mantém a velocidade/duração já escolhidas; muda a preservação de pitch. Não foi implementado tamanho fixo, repetição ou preenchimento com silêncio.
- Compensação usa diretamente a razão inversa da velocidade, sem convertê-la em uma propriedade de semitons. A velocidade continua sendo aplicada ao relógio da fonte e à duração transacional da timeline.
- O processador permanece presente em 100%, com bypass aquecido, evitando desmontagem/remontagem ao cruzar a velocidade normal. O carregamento também começa com playback parado, inclusive para áudio em composições aninhadas.
- Caminho HTML de mídia desliga explicitamente preservesPitch, pois a preservação já pertence ao DSP compartilhado. Isso evita dupla compensação. A coleta compartilhada para preview/export ignora posições fora da duração real da fonte, evitando replays indevidos do elemento HTML no fim da mídia.
- A chave estrutural identifica o processador interno de Stretch separadamente do Pitch independente, preservando a segmentação correta da exportação. O painel explicita a relação entre velocidade, duração e tom.
- O [FL Studio utiliza élastique em seus métodos de stretching](https://www.image-line.com/fl-studio-learning/fl-studio-online-manual/html/chansettings_sampler.htm). O MOD usa seu próprio caminho granular/sinc em tempo real; não contém élastique nem promete equivalência sonora. Sem dependências novas ou arquivos de proxy/cache de mídia em disco.
- Sintaxe/build verificados. Reprodução e exportação sonora não foram testadas nesta revisão.

## Revisão: seleção dos fades e reamostragem do Pitch

- As alças exigem simultaneamente bloco selecionado e ponteiro sobre esse bloco. Não aparecem apenas por hover, seleção, foco ou arraste fora do bloco. A captura do ponteiro conserva o arraste já iniciado, mesmo se a alça ficar oculta ao sair da área.
- Pitch mantém a duração e passa a usar reamostragem sinc com janela Blackman: 32 coeficientes em High quality, 16 no modo econômico. Corte antialias acompanha a razão de transposição; ganho DC normalizado; margem de leitura impede acessar amostras ainda não escritas no buffer.
- Dois grãos Hann no modo econômico; quatro com alinhamento de forma de onda no HQ. A janela mantém o mesmo tempo em taxas de amostragem diferentes. Tabelas sinc/janela são compartilhadas no contexto do worklet; sem cache de mídia em disco ou dependências novas.
- Ratio usa automação por amostra, suavização e transição gradual para/de bypass. High quality muda o interpolador com transição, sem destruir/recriar a cadeia de áudio. Zero semitons volta a bypass exato após estabilizar, mantendo o buffer aquecido.
- Novas instâncias de Pitch começam com High quality ligado; valores já salvos são preservados. Preview, pitch independente e compensação de stretch/exportação usam o mesmo processador.
- A [documentação do FL Studio](https://www.image-line.com/fl-studio-learning/fl-studio-online-manual/html/fformats_save_export.htm) descreve qualidade de reamostragem como precisão da interpolação ao transpor amostras. Esta implementação é própria e mantém síntese granular para conservar duração; não reproduz o DSP do FL nem substitui seu algoritmo de time stretching. Transposições extremas ainda podem alterar transientes/timbre; High quality exige mais CPU.
- Sintaxe dos bundles e do código interno do AudioWorklet validada. Nenhum teste de DSP ou escuta foi executado nesta revisão; não há garantia de eliminação de todos os estalos nem equivalência sonora ao FL Studio.

## Correções de interação

- Fade in/out: alças circulares de 10 px, borda preta de 1 px. Aparecem somente no bloco selecionado quando o ponteiro está sobre ele.
- Unidades dos campos numéricos ficam na mesma linha do valor, sem espaços que causem quebra nem unidades invadindo a próxima propriedade. Makeup usa exclusivamente dB; attack/release usam ms.
- Speed aplica diretamente ao arrastar/digitar/usar setas, com duração e processamento reais na mesma operação. Removida a etapa intermediária de Apply. O histórico do ScrubInput agrupa o arraste. Importações/splits com sobra parcial de um frame após o fim da mídia passam a preservar apenas a fonte audível em vez de rejeitar o retime.
- Arraste numérico: acumulador fracionário antes do arredondamento, inclusive para campos inteiros e Ctrl de precisão. Fora de pointer lock usa clientY; em pointer lock usa movementY. Captura mantém o arraste ao sair lateralmente do campo; limpeza libera captura/lock.
- Verificação solicitada do arraste: `node tools/test-scrub-input.cjs`. Componente real com adaptadores inertes de React/DOM: 9/9 verificações passaram. A versão anterior do runtime falhou em acumulação inteira, subpixel, precisão e escolha de coordenadas sem lock. Isso é verificação do componente; não comprova interação física no Electron nem escuta/exportação.

## Timeline

- Alças de fade circulares: 10 px, preenchimento branco, contorno preto de 1 px; visíveis com seleção e ponteiro sobre o bloco simultaneamente.
- Triângulos de fade no topo do bloco. Mantidos arraste, setas em passos de um frame e duplo clique para zerar.

## Propriedades → Audio

Controles de Volume/Bass/Treble preservados. Acrescentado processamento avançado para áudio, vídeo com áudio e precomps. Efeitos são criados somente ao habilitar a seção ou aplicar um preset; abrir o painel não modifica o projeto.

### Revisão: controles permanentes

- Equalizador, dinâmica, estéreo, pitch e velocidade são seções permanentes de Audio. Parâmetros aparecem desde a primeira abertura, com valores padrão em cinza enquanto desativados. Não há mensagens substituindo campos nem botão intermediário de Parameters.
- Campos ausentes usam somente uma apresentação local dos padrões; abrir o painel não cria processamento, altera o projeto ou adiciona undo. Ao habilitar, os mesmos campos passam a usar propriedades reais com animação/reset/histórico nativos.
- A primeira instância de EQ/compressor/pan/pitch é controlada nessa seção e não é repetida na lista genérica Effects. Instâncias adicionais continuam na lista. O DSP e a persistência mantêm a cadeia nativa de efeitos compartilhada entre preview e export; não há processamento duplicado.
- Seções compactas, títulos discretos, toggles nativos, campos nativos, expansão por ícone e bandas com a mesma geometria dos botões do aplicativo. Parâmetros desativados ficam inertes para mouse e teclado. A curva desativada mostra os valores armazenados em cinza.
- Speed sempre conserva o trecho de mídia e recalcula o tamanho em frames, inclusive com Time stretching desligado: 200% resulta em metade da duração, 50% no dobro, sujeito ao frame mínimo. Seguidores se deslocam na mesma operação; fades acompanham a nova duração. Removida a opção que mantinha o bloco com tamanho fixo. Duration mostra a duração aplicada, atualizada diretamente ao editar Speed.
- Time stretching é um toggle de preservação de pitch; High quality permanece visível e cinza quando não aplicável. Os limites de fonte, vínculo, locks e Time Remap continuam validados antes de qualquer alteração.

### Parametric EQ · 7 bands

- Gráfico com escala logarítmica de frequência, curva combinada e curva da banda selecionada.
- Bell, low/high shelf, high/low pass, notch e band pass. Ganho de −24 a +24 dB, Q de 0,1 a 18, cortes de 12/24/36/48 dB por oitava e ganho de saída.
- Arrastar bolinhas altera frequência/ganho; em filtros de corte/notch/band pass, movimento vertical altera Q. Roda sobre a bolinha altera Q. Shift dá ajuste fino. Setas também ajustam a banda. Duplo clique restaura frequência, ganho e Q da banda.
- Campos numéricos, tipo, ativação da banda, Q e saída usam os controles nativos: animação, keyframes, reset e histórico da propriedade.
- Shelf usa o comportamento dos filtros nativos; Q fica desabilitado nesse tipo. Os cortes usam cascatas com polos Butterworth e escala de ressonância comum.
- Presets: Flat/reset, Low cut 80 Hz, Voice cleanup, Warm, Air e Telephone. Presets alteram valores no frame atual quando já há animação; não apagam keyframes existentes.
- **Spectrum** mostra espectro da entrada do processamento avançado, em dBFS, durante Play. É opcional e começa desligado. Analisadores são conectados somente enquanto solicitados e desconectados ao fechar/desativar/parar; não há cache de mídia em disco.
- **Expand** abre editor maior com Play/Pause, início do clipe e Space para ouvir enquanto ajusta. O painel mantém as cores e controles do aplicativo.

A curva utiliza `BiquadFilterNode.getFrequencyResponse`, com a mesma configuração dos filtros de áudio. A conversão de Q dos filtros HP/LP segue a [especificação Web Audio](https://www.w3.org/TR/webaudio/#dom-biquadfilternode-q); a resposta é calculada pelo [método nativo](https://www.w3.org/TR/webaudio/#dom-biquadfilternode-getfrequencyresponse). Contexto/filtros usados para calcular a curva são reutilizados. Não é uma reprodução do DSP proprietário do FL Studio.

### Dinâmica, estéreo e pitch

- Compressor: threshold, ratio, knee, attack, release, makeup e mix paralelo. Caminho seco compensado para o pre-delay do compressor nativo.
- Stereo image: pan e largura estéreo, incluindo mono em 0%.
- Pitch independente: semitons, cents e qualidade granular, utilizando o processador já presente no app.
- As definições de Parametric EQ e Compressor também aparecem na pasta Audio de efeitos e usam a cadeia nativa compartilhada com a exportação.

### Speed & time stretch

- Velocidade de 25–400%, agora com animação/keyframes/reset nativos. Editar o campo aplica diretamente; um arraste usa um único gesto de histórico. [Regras das curvas e tracks](SPEED-ANIMATION.md).
- Alterar velocidade conserva o trecho de mídia, ajusta a duração em frames e desloca os seguintes. Não existe modo de velocidade que mantenha o bloco fixo e consuma outro trecho.
- **Resample:** pitch acompanha velocidade. **Granular stretch:** compensa pitch com processamento granular; econômico/HQ usam sinc de 16/32 coeficientes e dois/quatro grãos. HQ acrescenta alinhamento por correlação e proteção contra realinhamento durante ataques. Alterações grandes podem colorir transientes; não há promessa de transparência de um stretcher de estúdio dedicado.
- Clipes vinculados são retimados juntos. Operações que quebrariam sincronismo, moveriam clipes travados, excederiam a fonte ou envolveriam vários membros vinculados na mesma faixa são rejeitadas.
- Time Remap personalizado tem precedência; é necessário desativá-lo para usar esses controles. A propriedade Speed permite rampas por keyframes, com o tempo da fonte calculado pela integral da curva.
- Offsets de split/trim/Bake, limites de fonte, waveform e taps de análise acompanham a nova escala de tempo. A velocidade real pode variar ligeiramente da solicitada para preservar o trecho no número inteiro de frames exibido.
- Preview e export usam os mesmos estágios de compensação de pitch. O preview aguarda o worklet necessário; o export informa erro se não puder inicializar stretch, em vez de exportar silenciosamente com pitch errado.

## Integração e correções

- Tooltips de Stretch e High quality separam On/Off e notas em linhas curtas. Resumos de modo e notas de áudio usam cinza neutro, sem acompanhar uma cor de destaque personalizada. Sintaxe validada; conferência visual pendente.
- Configurações de clipe e efeitos ficam no projeto; cópia, split, save e undo usam os mecanismos existentes.
- Parâmetros de áudio inicializam com os valores reais; a suavização usa `AudioContext.currentTime` atual. Atualizações numéricas sem mudança não criam passos vazios de undo.
- Sem bibliotecas novas, proxies ou arquivos novos de mídia/cache em disco.
- Fontes alterados: Editor, modelo/efeitos, DSP de áudio/worklets, AudioMixer, ExportDialog e CSS da timeline. `tools/build.cjs --check` valida fontes/bundles sem publicar arquivos nem exigir fechar o app; build normal continua recusando runtime aberto.

## Validação

Sintaxe e reconstrução verificadas; pacote comparado arquivo a arquivo com o runtime pelo build. Relatório vigente: `provenance/last-build.json`. Check sem publicar: `provenance/prepared-build.json`.

Executadas apenas as 9 verificações de componente para o arraste numérico solicitadas nesta revisão. Aparência no runtime, escuta, automação durante playback e arquivo de exportação ainda não foram validados neste checkpoint. Integração no código não comprova transparência sonora ou equivalência amostra a amostra após seek.
