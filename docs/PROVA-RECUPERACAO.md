# Prova de preservação e edição

## O que está comprovado

Antes da primeira edição nesta base, foram comparados novamente o pacote instalado, a pasta extraída e o pacote reconstruído. A comparação leu os arquivos efetivos; não se limitou a repetir os números do relatório anterior.

| Verificação | Resultado |
|---|---:|
| Arquivos do pacote original conferidos | 16.578 |
| Arquivos ausentes | 0 |
| Arquivos extras no conteúdo reconstruído | 0 |
| Arquivos diferentes antes de editar | 0 |
| Factories recuperadas sem edições | 421 |

SHA256 do instalado e do primeiro pacote reconstruído:

```text
58072718A6AD17B769641CF647CB48C9804344929D9D710A8BB2C43CE2824A1E
```

Pacotes com o mesmo SHA256, além da conferência individual dos arquivos, estabelecem preservação dos bytes distribuídos. Portanto, nenhuma alteração existente do MOD foi perdida nessa extração. A cópia dos arquivos auxiliares de Electron e componentes nativos também é conferida contra os hashes da extração.

Dados completos: [auditoria antes da edição](../provenance/recovery-preservation-audit.json), [manifesto dos arquivos e runtime](../provenance/baseline-manifest.json) e [primeiro build](../provenance/baseline-build.json).

## Demonstração: remoção da aba Plugins

A alteração foi feita no [módulo editável do Editor](../src/modules/2mb3uhak2l-1d/module-76535--Editor.js):

- Removida a seção `plugins` do registro de configurações.
- Removido seu botão de navegação.
- Removido o caminho de renderização da aba.
- Excluídos quatro componentes privados da tela: painel, cartão de plugin, mensagem de resultado e linha de detalhes.
- Solicitações externas para a aba removida são ignoradas; outras abas continuam válidas. Validação também recusa nomes herdados do protótipo.

Depois de compilar e empacotar:

| Verificação | Resultado |
|---|---:|
| Arquivos ainda presentes | 16.578 |
| Arquivos preservados sem alteração | 16.577 |
| Bundles alterados | 1 — Editor |
| Factories editadas | 1 |
| Outras factories preservadas | 420 |
| Testes direcionados do componente aprovados | 32 |

SHA256 do pacote com a aba removida:

```text
5FD4ACBD9608E6DB14A782EEECB021FB0D659809840E394787FBD616E006A375
```

O código de uma factory modificada foi recomposto no bundle correto; o pacote final foi comparado arquivo por arquivo com o runtime editável. O Animoia instalado fora do workspace conserva o hash anterior. Não é uma mudança de CSS para esconder o botão.

Evidências: [auditoria depois da alteração](../provenance/plugins-removal-preservation-audit.json), [testes do componente](../provenance/preferences-component-tests.json) e [build da remoção de Plugins](../provenance/plugins-removal-build.json). Este é um registro histórico dessa primeira alteração; builds posteriores podem conter outras mudanças.

Os testes executam a função real de configurações com adaptadores inertes de hooks/JSX: verificam as três abas, seus conteúdos e navegação, a exclusão dos componentes antigos e pedidos externos válidos/inválidos. Não são um teste completo da interface Electron.

## Alcance da recuperação

Temos o JavaScript distribuído, dividido em factories legíveis, HTML/CSS, assets, processo Electron, dependências e pipeline de reconstrução. Isso permite mudar o modelo do projeto, timeline, propriedades, reprodução, renderização e interface. Funcionalidades maiores continuam exigindo implementação e testes próprios.

O pacote não fornecia React/TypeScript original, comentários, tipos ou nomes anteriores à minificação. Esses dados não foram recuperados nem inventados. Chromium/Electron e bibliotecas nativas permanecem binários da distribuição.

Preservação por hash prova que o conteúdo foi mantido. Não prova ausência de bugs antigos nem funcionamento de todo efeito ou exportação. O grafo semântico do REA também tem cobertura parcial, documentada nos Evidence.

## Repetir as verificações

Na pasta do workspace, com a versão editável fechada para compilar:

```powershell
node tools/test-preferences.cjs
node tools/build.cjs --pack
node tools/audit-preservation.cjs --plugins-removed
```

A auditoria final foi definida para esta mudança: exige que apenas o bundle do Editor e sua factory tenham mudado. Novas funcionalidades devem atualizar o escopo esperado da auditoria conscientemente.
