# Propriedades durante playback — 23/10/2026

- Painel Properties deixa de usar o bloqueio global que inclui Play. Continua bloqueado para tarefas de fundo marcadas como bloqueantes. Campos de layers/efeitos travados permanecem inertes; escrita de valores e toggle de animação também validam locks no store.
- Transform, áudio, EQ, efeitos, toggles e reset podem ser editados enquanto o relógio roda. Mecanismos existentes de avaliação/render e AudioMixer recebem o novo projeto no próximo frame de processamento.
- O relógio das propriedades não fica mais congelado no início do Play. Um assinante compartilhado publica o tempo real para os componentes a até 30 Hz durante reprodução; pausa e alterações do documento publicam imediatamente. Não há um timer por campo.
- Escrita de propriedades e stopwatch usa o frame corrente do store, arredondado ao FPS da composição, sem depender do tempo exibido em uma renderização anterior do painel. Alterações em propriedades já com keyframes usam a lógica nativa de escrita no frame corrente. Reprodução sozinha não grava valores/keyframes.
- ScrubInput conserva o gesto de histórico ao arrastar. Reset/anterior voltam a funcionar durante Play. Sem alterar o gerenciamento nativo de undo para operações não relacionadas.
- Durante edição contínua, o preview pode concluir e apresentar o frame em andamento da mesma composição. O próximo render usa o documento atualizado. Frames de uma revisão superada são descartados do cache; troca de composição e avaliação pausada continuam exigindo seus critérios de validade.
- Operações que abrem modais com pausa obrigatória mantêm o guard próprio; o bloqueio geral da timeline para operações estruturais não foi removido.

Fontes: Editor (painel, relógio, campos, preview/cache) e modelo (tempo de escrita, reset e locks).

Validação desta revisão: sintaxe/build e comparação de arquivos do pacote. Não foram criados/executados testes nem validados gestos no runtime. Isso não comprova FPS estável sob edição pesada, ausência de perda de frames ou comportamento de todos os modais.
