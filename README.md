# Caminho dos Escolhidos · Escolhidos 360X

[Guia publicado](https://aldenirfilho.github.io/escolhidos-360x/) · [Biblioteca](https://aldenirfilho.github.io/escolhidos-360x/#biblioteca) · [Realmetaverso](https://aldenirfilho.github.io/realmetaverso/)

Guia cristão gratuito para refletir sobre vocação, oração, cuidado, justiça e convivência. Cada leitura tem dez tópicos, uma pergunta, uma proposta prática, uma oração e uma referência do Realmetaverso. A seção “Texto de origem e notas de leitura” registra a fonte e os limites da interpretação.

## Missão dos Escolhidos

- [A cadeira vazia](https://aldenirfilho.github.io/escolhidos-360x/#missao) reúne cinco capítulos fictícios em Sobral, decisões comentadas e orações.
- [Planos de cuidado](https://aldenirfilho.github.io/escolhidos-360x/#desafios) ligam necessidades a ações voluntárias e a uma pergunta de acompanhamento. As etapas ficam apenas no navegador.
- [Dados e cenários](https://aldenirfilho.github.io/escolhidos-360x/#dados) distingue indicadores do Brasil, estimativas globais e hipóteses dos vídeos.
- [Última remessa](https://aldenirfilho.github.io/escolhidos-360x/#novas) mostra somente as novas leituras. O [catálogo](https://aldenirfilho.github.io/escolhidos-360x/#fontes) explica duplicatas e pendências.

## Descubra o seu chamado

- [Os escolhidos e os problemas a enfrentar](https://aldenirfilho.github.io/escolhidos-360x/chamado/) reúne nove perguntas de reflexão, a história “A vigília das sete lâmpadas” (proposta, ainda fora do cânone do Realmetaverso), problemas do nosso tempo, pessoas a proteger, serviços de Sobral e 109 resumos.
- A pasta `chamado/` é independente: `index.html`, `dados/*.json` e `fontes/`. As respostas e marcas ficam só no navegador.
- Telefones e endereços vieram das fontes citadas em 23/12/2026. Confira por ligação e atualize `dados/terra.json`.
- Seis resumos ficaram fora da versão pública por citarem acusações a pessoas nomeadas ou outras religiões.

## Acrescentar uma nova leitura

1. Leia o PDF e confira se o título ou a transcrição já estão no acervo. Compare também o conteúdo de versões com nomes diferentes. Registre lacunas ou atribuições incertas.
2. Em `dados/acervo.js`, acrescente um item a `leituras`, seguindo o formato existente. Use o próximo número livre. Preserve os números anteriores para manter links, marcadores e progresso.
3. Escreva um título em forma de pergunta e dez tópicos de 100 a 130 palavras no total. Diferencie mensagem religiosa, evidência e prática editorial. Identifique cada exercício com “Proposta 360X · ”. Inclua uma oração própria e uma ação segura, concreta e opcional.
4. Indique o título e o número de páginas da fonte. Cuide da privacidade e mantenha as transcrições originais, os PDFs e os identificadores internos fora deste repositório. Verifique afirmações de saúde em fontes públicas confiáveis e atualize `apoioLinks` em `guia.js` quando necessário.
5. Escolha um trecho do Realmetaverso para a reflexão, confira o link e indique o caminho relativo e a âncora em `ponte`. Preencha `nomePonte` e inclua o número da leitura em `ordem` de uma única trilha. Atualize `edicao`.
6. Acrescente a remessa em `dados/acervo.js`, com totais de arquivos e páginas, identificadores novos e repetidos e as pendências editoriais. Para material repetido em outra paginação, registre a diferença no catálogo e adapte a validação do total de páginas recebidas. Preserve o número 29 para a transcrição que falta. Se ela chegar, transfira o item de pendência para a lista de novas leituras da remessa que o forneceu e mantenha o histórico da primeira captura.
7. Em `dados/missao.js`, vincule o identificador aos planos relacionados, se houver, e atualize as referências complementares. Não apresente a trama como fato ou previsão.
8. Rode `node verificar/acervo.mjs`, `node --check guia.js` e `node --check missao.js`. Confira no celular e no computador a busca, a imagem, as notas e o link da nova leitura. Revise antes da publicação.

## Execução

O site é estático. Execute `python3 -m http.server 8080 --bind 127.0.0.1` nesta pasta e acesse http://127.0.0.1:8080/. O GitHub Pages publica a raiz da branch `main`. Não há envio automático de PDFs. As preferências e os favoritos usam o armazenamento local do navegador e podem ser apagados em “Sobre o guia”.

As onze ilustrações foram criadas com auxílio de inteligência artificial para esta edição. Fontes Fraunces, DM Sans e OpenDyslexic distribuídas com as respectivas licenças em `assets/`.
