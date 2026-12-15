# Anomial — MOD editável

Base extraída do Animoia 1.1.0 atualmente modificado. Inclui todas as alterações existentes até o checkpoint de playback, sem proxies.

**Alteração atual nesta base:** aba Plugins removida das configurações; 32 testes direcionados do componente passaram. [Prova de preservação e da primeira edição real](docs/PROVA-RECUPERACAO.md).

**Adição posterior:** Appearance → Workspace layout → Property field background agora inclui Field brightness, de −100% a +100%. 0% preserva o tema; há slider, edição numérica e Reset. O toggle conserva o brilho escolhido. Alteração compilada e empacotada; sem teste visual nesta etapa.

**Checkpoint de montagem:** regras transacionais da timeline, ordem persistente das faixas, correções no Bake, modo Insert, ripple delete/trim, vínculo entre clipes, alças de fade, crossfade com duração e perfilador opcional por camada/efeito. [Controles, limites e estado da validação](docs/ROADMAP-EXECUTION.md). Build/empacotamento não comprovam interação, playback ou exportação; esses fluxos não foram testados em runtime neste checkpoint.

**Áudio avançado:** EQ paramétrico gráfico de 7 bandas com editor ampliado/espectro opcional, compressor, estéreo, pitch e velocidade/stretch nas propriedades; alças de fade circulares e triângulos no topo. [Controles, processamento e limites](docs/AUDIO-UPGRADE.md). Sem bibliotecas novas ou cache de mídia em disco; escuta/runtime ainda não validados nesta etapa.

**Edição durante playback:** Properties acessível durante Play, valores exibidos ao vivo, escrita no frame corrente, resets habilitados e locks preservados. Preview conclui frames em andamento sem colocar revisões antigas no cache. [Comportamento e validação](docs/LIVE-PROPERTIES.md).

**Exportação após retiming:** intervalo integral usa o fim atual dos blocos; composição acompanha alterações de velocidade quando seguia o conteúdo. Exportação de vídeo/sequências usa pausas por orçamento de tempo e progresso limitado. [Regras e limites da validação](docs/EXPORT-TIMING.md).

**Velocidade animável:** Speed usa reset, relógio e keyframes nativos; curva integrada no mapeamento de mídia, duração, seguidores, waveform e exportação. [Comportamento, compatibilidade e validação](docs/SPEED-ANIMATION.md).

**Refazer:** Ctrl+Y adicionado a Redo, preservando Ctrl+Shift+Z. Histórico compartilhado disponível durante playback e no EQ ampliado. 21 verificações isoladas passaram. [Escopo e validação](docs/REDO.md).

**Contexto do histórico:** opção para restaurar seleção, aba de propriedades e rolagem ao desfazer/refazer. Ativada por padrão; pode ser desligada em Workspace layout. [Comportamento e estado da revisão](docs/HISTORY-CONTEXT.md).

**Preview e exportação:** borda de seleção acompanha o frame apresentado, com staging GPU reutilizado e consumo do ponteiro antes do render. Áudio/vídeo exportados usam o mesmo snapshot da timeline; resultados anteriores são invalidados por mudanças nos clipes/assets/keyframes. [Regras e limites](docs/PREVIEW-EXPORT-SYNC.md). Sem testes de runtime nesta revisão.

**Caixa de texto:** polígono e círculos sob a mesma matriz SVG, acompanhando o frame apresentado; resize com escrita única, eventos agrupados e reaproveitamento de métricas/textura durante transformação. [Comportamento e limites](docs/TEXT-PREVIEW.md). Sem benchmark ou validação visual nesta revisão.

**Writing Direction:** modo horizontal/vertical empilhado sem alterar o texto fonte. A implementação customizada de Character Animation foi revertida a pedido do usuário. [Controles e limites](docs/TEXT-STYLES.md). Sem teste de runtime nesta revisão.

**Preservação conferida:** 16.578 arquivos extraídos por hash. O primeiro pacote reconstruído tem o mesmo SHA256 do instalado: `58072718A6AD17B769641CF647CB48C9804344929D9D710A8BB2C43CE2824A1E`.

## Abrir

O ZIP do GitHub contém os fontes editáveis. Para preparar o runtime no Windows, instale Node.js 22 ou superior e aponte para a pasta que contém o `Animoia.exe` da versão 1.1.0.

```powershell
node tools/prepare-runtime.cjs "C:\caminho\para\Animoia"
```

Para reaproveitar uma cópia já preparada do MOD, informe a pasta `runtime` dessa cópia como base. A preparação lê a instalação base e monta o runtime dentro da pasta extraída.

1. Salve o projeto e feche o Animoia que estiver aberto.
2. Execute **`Abrir-MOD.cmd`** nesta pasta.

O atalho verifica/compila os fontes e abre `runtime/Animoia.exe`, carregando `runtime/resources/app/`. O aplicativo instalado fora desta pasta continua separado. A cópia mantém o gerenciamento nativo de perfil, configurações, licença e projetos; o atalho impede abrir as duas versões ao mesmo tempo.

O build usa as dependências da instalação base. Não é necessário executar `npm install`.

## Editar

| Pasta | Conteúdo |
|---|---|
| `src/modules/` | 421 factories JavaScript recuperadas, agrupando 549 IDs de registro Turbopack |
| `src/electron/` | Processo principal, preload e recursos nativos da aplicação |
| `src/out/` | HTML, CSS, imagens, workers e bootstraps que permanecem como arquivos diretos |
| `src/package.json` | Manifesto real do aplicativo |
| `runtime/resources/app/` | Aplicativo executável gerado, com dependências originais |
| `tools/` | Recuperação, indexação e build locais; empacotador incluído |
| `provenance/` | Hashes, ranges originais, SBOM, Evidence REA e checkpoints |
| `dist/app.asar` | Pacote reconstruído; não é instalado automaticamente |

Comece pelo [mapa de funcionalidades](docs/FEATURE-MAP.md) e pelo [índice dos módulos](docs/MODULES.md). O manifesto de recuperação também registra funções, classes, linhas e imports candidatos.

Edite os arquivos em `src/`. Cada arquivo em `src/modules/` contém **uma expressão de factory completa**, como `e => { ... }`. Preserve esse formato e seus parâmetros. Nomes locais minificados foram mantidos; nomes legíveis dos exports e do MOD constam do índice. Factories que compartilham vários IDs mantêm seu escopo original para preservar closures.

Não edite `provenance/bundles/`: são os templates originais usados pelo build. Não edite o código gerado em `runtime/resources/app/`; ele pode ser substituído pelo build.

## Comandos

Na pasta deste projeto:

```powershell
node tools/build.cjs
node tools/index.cjs
node tools/build.cjs --pack
```

- **Build:** valida a sintaxe antes de publicar alterações no runtime separado. Recusa compilar enquanto esse runtime estiver aberto.
- **Index:** atualiza os índices de navegação, sem alterar os hashes da base nem o código.
- **Pack:** também gera `dist/app.asar` e compara cada arquivo empacotado com o runtime.

Factories sem alterações mantêm os bytes originais no bundle. Uma factory editada substitui somente seu trecho; IDs, aliases, caminhos e bootstrap permanecem preservados. Arquivos novos diretos precisam ser incluídos em `provenance/recovery-manifest.json → direct`; código novo de módulo pode ser implementado dentro da factory correspondente. Mudanças na estrutura de registro exigem adaptar o manifesto conscientemente.

Para apenas abrir a última compilação, use `Start-Mod.ps1 -SkipBuild`. Para continuar em outro chat, forneça esta pasta, seu `AGENTS.md` e o mapa de funcionalidades.

## O que foi recuperado

Extração integral do pacote; divisão de 39 bundles em 421 factories por AST; formatação com Babel 7.29.7 já presente no aplicativo; índices de exports, aliases, imports candidatos e símbolos. Cada trecho está ligado ao bundle original por ranges e hashes. As 421 factories passaram pela comparação estrutural após formatação, desconsiderando posições/comentários, representação literal e blocos transparentes que Babel insere em torno de um único `if`.

O SBOM identifica dependências e versões. Todas as 22 dependências diretas conferem com os manifests instalados. Nenhuma biblioteca foi atualizada nesta preparação.

Isso é uma recuperação editável do JavaScript distribuído. O pacote não traz os fontes React/TypeScript originais nem source maps. Não foram inventados nomes originais, tipos ou componentes JSX.

## REA e verificação

- Fuse reader confirmou que o executável permite carregar `resources/app/`; nenhum fuse ou binário foi modificado.
- Análise ampla do pacote interrompida por tempo; resultado parcial preservado.
- Análise focada de manifest/main/preload/config concluída dentro desse escopo. O grafo global e as relações dinâmicas continuam parciais; limites de retenção constam do Evidence.
- A recuperação de fontes Wakaru do REA requer Linux e não está disponível neste Windows. A separação local usa AST, sem executar factories.
- Primeiro build: **zero módulos alterados; pacote idêntico ao instalado**. Relatório em `provenance/baseline-build.json`.
- Nenhum teste de interface, playback ou inicialização foi executado nesta preparação. O runtime está montado e o launcher preparado; funcionamento observado deve ser registrado separadamente quando executado.

Os programas nativos de Electron e bibliotecas permanecem binários originais. Esta preparação não tenta reconstruir Chromium nem alterar componentes de licença.
