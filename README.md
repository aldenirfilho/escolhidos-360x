# Caminho dos Escolhidos · Escolhidos 360X

[Guia publicado](https://aldenirfilho.github.io/escolhidos-360x/) · [Biblioteca](https://aldenirfilho.github.io/escolhidos-360x/#biblioteca) · [Realmetaverso](https://aldenirfilho.github.io/realmetaverso/)

Guia cristão gratuito para refletir sobre vocação, oração, cuidado, justiça e convivência. Cada leitura tem dez tópicos, uma pergunta, uma proposta prática, uma oração e uma referência do Realmetaverso. A seção “Texto de origem e notas de leitura” registra a fonte e os limites da interpretação.

## Acrescentar uma nova leitura

1. Leia o PDF e confira se o título ou a transcrição já estão no acervo. Compare também o conteúdo de versões com nomes diferentes. Registre lacunas ou atribuições incertas.
2. Em `dados/acervo.js`, acrescente um item a `leituras`, seguindo o formato existente. Use o próximo número livre. Preserve os números anteriores para manter links, marcadores e progresso.
3. Escreva um título em forma de pergunta e dez tópicos de 100 a 130 palavras no total. Diferencie mensagem religiosa, evidência e prática editorial. Identifique cada exercício com “Proposta 360X · ”. Inclua uma oração própria e uma ação segura, concreta e opcional.
4. Indique o título e o número de páginas da fonte. Cuide da privacidade e mantenha as transcrições originais, os PDFs e os identificadores internos fora deste repositório. Verifique afirmações de saúde em fontes públicas confiáveis e atualize `apoioLinks` em `guia.js` quando necessário.
5. Escolha um trecho do Realmetaverso para a reflexão, confira o link e indique o caminho relativo e a âncora em `ponte`. Preencha `nomePonte` e inclua o número da leitura em `ordem` de uma única trilha. Atualize `edicao`.
6. Rode `node verificar/acervo.mjs` e `node --check guia.js`. Confira no celular e no computador a busca, a imagem, as notas e o link da nova leitura. Revise antes da publicação.

## Execução

O site é estático. Execute `python3 -m http.server 8080 --bind 127.0.0.1` nesta pasta e acesse http://127.0.0.1:8080/. O GitHub Pages publica a raiz da branch `main`. Não há envio automático de PDFs. As preferências e os favoritos usam o armazenamento local do navegador e podem ser apagados em “Sobre o guia”.

As seis ilustrações foram criadas com auxílio de inteligência artificial para esta edição. Fontes Fraunces, DM Sans e OpenDyslexic distribuídas com as respectivas licenças em `assets/`.
