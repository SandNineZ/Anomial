# Ctrl+Y e histórico compartilhado

- Redo já existia no modelo; seu atalho padrão era Ctrl+Shift+Z. Agora os padrões são Ctrl+Y e Ctrl+Shift+Z, na mesma ação `edit.redo`. Menus do renderer e configurações consultam esse registro.
- Uma migração adiciona Ctrl+Y a perfis antigos. Conserva até dois outros atalhos configurados, dentro do limite nativo de três. Uma atribuição antiga conflitante de Ctrl+Y é removida da outra ação; seus atalhos restantes ou padrões são mantidos. Alterações posteriores do usuário são respeitadas.
- Main editor/timeline/graph e EQ ampliado encaminham undo/redo para a mesma pilha do projeto, inclusive durante playback. Janela Rigid Bodies e diálogo de composição já consultavam `edit.redo`; recebem o novo alias automaticamente.
- Split, cópia/duplicação de clipes, overwrite, ripple, faixas, fades, efeitos, velocidade/keyframes/reset e mudanças nativas que registram histórico usam as mesmas snapshots. Não há uma pilha separada por função.
- Campos de texto numérico, buscas e outros inputs ainda em edição mantêm o histórico local do navegador; texto do canvas, já gravado no projeto a cada input, usa o histórico do projeto. Estados temporários de diálogos conservam suas regras locais.
- Refazer restaura uma ação previamente desfeita. Uma nova edição elimina a ramificação de redo anterior; gesto agrupado volta/refaz como uma operação. Limite nativo de 60 snapshots e reinício do histórico ao abrir outro projeto continuam vigentes. Preferências e comandos de arquivo sem histórico não viraram operações de projeto.

## Verificação solicitada

`node tools/test-redo.cjs`: 21/21 verificações. Executa a factory real dos atalhos, o handler compartilhado do Editor e os métodos nativos de snapshot/undo/redo em VM com adaptadores inertes de DOM/store. Confere atalhos, migração, inputs, playback, restauração de dados nativos/customizados, work areas, cursores de histórico e agrupamento.

Não é teste de Electron, não executa cada comando de edição e não verifica todos os gestos no aplicativo. Sintaxe e empacotamento são verificados separadamente pelo build.
