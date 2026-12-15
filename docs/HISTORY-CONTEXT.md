# Restaurar contexto ao desfazer/refazer

- Opção **Appearance → Workspace layout → Restore editing context on undo / redo**. Ativada por padrão; usa o toggle nativo e a preferência persistida `restoreHistoryContext`.
- Cada snapshot guarda a aba Project/Properties, seleção de clipes/efeitos/keyframes/propriedades, expansão das linhas da timeline e contexto do painel principal de propriedades: busca, scroll e primeira propriedade visível com seu deslocamento vertical.
- Undo/redo restaura esse contexto junto com os dados quando a opção está ligada. Se desfazer a inserção deixa a composição vazia/sem seleção válida, abre Project; refazer pode selecionar novamente o áudio, abrir Properties e retornar à região de Speed.
- A seleção é validada contra o projeto restaurado. IDs/paths inexistentes são descartados. Snapshots antigos sem contexto mantêm o comportamento anterior.
- Restauração do painel acontece antes da pintura, com até duas correções de layout por frame. Âncora por propriedade ajuda a manter a posição quando alturas mudam. Wheel ou pointerdown cancela correções pendentes para não disputar a navegação do usuário.
- Não força foco de teclado nem muda zoom/rolagem horizontal da timeline. A posição salva pertence ao painel principal; painéis de propriedades fixados não fornecem o contexto desse painel.
- Desligada, continua desfazendo/refazendo os dados, sem repor seleção, aba ou rolagem do snapshot. A configuração existente de abrir Properties ao selecionar clipes continua valendo para a navegação normal.
- Contexto é transitório, guardado na pilha de histórico já existente. Nenhum arquivo de mídia/cache adicional; trocar de projeto limpa a restauração pendente.

## Estado desta revisão

Sem novos testes ou verificação visual, conforme pedido. Apenas validação de sintaxe/build antes da publicação. O adaptador do teste antigo de redo foi ajustado para isolar as novas chamadas de contexto; não foi executado e não valida esta funcionalidade.
