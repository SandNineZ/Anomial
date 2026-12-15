# Writing Direction — estado após reversão

Da última alteração de estilos, permanece somente **Properties → Text → Writing direction**, com **Horizontal** e **Vertical · stacked**.

## Mantido

- Vertical coloca cada grafema em uma linha, mantendo as letras em pé. É uma coluna empilhada; a altura do box continua editável em Box Size Y.
- A apresentação vertical não modifica o texto fonte nem insere quebras reais no clipboard ou nos keyframes de Source Text.
- Estilos por intervalo, mapas de seleção/caret, hit-test, métricas, rasterização e exportação usam a mesma apresentação derivada. O modo vertical não quebra grafemas para caber na largura do box.
- Writing mode integra os estados de estilo e as atualizações em lote. Estados antigos sem essa informação são horizontais. Locks continuam respeitados.
- O cache da apresentação vertical é limitado a oito entradas de texto curto, sem cache em disco.
- Controles SVG sincronizados e otimizações anteriores de manipulação de texto permanecem.

## Revertido

- Interface Character animation, índice/seletor de caractere, Animate character e Animate all.
- Atalhos novos Letter transition e Typewriter dentro das propriedades de texto.
- Registro e processamento do efeito customizado Character Animator, incluindo seu cache e segmentador próprios.
- As referências à nova animação na busca do painel foram removidas. Os animadores que já pertenciam ao aplicativo mantêm a implementação anterior.

A reversão foi aplicada somente ao código do MOD. Arquivos de projeto do usuário não foram regravados.

## Validação

Sintaxe e montagem conferidas pelo build. Empacotamento em `provenance/last-build.json`. Nenhum teste, interação ou exportação executado nesta revisão.
