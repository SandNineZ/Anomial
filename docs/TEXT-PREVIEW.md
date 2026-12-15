# Caixa e manipulação de texto — 23/10/2026

## SVG e sincronização

- A caixa vermelha da ferramenta Texto já era um SVG, mas usava coordenadas absolutas independentes para polígono e oito círculos. Agora todos compartilham um grupo com a matriz da layer, em coordenadas locais, como os controles universais de seleção.
- Os círculos compensam escala, rotação e shear para continuar circulares e com diâmetro de 9 px. Transições CSS ficam desligadas nesses grupos.
- A geometria visual usa projeto/tempo do frame efetivamente apresentado. Campos, textarea e gravação continuam usando o documento corrente; iniciar um resize consulta a layer atual e respeita locks.
- Texto de ponto continua sem alças de boxSize, conforme o comportamento existente. Ferramenta Select usa os controles universais de transformação; ferramenta Texto redimensiona o boxSize/reflow. Não são a mesma operação.

## Custo de manipulação

- Eventos de arraste/resize/seleção/criação são agrupados por refresh. O motor consome o evento mais recente antes de capturar o documento para render; o RAF próprio é fallback. Mouseup aplica o último evento de um gesto movido; um clique sem movimento não redimensiona. Cancelamento ou troca de ferramenta descarta eventos pendentes.
- Resize escreve boxSize e Position numa única transação do store. O histórico recebe um gesto e a normalização do projeto roda uma vez por atualização. A escrita mantém keyframes nativos existentes, seleção múltipla de keyframes, criação de keyframe em propriedades já animadas e estados de estilo do conteúdo. Animação vazia não ganha keyframe automaticamente.
- A textarea invisível não lê dois bounding rects em todo commit. Seu posicionamento roda ao abrir/alterar composição ou zoom e nos eventos de scroll/resize.
- Medição dos limites de texto de ponto usa WeakMap por objeto de propriedades, valores avaliados e geração das fontes. Mover/escalar não mede de novo as mesmas linhas. Conteúdo, fonte, tamanho, espaçamento, entrelinha ou fontes carregadas invalidam a entrada. Não retém projetos indefinidamente.
- A textura de glifos do preview é reaproveitada durante gestos de transformação quando layout/estilo/seleção não mudaram. Ao ampliar além de 1,5 vez a resolução rasterizada, cresce para a resolução pedida; reduzir espera o fim do gesto. Não pré-aloca texturas maiores que o pedido.
- Ao soltar, a chave do frame força atualização sem modo interativo e na resolução rasterizada normal. Pode haver suavização temporária durante ampliação; o estado final e a exportação não usam essa tolerância. Mudanças reais de texto/boxSize/fonte/estilo sempre rasterizam novamente, pois podem alterar reflow e pintura.
- O modo interativo é exclusivo do renderer de preview durante ponteiro pressionado. Exportação, Save Frame em modo export e renderers separados usam o comportamento normal de resolução. Sem dependências, proxies ou cache de mídia em disco.

## Limites de validação

Fonte e bundles validados pelo build. Nenhum teste, gesto, benchmark, medição de FPS ou comparação visual executado nesta revisão, conforme a preferência do usuário. O custo de layout de conteúdo que realmente muda, efeitos de texto e composição GPU permanece. O build não comprova ausência de saltos nem ganho de desempenho em runtime.
