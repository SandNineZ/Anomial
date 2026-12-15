# Exportação: duração e agendamento

## Duração

Atualização posterior: snapshot único de áudio/vídeo, invalidação de arquivos concluídos e correção da escolha automática de work area em [PREVIEW-EXPORT-SYNC.md](PREVIEW-EXPORT-SYNC.md).

- **Entire timeline** substitui o rótulo Full composition. Exporta de zero até o maior `outPoint` atual dos blocos, arredondado para cima ao frame da composição. Não usa a duração original dos assets nem o alcance da viewport. Composição vazia mantém sua duração configurada.
- Vale para áudio, vídeo, imagens, texto e precomps. Não detecta silêncio nem remove pausas dentro dos blocos. Blocos ocultos/mutados continuam contando para a duração da montagem.
- Work area cobrindo a composição inteira acompanha esse fim. Work areas explicitamente menores/deslocadas e Custom range conservam o intervalo escolhido. Um intervalo manual pode conter silêncio ou fundo intencionalmente.
- Projetos antigos com composição longa e blocos já retimados usam imediatamente o fim atual na exportação integral; não precisam reaplicar a velocidade.
- Ao alterar velocidade, se a duração da composição seguia o último bloco e não havia work area limitada, composição e work area integral acompanham o novo fim na mesma transação/undo. Composições deliberadamente maiores mantêm sua duração configurada. O arquivo de mídia original mantém seus metadados reais.
- Os mesmos limites alimentam a contagem de frames, estimativa de tamanho, renderização offline de áudio e timestamps de vídeo. O limite manual aceita conteúdo além da antiga duração da composição.

## Custo de exportação

- Loops de vídeo e sequências não esperam mais um `requestAnimationFrame` para cada frame. Pausas com orçamento de aproximadamente 12 ms cedem execução à interface; progresso textual é publicado no máximo a cada 100 ms, além da atualização final.
- A fila limitada/backpressure do encoder continua ativa. Não foram adicionadas filas ilimitadas nem paralelização de frames sobre o mesmo renderer.
- ZIP de sequências PNG/JPEG usa STORE para evitar recomprimir imagens já comprimidas. ZIP pode ficar um pouco maior; imagens não mudam.
- GPU, dimensões, efeitos, Stretch HQ, codec e disco continuam determinando o custo restante. Não houve benchmark nem alteração de qualidade/bitrate nesta revisão.

## Validação

Fontes e bundles passaram por `node tools/build.cjs --check`. Nenhum teste novo, escuta, comparação de arquivo exportado ou benchmark executado. Empacotamento é registrado separadamente em `provenance/last-build.json`.
