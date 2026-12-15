# Brilho dos campos de valores

Preferências → Appearance → Workspace layout → Property field background → Field brightness.

- Toggle original preservado; brilho salvo independentemente do estado ligado/desligado.
- Slider e campo numérico de −100% a +100%; Reset para 0%.
- 0% usa `--input` do tema. Valores negativos misturam com preto; positivos com branco. A variável do tema continua sendo resolvida pelo CSS, inclusive após mudanças de tema.
- Ajuste também aplicado durante a edição do valor e nos subcampos de rotação. Cor dos números, indicação de animação/modificadores e destaque do gráfico preservados.
- Hover dos fundos ajustados mantém uma mistura discreta com o accent do tema. Fundo desligado permite entrada transparente durante edição.
- Controle desativado enquanto o fundo estiver desligado; reativar restaura o ajuste anterior.
- Chaves: `animoia:property-field-background` e `animoia:property-field-background-brightness`. Valores inválidos retornam a 0; intervalo limitado a ±100.
- Store externo compartilhado com `useSyncExternalStore`: um listener por evento para todos os campos, incluindo sincronização entre janelas. Não escreve no documento ou no undo do projeto.

Fontes: Editor76535 (configurações), ScrubInput23370/41385 (store e campos), CSS `413_6ho4-e2ke.css`. Build e integridade ASAR conferidos; sem testes de implementação ou interface solicitados/executados nesta etapa.
