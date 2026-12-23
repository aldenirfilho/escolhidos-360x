'use strict';
// Os dados editoriais ficam separados da navegação e dos marcadores privados.
const {capitulos,missoes,referencias,complementos}=MISSAO;
const fontesDe=ids=>(ids||[]).map(k=>externo(referencias[k][1],referencias[k][0])).join(' ');
const irPara=(url,txt)=>`<a class="mais" href="#${h(url)}">${h(txt)} ${ico('seta',17)}</a>`;
const eloDoLivro=([url,nome])=>externo(raiz+url,nome);
const acaoPorId=id=>missoes.find(m=>m.id===id);
const caminhoDoLeitor=a=>{
 const tarefas=missoes.filter(m=>m.leituras.includes(a.id));
 return tarefas.length?`<div class="convites">${tarefas.map(m=>irPara('cuidar/'+m.id,'Como ajudar · '+m.nome)).join('')}</div>`:''
}
function vitrine(){
 return `<section class="wrap vitrine"><div><span class="rubrica">FICÇÃO CRISTÃ · SOBRAL, CE</span><h2>A cadeira vazia</h2>
 <p>Dezessete pessoas pediram uma vaga. Na hora da aula, ninguém apareceu. O que o sistema deixou de ver?</p>
 <div class="acoes">${irPara('missao','Conhecer a história')}${irPara('desafios','Como ajudar')}</div></div>
 <a class="painelArte" href="#missao" aria-label="Abrir A cadeira vazia"><img alt="" src="assets/ponte.webp" width="2061" height="763"></a></section>`
}
function sumario(){
 return `<nav class="sumario" aria-label="Capítulos da história">${capitulos.map((c,i)=>`<a href="#historia/${i+1}"><b>${dois(i+1)}</b><div><strong>${h(c.nome)}</strong><span>${h(c.cena)}</span></div>${ico('seta')}</a>`).join('')}</nav>`
}
function missao(){
 return `<section class="capaMissao"><img src="assets/ponte.webp" alt="${h(capitulos[0].alt)}"><div class="wrap">
 <span class="rubrica">SOBRAL · CEARÁ &nbsp; / &nbsp; FICÇÃO CRISTÃ</span><h1>A cadeira <br><em>vazia</em></h1>
 <p>Uma vaga, dezessete interessados e uma sala vazia. Às margens do Acaraú, três pessoas decidem procurar quem ficou de fora.</p>
 <div class="acoes"><a class="botao ouro" href="#historia/1">${ico('livro')} Ler o conto</a><a class="botao vidro" href="#desafios">Como ajudar ${ico('seta',18)}</a></div></div></section>
 <section class="wrap dupla bloco"><div><span class="rubrica">A MISSÃO DOS ESCOLHIDOS</span><h2>Quem é o meu próximo?</h2>
 <p>A fé em Deus e o exemplo de Jesus Cristo orientam Bia, Rita e Caio. Ao ler a parábola do bom samaritano, eles percebem que socorrer alguém exige chegar perto, cuidar e voltar para saber o que aconteceu.</p>
 <p>Proteger a humanidade começa por uma pessoa. Para os Escolhidos, agir com honra é defender a vida, reparar uma injustiça e devolver a alguém a chance de escolher. A ajuda é aberta a todos, qualquer que seja a sua fé.</p>
 <div class="referencias">${fontesDe(['lucas'])}</div></div>
 <div><span class="rubrica">CINCO CAPÍTULOS · UMA DECISÃO POR CENA</span>${sumario()}</div></section>
 <section class="fundo"><div class="wrap bloco dupla"><div><span class="rubrica">ELO COM O REALMETAVERSO</span><h2>O caderno que atravessou a ponte</h2><p>Esta história original imagina uma continuação para perguntas que ficaram nos cadernos de Lia e de Nico. Os personagens e os acontecimentos são fictícios. O conto não altera as leis do universo nem anuncia uma iniciativa já em funcionamento.</p>${irPara('dados','Ver os dados e os cenários')}</div>
 <div class="elos">${[
 ['preservacao-360x/#missao','A pergunta de Lia','Se faltou o registro, o que ainda precisamos investigar?'],
 ['nexus-360x/#conto','A pergunta de Nico','Quando o aprendiz poderá ensinar?'],
 ['ciclo/#roda','Ciclo da Oportunidade Honrada','Oferecer, deixar a pessoa decidir e abrir outra oportunidade.'],
 ['paradoxos/#rede','Rede de Restauração','Rever a solução com quem ainda enfrenta a barreira.'],
 ['querubins/#ordem-resgatadores','Os Resgatadores','Na ficção, acompanham quem caiu até a ajuda real.']
 ].map(([url,nome,txt])=>`<div>${externo(raiz+url,nome)}<p>${txt}</p></div>`).join('')}</div></div></section>
 <section class="wrap bloco"><div class="linhaTitulo"><h2>Da história à prática</h2>${irPara('desafios','Ver oito desafios')}</div>
 <div class="lista">${['acesso','trabalho','presenca'].map(id=>cartaoMissao(acaoPorId(id))).join('')}</div></section>`
}
function cena(n){
 const c=capitulos[n-1];
 return `<article class="wrap texto pagina cena">${voltar('missao','A cadeira vazia')}
 <div class="rubrica">FICÇÃO &nbsp; / &nbsp; CAPÍTULO ${dois(n)} DE ${dois(capitulos.length)}</div>
 <h1>${h(c.nome)}</h1><p class="sub">${h(c.cena)} · Sobral, Ceará</p>
 <img class="cenaImg cena-${c.foto}" width="${c.foto==='ponte'?2061:1260}" height="${c.foto==='ponte'?763:709}" src="assets/${c.foto}.webp" alt="${h(c.alt)}">
 <div class="prosa">${c.texto.map(p=>`<p>${h(p)}</p>`).join('')}</div>
 <section class="reflexao"><span class="rubrica">SUA VEZ DE DECIDIR</span><h2>${h(c.pergunta)}</h2>
 ${c.opcoes.map(([o,r],i)=>`<details class="escolha"><summary>${i?'B':'A'} · ${h(o)}</summary><p>${h(r)}</p></details>`).join('')}
 <div class="ponte">No Realmetaverso &nbsp; ${eloDoLivro(c.elo)}</div></section>
 <div class="prece"><div class="rubrica">ORAÇÃO · ${h(c.verso)}</div><p>${h(c.prece)} Em nome de Jesus Cristo, amém.</p></div>
 <div class="convites">${irPara('cuidar/'+c.missao,'Na vida real · '+acaoPorId(c.missao).nome)}</div>
 <div class="fim">${n===1?voltar('missao','Capítulos'):voltar('historia/'+(n-1),'Capítulo anterior')}
 <a class="botao verde" href="#${n===capitulos.length?'desafios':'historia/'+(n+1)}">${n===capitulos.length?'Escolher uma ação':'Próximo capítulo'} ${ico('seta',18)}</a></div></article>`
}
function cartaoMissao(m){
 return `<article class="cartao tarefa"><div class="rubrica">${dois(missoes.indexOf(m)+1)} · ${h(m.grupo)}</div><h3><a href="#cuidar/${m.id}">${h(m.nome)}</a></h3><p>${h(m.pessoas)}</p><div class="rodapeCartao">Ver o que fazer <span>${ico('seta',18)}</span></div></article>`
}
function desafios(){
 return `<section class="wrap pagina">${voltar('missao','A missão dos Escolhidos')}<div class="rubrica">PROPOSTAS 360X · GUIA DE AÇÃO</div>
 <h1>Quem precisa de apoio?</h1><p class="sub">Comece pelo que a pessoa pediu. Escolha um gesto possível e combine quando voltar. Toda ajuda aqui é voluntária, sem cobrança e aberta a quem tem outra crença.</p>
 <div class="filtros" role="group" aria-label="Filtrar desafios">${['Todos',...new Set(missoes.map(m=>m.grupo))].map((g,i)=>`<button type="button" data-grupo="${h(g)}" aria-pressed="${i===0}">${h(g)}</button>`).join('')}</div>
 <div id="painelAcoes" class="lista">${missoes.map(cartaoMissao).join('')}</div>
 <div class="convites">${irPara('dados','Dados do Brasil e cenários de futuro')}${irPara('apoio','Onde buscar apoio urgente')}</div>
 </section>${pontes()}`
}
function plano(m){
 const leit=m.leituras.map(L);
 return `<article class="wrap pagina texto plano">${voltar('desafios','Todos os desafios')}
 <div class="rubrica">PROPOSTA 360X &nbsp; / &nbsp; ${h(m.grupo)}</div><h1>${h(m.nome)}</h1>
 <p class="sub"><b>Quem apoiar?</b> ${h(m.pessoas)}</p>
 <section class="contexto"><div><h2>O problema de hoje</h2><p>${h(m.hoje)}</p></div><div><h2>Um cenário possível</h2><p>${h(m.amanha)}</p></div></section>
 <section class="roteiro"><span class="rubrica">PLANO DE CUIDADO</span><h2>Como posso ajudar?</h2>
 <p>Marque as etapas para acompanhar sua ação. Não informe dados de outras pessoas.</p>
 ${m.passos.map((s,i)=>`<label><input type="checkbox" data-etapa="${m.id}-${i}" ${etapas.has(m.id+'-'+i)?'checked':''}><span>${h(s)}</span></label>`).join('')}
 <div class="contagem"><span id="progressoMissao" role="status">${contarEtapas(m)}</span><button type="button" data-limpar-plano="${m.id}">Recomeçar</button></div>
 <p class="avisoLocal">As marcações ficam neste navegador. Marcar as três etapas não comprova que o problema foi resolvido.</p></section>
 <section class="reflexao"><div class="rubrica">NA HORA DE VOLTAR</div><h2>Como saber se ajudou?</h2><p>${h(m.ver)}</p><p class="limite"><strong>Cuidado</strong> · ${h(m.limite)}</p></section>
 <div class="referencias"><h2>Apoio e referências</h2>${fontesDe(m.fontes)}${eloDoLivro(m.elo)}<a href="#apoio">Onde buscar apoio urgente</a></div>
 <section class="outras"><h2>Leituras para este desafio</h2>${leit.map(a=>irPara('leitura/'+a.id,a.titulo)).join('')}</section>
 <div class="fim">${voltar('desafios','Outros desafios')}<button class="mais" data-comando="imprimir">${ico('imprimir')} Imprimir plano</button></div></article>`
}
const contarEtapas=m=>m.passos.filter((_,i)=>etapas.has(m.id+'-'+i)).length+' de '+m.passos.length+' etapas marcadas';
document.addEventListener('change',e=>{
 const k=e.target.dataset.etapa;
 if(!k)return;
 trocar(etapas,k);$('progressoMissao').textContent=contarEtapas(acaoPorId(k.split('-')[0]));
});
document.addEventListener('click',e=>{
 const alvo=e.target.closest('[data-grupo],[data-limpar-plano]');
 if(!alvo)return;
 if(alvo.dataset.grupo){
  document.querySelectorAll('[data-grupo]').forEach(b=>b.setAttribute('aria-pressed',b===alvo));
  $('painelAcoes').innerHTML=missoes.filter(m=>alvo.dataset.grupo==='Todos'||m.grupo===alvo.dataset.grupo).map(cartaoMissao).join('');
 }else{
  const m=acaoPorId(alvo.dataset.limparPlano);
  document.querySelectorAll('[data-etapa]').forEach(b=>{etapas.delete(b.dataset.etapa);b.checked=false});
  guardar();$('progressoMissao').textContent=contarEtapas(m)
 }
});
function barras(dados,max){
 return `<div class="barras">${dados.map(([rotulo,n])=>`<div><div class="valor"><span>${rotulo}</span><b>${n.toFixed(1).replace('.',',')}%</b></div><div class="trilho" aria-hidden="true"><div style="width:${100*n/max}%"></div></div></div>`).join('')}<div class="escala" aria-hidden="true"><span>0%</span><span>${max/2}%</span><span>${max}%</span></div></div>`
}
function dadosSociais(){
 return `<section class="wrap pagina numeros">${voltar('desafios','Guia de ação')}<span class="rubrica">DADOS E CENÁRIOS · 22 DE DEZEMBRO DE 2026</span>
 <h1>O que sabemos sobre o futuro?</h1><p class="sub">Os gráficos mostram pesquisas com datas, lugares e populações definidos. As perguntas sobre os próximos anos são hipóteses para discussão.</p>
 <div class="lista pares">
 <figure><span class="rubrica">01 &nbsp; BRASIL · DOMICÍLIOS</span><h2>Insegurança alimentar</h2><p>Parcela dos domicílios com algum grau de insegurança alimentar. Inclui os níveis leve, moderado e grave.</p>
 ${barras([['2023',27.6],['2024',24.2]],30)}
 <figcaption>Queda de <strong>3,4 pontos percentuais</strong>. Em 2024, cerca de 18,9 milhões de domicílios ainda enfrentavam essa situação. Os dados não indicam quais famílias precisam de ajuda em Sobral.</figcaption>
 <div class="referencias">${fontesDe(['alimentos'])}</div>${irPara('cuidar/mesa','Apoiar uma família')}</figure>
 <figure><span class="rubrica">02 &nbsp; BRASIL · PESSOAS · 2025</span><h2>Uso da internet</h2><p>Pessoas que usaram a internet nos três meses anteriores à pesquisa. O grupo de 60 anos ou mais também faz parte do total.</p>
 ${barras([['10 anos ou mais',90.5],['60 anos ou mais',74.5]],100)}
 <figcaption>Diferença de <strong>16 pontos percentuais</strong> em relação ao total pesquisado. Usar a internet não significa conseguir concluir um cadastro sem ajuda.</figcaption>
 <div class="referencias">${fontesDe(['internet','alternativa'])}</div>${irPara('cuidar/acesso','Testar uma alternativa sem aplicativo')}</figure></div>
 <p class="metodo">Fonte dos gráficos 1 e 2 · Pesquisa Nacional por Amostra de Domicílios Contínua, do Instituto Brasileiro de Geografia e Estatística (IBGE). As escalas e os denominadores diferem entre os gráficos.</p>
 <figure class="trabalho"><div><span class="rubrica">03 &nbsp; MUNDO · EMPREGO · 2025</span><h2>Exposição à inteligência artificial</h2><div class="quatro" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
 <p><strong>Cerca de 1 em 4</strong> pessoas ocupadas no mundo trabalha em uma ocupação com algum grau de exposição à inteligência artificial generativa.</p></div>
 <div><figcaption><b>Exposição é uma estimativa sobre tarefas.</b> Isso não significa que uma em cada quatro pessoas perderá o emprego. O estudo considera mais provável a transformação de ocupações. Esse número global não mede o desemprego em Sobral.</figcaption>
 <div class="referencias">${fontesDe(['oit'])}</div>${irPara('cuidar/trabalho','Organizar uma prática com mentoria')}</div></figure>
 <section class="horizonte"><span class="rubrica">PERGUNTAS PARA OS PRÓXIMOS ANOS</span><h2>O que faria a gente mudar de ideia?</h2>
 <p>As datas abaixo organizam revisões propostas pelo guia. Apenas a primeira janela de tempo vem de uma previsão atribuída no vídeo. Nenhuma delas anuncia um acontecimento certo.</p>
 ${[
 ['2027','Uma bolha pode estourar?','O vídeo menciona janeiro ou fevereiro. Sem definir o mercado, a dimensão da queda e a duração, a previsão é vaga. Em março, compare a afirmação registrada com os dados observados. Não use um título de vídeo para decidir investimentos.',21],
 ['2027–2028','Uma crise externa pode afetar a mesa?','Se entregas atrasarem, compare prazos, disponibilidade e substitutos com as equipes locais. Uma alta de preço, sozinha, não prova conflito. O debate sobre Taiwan não determina data para uma guerra.',22],
 ['2028–2030','Onde o aprendiz vai praticar?','Se a automação se ampliar, acompanhe oportunidades para iniciantes e horas de mentoria. Se o acesso e a aprendizagem crescerem, reavalie a hipótese de que a tecnologia fechou a entrada.',25],
 ['Até 2035','E se as máquinas parecerem cada vez mais humanas?','Teste habilidades específicas, registre erros e identifique o responsável pela revisão. Fluência não resolve o debate sobre consciência nem permite datar uma superinteligência.',31]
 ].map(([ano,t,p,id])=>`<article><div class="rubrica">${ano}</div><div><h3>${t}</h3><p>${p}</p>${irPara('leitura/'+id,L(id).titulo)}</div></article>`).join('')}</section>
 <div class="convites">${irPara('desafios','Ver os oito desafios')}${irPara('fontes','Conferir as remessas')}</div></section>`
}
function remessas(){
 return `<h2>Como o acervo cresceu</h2><p>Uma transcrição repetida conserva a leitura original. Se faltar o conteúdo do episódio, a ficha fica pendente. O PDF não é publicado.</p>
 ${[...ACERVO.remessas].reverse().map(r=>`<div class="remessa"><b>Remessa ${dois(r.numero)} · ${r.data}</b><p>${r.arquivos} arquivos recebidos, ${r.paginas} páginas. Incorporamos ${r.novos.length} leituras.</p>
 ${r.repetidos.map(id=>`<p>Transcrição repetida · <a href="#leitura/${id}">${h(L(id).titulo)}</a> já fazia parte do acervo.</p>`).join('')}
 ${r.pendencias.map(a=>`<p><b>Pendente</b> · ${h(a.fonte)}. ${h(a.motivo)}</p>`).join('')}
 <details><summary>Ver as ${r.novos.length} leituras</summary><ul>${r.novos.map(id=>`<li><a href="#leitura/${id}">${h(L(id).titulo)}</a></li>`).join('')}</ul></details></div>`).join('')}`
}
