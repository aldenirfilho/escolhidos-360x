'use strict';
const $=id=>document.getElementById(id);
const {trilhas,leituras,edicao}=ACERVO;
const raiz='https://aldenirfilho.github.io/realmetaverso/';
const iconData={
 busca:'<circle cx="10.6" cy="10.6" r="7.45"/><path d="m16.4 16.4 5 5"/>',
 seta:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
 voltar:'<path d="M20 12H4m7-7-7 7 7 7"/>',
 externo:'<path d="M6 18 18 6H7m11 0v11"/>',
 seguinte:'<path d="m9 6 6 6-6 6"/>',
 marcador:'<path d="M5.3 4.4a2 2 0 0 1 2-2h9.4a2 2 0 0 1 2 2v17L12 17l-6.7 4.4z"/>',
 livro:'<path d="M12 6c-2.7-1.9-6.2-2.1-10-1.5v14.4c4-.8 7.1-.4 10 1.4 2.9-1.8 6-2.2 10-1.4V4.5C18.2 3.9 14.7 4.1 12 6Zm0 0v14"/>',
 sol:'<circle cx="12" cy="12" r="4.4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2.1 2.1m11.4 11.4 2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
 estrela:'<path fill="currentColor" stroke="none" d="m12 0 2.25 9.75L24 12l-9.75 2.25L12 24l-2.25-9.75L0 12l9.75-2.25z"/>',
 menu:'<path d="M3 5h18M3 12h18M3 19h18"/>',
 sair:'<path d="M5 5l14 14M5 19 19 5"/>',
 visto:'<path d="m4 12 5 5L20 6"/>',
 tempo:'<circle cx="12" cy="12" r="9.5"/><path d="M12 6v6l4 2"/>',
 copiar:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h1"/>',
 imprimir:'<path d="M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6z"/>',
}
const ico=(k,n=20)=>`<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${iconData[k]}</svg>`;
document.querySelectorAll('[data-icone]').forEach(el=>el.outerHTML=ico(el.dataset.icone,el.dataset.icone==='externo'?15:21));
const h=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
const L=id=>leituras.find(a=>a.id===Number(id));
const T=id=>trilhas.find(t=>t.ordem.includes(Number(id)));
const dois=n=>String(n).padStart(2,'0');
const normal=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const chave='escolhidos360x:1';
let salvo=true,preferencias={};
try{preferencias=JSON.parse(localStorage.getItem(chave))||{}}catch{salvo=false}
const ids=key=>new Set((Array.isArray(preferencias[key])?preferencias[key]:[]).filter(id=>L(id)&&Number.isInteger(id)));
const favoritos=ids('favoritos'),lidos=ids('lidos');
const chavesEtapas=new Set(missoes.flatMap(m=>m.passos.map((_,i)=>m.id+'-'+i)));
const etapas=new Set((Array.isArray(preferencias.etapas)?preferencias.etapas:[]).filter(k=>chavesEtapas.has(k)));
let tamanho=[0,1,2].includes(preferencias.tamanho)?preferencias.tamanho:0;
let dislexia=!!preferencias.dislexia,escuro=!!preferencias.escuro;
let ultimo=L(preferencias.ultimo)?.id||null;
let lote=0,busca='',filtro='',origem='',avisoTimer,oracaoAtiva;
function informar(t){
 $('aviso').textContent=t;clearTimeout(avisoTimer);avisoTimer=setTimeout(()=>$('aviso').textContent='',3500);
}
function guardar(){
 try{localStorage.setItem(chave,JSON.stringify({etapas:[...etapas],favoritos:[...favoritos],lidos:[...lidos],ultimo,tamanho,dislexia,escuro}));salvo=true}
 catch{salvo=false;informar('Armazenamento indisponível. As escolhas valem só nesta aba.')}
}
function visual(){
 document.body.classList.toggle('noturno',escuro);document.body.classList.toggle('dislexia',dislexia);
 document.documentElement.style.setProperty('--escala',[1,1.13,1.25][tamanho]);
 $('contador').hidden=!favoritos.size;$('contador').textContent=favoritos.size;
}
function externo(url,txt){return `<a href="${h(url)}" target="_blank" rel="noopener noreferrer">${h(txt)} ${ico('externo',16)}</a>`}
function voltar(hash,rotulo){return `<a class="voltar" href="#${h(hash)}">${ico('voltar',17)}${h(rotulo)}</a>`}
function salvar(id,longo=false){
 const ok=favoritos.has(id),rot=ok?'Remover dos salvos':'Salvar leitura';
 return `<button class="guardar ${longo?'longo':''}" data-comando="salvar" data-id="${id}" aria-label="${rot} · ${h(L(id).titulo)}" aria-pressed="${ok}" title="${rot}">${ico('marcador',19)}${longo?(ok?'Salvo':'Salvar'):''}</button>`
}
function hoje(){
 const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)%leituras.length;
}
function sugestao(){
 if(ultimo&&!lidos.has(ultimo))return L(ultimo);
 const ordem=trilhas.flatMap(t=>t.ordem);
 return L(ordem.find(id=>!lidos.has(id))||ordem[0])
}
function capa(t){
 return `<a class="trilha" href="#trilha/${t.id}">
 <img src="assets/${t.id}.webp" alt="${h(t.alt)}" width="790" height="527">
 <div class="trilhaNome"><h3>${h(t.nome)}</h3><span>${t.ordem.length} leituras</span>${ico('seta',20)}</div></a>`
}
function inicio(){
 const a=sugestao(),primeira=!ultimo&&!lidos.size;
 return `<section class="hero"><img class="paisagem" fetchpriority="high" src="assets/amanhecer.webp" alt="Um peregrino caminha pela montanha rumo a uma capela ao nascer do sol.">
 <div class="wrap"><div class="chamada">
 <div class="sobretitulo"><span></span>${ico('estrela',15)} FÉ E SERVIÇO AO PRÓXIMO</div>
 <h1>Caminho dos<br><em>Escolhidos</em></h1>
 <p>Guiados pela fé em Deus e pelo exemplo de Jesus Cristo, aprendemos a proteger o próximo e a abrir oportunidades.</p>
 <div class="acoes"><a class="botao ouro" href="#${primeira?'missao':'leitura/'+a.id}">${ico('livro',21)}${primeira?'Conhecer a missão':lidos.size===leituras.length?'Reler a jornada':'Continuar leitura'}${ico('seta',18)}</a>
 <button class="botao vidro" data-comando="orar">${ico('sol')}Oração de hoje</button></div>
 </div></div></section>
 <section class="wrap atalhosGuia" aria-label="Percursos do guia">
 <a href="#historia/1"><span>${ico('livro',23)}</span><div><small>CONTO ILUSTRADO</small><strong>A cadeira vazia</strong></div>${ico('seta',18)}</a>
 <a href="#desafios"><span>${ico('sol',24)}</span><div><small>OITO DESAFIOS</small><strong>Como posso ajudar?</strong></div>${ico('seta',18)}</a>
 <a href="#dados"><span><svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 20V12M11 20V4M18 20V8"/></svg></span><div><small>BRASIL E MUNDO</small><strong>Dados e cenários</strong></div>${ico('seta',18)}</a>
 </section>
 <section class="wrap bloco trilhas" id="trilhas"><div class="linhaTitulo"><h2>Trilhas de leitura</h2><a class="mais" href="#biblioteca">${leituras.length} leituras ${ico('seta',19)}</a></div>
 <div class="capas">${trilhas.map(capa).join('')}</div>
 <div class="novas">${irPara('novas','Ver as '+ACERVO.remessas.at(-1).novos.length+' leituras da última remessa')}</div>
 </section>
 ${vitrine()}
 <section class="wrap acolher"><div class="emblema">${ico('estrela',36)}</div><div><h2>O que significa ser escolhido?</h2>
 <p>Aqui, ser escolhido é se sentir chamado a servir. Às vezes, isso começa ao escutar alguém sem pressa, admitir um erro ou aceitar ajuda. Toda pessoa é bem-vinda, inclusive quem está em dúvida.</p>
 <a class="mais" href="#sobre">Conhecer o guia ${ico('seta',17)}</a></div></section>
 <section class="wrap bloco"><div class="linhaTitulo"><h2>Para refletir hoje</h2><a class="mais" href="#salvos">Meus salvos ${ico('marcador',17)}</a></div>
 <div class="lista">${[leituras[hoje()],leituras[(hoje()+6)%leituras.length],leituras[(hoje()+13)%leituras.length]].map(cartao).join('')}</div></section>
 ${pontes()}`
}
function cartao(a){
 const t=T(a.id);
 return `<article class="cartao"><div class="info"><span>${h(t.nome)}</span>${salvar(a.id)}</div>
 <h3><a href="#leitura/${a.id}">${h(a.titulo)}</a></h3><p>${h(a.resumo)}</p>
 <div class="rodapeCartao">${lidos.has(a.id)?ico('visto',17)+' Concluída':ico('tempo',16)+' 1 min'}<span>${ico('seta')}</span></div></article>`
}
function trilha(t){
 const n=t.ordem.filter(k=>lidos.has(k)).length;
 return `<section class="wrap pagina">${voltar('trilhas','Todas as trilhas')}
 <div class="cabTrilha"><div><span class="rubrica">TRILHA ${dois(trilhas.indexOf(t)+1)}</span><h1>${h(t.nome)}</h1>
 <p>${h(t.descricao)}</p><small>${n} de ${t.ordem.length} leituras concluídas</small>
 <progress aria-label="Progresso da trilha" max="${t.ordem.length}" value="${n}"></progress></div>
 <img src="assets/${t.id}.webp" alt="${h(t.alt)}"></div>
 <div class="lista pares">${t.ordem.map(id=>cartao(L(id))).join('')}</div></section>
 ${pontes()}`
}
function biblioteca(apenas){
 return `<section class="wrap pagina">${voltar('inicio','Início')}
 <h1>${apenas?'Leituras salvas':'Biblioteca'}</h1>
 <p class="sub">${apenas?'Seus marcadores ficam neste navegador.':'Encontre uma leitura pelo assunto, por alguma palavra da mensagem ou pelo título original.'}</p>
 ${apenas?'':'<div class="filtros" role="group" aria-label="Selecionar remessa"><button data-lote="0" aria-pressed="'+!lote+'">Todas as leituras</button><button data-lote="'+ACERVO.remessas.at(-1).numero+'" aria-pressed="'+!!lote+'">Última remessa</button><a href="#fontes">Fontes e critérios</a></div>'}
 <div class="pesquisa"><label>${ico('busca',22)}<input type="search" id="termo" aria-label="Buscar por palavra ou título" placeholder="Buscar por palavra ou título…" value="${h(busca)}"></label>
 <select id="filtro" aria-label="Filtrar por trilha"><option value="">Todas as trilhas</option>${trilhas.map(t=>`<option value="${t.id}" ${filtro===t.id?'selected':''}>${h(t.nome)}</option>`).join('')}</select>
 </div><div class="contagem"><span id="quantidade" role="status"></span><button id="limpar" data-comando="limpar" hidden>Limpar filtros</button></div><div class="lista" id="encontrados"></div></section>`
}
function buscar(){
 const palavras=normal(busca.trim()).split(/\s+/),apenas=location.hash==='#salvos';
 const achados=leituras.filter(a=>{
  if(!apenas&&lote&&!ACERVO.remessas.find(r=>r.numero===lote)?.novos.includes(a.id))return false;
  if(apenas&&!favoritos.has(a.id)||filtro&&T(a.id).id!==filtro)return false;
  const s=normal([a.titulo,a.resumo,a.fonte,T(a.id).nome,a.pergunta,a.acao,...a.pontos].join(' '));
  return palavras.every(p=>s.includes(p))
 });
 $('limpar').hidden=!filtro&&!busca;$('quantidade').textContent=achados.length+(achados.length===1?' leitura':' leituras');
 $('encontrados').innerHTML=achados.length?achados.map(cartao).join(''):apenas&&!favoritos.size?
 `<div class="vazio">${ico('marcador',33)}<h3>Seu lugar para guardar leituras</h3><p>Toque no marcador de uma leitura para voltar a ela depois.</p><a href="#biblioteca" class="botao verde">Abrir a biblioteca ${ico('seta',18)}</a></div>`:
 `<div class="vazio"><h3>Nenhuma leitura encontrada</h3><p>Experimente uma palavra mais curta ou procure em todas as trilhas.</p><button class="botao verde" data-comando="limpar">Mostrar todas</button></div>`
}
const apoioLinks=[
 [[1],'Ministério da Saúde · Prevenção do suicídio','https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/suicidio-prevencao'],
 [[2],'Ministério da Saúde · Sinais de alerta de infarto','https://bvsms.saude.gov.br/sbc-lanca-material-educativo-para-orientar-pacientes-sobre-sinais-de-alerta-do-infarto/'],
 [[3],'Apocalipse 20 · Nova Tradução na Linguagem de Hoje','https://www.bible.com/bible/211/REV.20'],
 [[8,9,12],'Mayo Clinic · Avaliação do transtorno da personalidade narcisista (em inglês)','https://www.mayoclinic.org/diseases-conditions/narcissistic-personality-disorder/diagnosis-treatment/drc-20366690'],
 [[17],'Serviço Nacional de Saúde britânico · Formigamentos recorrentes (em inglês)','https://www.nhs.uk/symptoms/pins-and-needles/'],
 [[5,11,13,14,15,16,18],'Institutos Nacionais de Saúde dos EUA · Práticas complementares (em inglês)','https://www.nccih.nih.gov/health/are-you-considering-a-complementary-health-approach']
];
const apoio=id=>apoioLinks.filter(([ids])=>!id||ids.includes(id)).map(([,nome,url])=>`<p>${externo(url,nome)}</p>`).join('');
function pontes(){
 return `<section class="pontes"><div class="wrap"><div><span class="rubrica">REALMETAVERSO</span><h2>Da leitura ao gesto</h2><p>Três propostas do Realmetaverso para praticar a escuta, cuidar de si e oferecer ajuda.</p></div>
 <div class="atalhos">${[['concordia/#gestos','Seis gestos de dois minutos'],['meio-consciente/#art-3','Leitura Serena'],['biblia365/#mesa','Bíblia Sem Jaula 365']].map(([href,nome])=>externo(raiz+href,nome)).join('')}</div></div></section>`
}
function rezar(a){
 return `<div class="prece"><div class="rubrica">${ico('sol',19)} ORAÇÃO</div>
 <p>${h(a.oracao)}</p><button class="mais" data-comando="copiar" data-id="${a.id}">${ico('copiar',16)} Copiar oração</button></div>`
}
function leitura(a){
 const t=T(a.id),ord=trilhas.flatMap(t=>t.ordem);
 const seg=L(ord[ord.indexOf(a.id)+1]);ultimo=a.id;guardar();
 let origemLink=origem.startsWith('cuidar/')&&acaoPorId(origem.split('/')[1])?voltar(origem,'Plano de cuidado'):origem==='dados'?voltar('dados','Dados e cenários'):origem==='biblioteca'||origem==='novas'||origem==='salvos'?voltar(origem,origem==='salvos'?'Salvos':'Biblioteca'):voltar('trilha/'+t.id,t.nome);
 return `<div class="wrap pagina texto"><div class="linhaTitulo">${origemLink}<div class="acoes">${salvar(a.id,true)}<button class="ico" data-comando="imprimir" aria-label="Imprimir leitura" title="Imprimir">${ico('imprimir',21)}</button></div></div>
 <article>
 <div class="rubrica"><a href="#trilha/${t.id}">${h(t.nome)}</a> · LEITURA ${dois(t.ordem.indexOf(a.id)+1)} · 1 MIN</div>
 <h1>${h(a.titulo)}</h1><p class="sub">${h(a.resumo)}</p>
 <img class="leituraImg" src="assets/${t.id}.webp" alt="${h(t.alt)}">
 <ol class="pontos">${a.pontos.map((p,i)=>`<li><span>${dois(i+1)}</span><div>${p.startsWith('Proposta 360X · ')?'<strong>Proposta 360X</strong> · '+h(p.slice('Proposta 360X · '.length)):h(p)}</div></li>`).join('')}</ol>
 <div class="reflexao"><div class="rubrica">PARA REFLETIR</div><h2>${h(a.pergunta)}</h2><h3>Um gesto para hoje</h3><p>${h(a.acao)}</p>
 <div class="ponte">No Realmetaverso &nbsp; ${externo(raiz+a.ponte,a.nomePonte)}</div>
 ${caminhoDoLeitor(a)}</div>
 ${rezar(a)}
 <details class="fonte"><summary>Texto de origem e notas de leitura</summary>
 <p><b>${h(a.fonte)}</b></p><p>Transcrição em PDF · ${a.paginas} páginas · Registro ${dois(a.id)}</p>
 <p>${h(a.nota)}</p>${apoio(a.id)}<div class="referencias">${fontesDe(complementos[a.id])}</div><a href="#fontes">Critérios editoriais</a></details>
 <div class="fim"><button class="botao verde" data-comando="feito" data-id="${a.id}" aria-pressed="${lidos.has(a.id)}">${ico('visto',18)}${lidos.has(a.id)?'Leitura concluída':'Marcar como lida'}</button>
 <a href="#${seg?'leitura/'+seg.id:'trilhas'}" class="mais">${seg?'Próxima leitura':'Ver as trilhas'} ${ico('seta',19)}</a></div>
 </article></div>`
}
function editorial(rot){
 const intro=`<p>Escolhidos 360X é um guia gratuito de espiritualidade cristã aberto a todas as pessoas. Usamos a palavra “escolhidos” como um convite a amar, aprender e servir. Ninguém precisa exibir sinais especiais para participar.</p>
 <h2>O elo com o Realmetaverso</h2><p>Na história <a href="#missao">A cadeira vazia</a>, a parábola do bom samaritano inspira um grupo de Sobral a proteger pessoas e reabrir oportunidades. Conheça os <a href="#desafios">planos de cuidado</a> ou explore os <a href="#dados">dados e cenários</a>. As ilustrações são interpretações artísticas criadas com auxílio de inteligência artificial.</p>
 <h2>Uma leitura de cada vez</h2><p>Comece pelo assunto que faz sentido hoje. Cada capítulo traz dez pontos, uma pergunta, um gesto possível e uma oração escrita para este guia. Você tem liberdade para adaptar a prática ou deixar a oração para outro momento.</p>
 <h2>Um espaço seu</h2><p>Sem conta, publicidade ou rastreadores próprios. Os marcadores, o último capítulo, as leituras concluídas, as etapas dos planos e os ajustes de texto ficam no navegador deste aparelho. Eles não se sincronizam entre aparelhos.</p>
 <button class="mais" data-comando="apagar">Apagar minhas escolhas deste navegador</button>`;
 const fontes=`<p>Esta edição reúne ${leituras.length} leituras a partir de ${leituras.reduce((n,a)=>n+a.paginas,0)} páginas de transcrições. A edição de ${edicao} mantém leituras separadas quando os vídeos abordam o mesmo assunto por perspectivas diferentes.</p>
 ${remessas()}
 <h2>Como lemos as mensagens</h2>
 <p>Os textos resumem mensagens religiosas, conversas científicas e comentários sobre economia, tecnologia e política. Cada leitura distingue o relato da fonte e as propostas do guia. Os cenários são hipóteses. As notas de cada leitura identificam a transcrição usada, trechos incompletos e limites das afirmações. Os arquivos originais permanecem fora do site.</p>
 <p>O título de cada vídeo identifica a fonte. Palavras atribuídas a uma pessoa, promessas proféticas e interpretações sobre a saúde precisam de verificação própria. Uma experiência espiritual pode ter significado pessoal sem demonstrar por si só uma causa ou previsão.</p>
 <p>Os trechos marcados como <b>Proposta 360X</b> são sugestões de prática inspiradas no Realmetaverso, um projeto de ficção e reflexão. Orações e exercícios são opcionais e foram escritos para este guia.</p>
 <h2>Leituras de apoio</h2>${apoio()}<div class="referencias">${fontesDe(Object.keys(referencias))}</div>
 <h2>Índice das transcrições</h2><ol class="catalogo">${leituras.map(a=>`<li value="${a.id}"><a href="#leitura/${a.id}">${h(a.fonte)}</a> · ${a.paginas} p.</li>`).join('')}</ol>`;
 const ajuda=`<p>Você pode pedir companhia e procurar atendimento de saúde enquanto mantém sua vida de fé. A oração pode acompanhar esse cuidado.</p>
 <h2>Se houver perigo imediato</h2><p>No Brasil, diante de violência em curso ou perigo imediato, ligue <a href="tel:190">190</a> para a Polícia Militar. O <a href="tel:100">Disque 100</a> recebe denúncias de violações de direitos humanos.</p><div class="referencias">${fontesDe(['denuncia','urgencia'])}</div><p>Em risco imediato de suicídio, não deixe a pessoa sozinha. Procure um serviço de emergência. No Brasil, ligue para o Serviço de Atendimento Móvel de Urgência, <a href="tel:192">SAMU 192</a>.</p>
 <p>Em caso de aperto súbito e intenso no peito, ligue para o <a href="tel:192">192</a> sem esperar passar.</p>
 <h2>Quando a mensagem pesa</h2><p>Se uma leitura provocar medo, pressa ou vontade de se isolar, faça uma pausa. Converse com alguém de confiança. Se o sofrimento persistir, procure a unidade de saúde da sua região.</p>
 <p>Um caminho no Realmetaverso · ${externo(raiz+'meio-consciente/#art-5','Dupla Proteção')}</p>
 <h2>Orientações do Ministério da Saúde</h2>${apoio(1)}${apoio(2)}`;
 const [titulo,corpo]=({sobre:['Sobre o guia',intro],fontes:['Fontes e critérios',fontes],apoio:['Onde buscar apoio',ajuda]})[rot];
 return `<section class="wrap pagina texto artigo">${voltar('inicio','Início')}<h1>${titulo}</h1>${corpo}</section>${pontes()}`;
}
function abrir(titulo,corpo){
 $('painel').innerHTML=`<div class="linhaTitulo"><h2 id="nomeJanela">${h(titulo)}</h2><button class="ico" aria-label="Fechar" data-comando="fechar">${ico('sair',23)}</button></div>${corpo}`;
 if(!$('janela').open)$('janela').showModal()
}
function orar(i){
 oracaoAtiva=(i+leituras.length)%leituras.length;
 const a=leituras[oracaoAtiva];
 abrir(oracaoAtiva===hoje()?'Oração de hoje':'Momento de oração',`<p class="assunto">${h(a.titulo)}</p>${rezar(a)}<div class="fim"><button class="mais" data-comando="outra">Outra oração</button><a class="mais" href="#leitura/${a.id}">Ler a reflexão ${ico('seta',16)}</a></div>`)
}
function ajustes(){
 abrir('Preferências de leitura',`<fieldset><legend>Tamanho do texto</legend><div class="opcoes">${['Padrão','Grande','Maior'].map((k,i)=>`<button data-comando="tamanho" data-id="${i}" aria-pressed="${tamanho===i}">${k}</button>`).join('')}</div></fieldset>
 <label class="check"><input id="dislexia" type="checkbox" ${dislexia?'checked':''}> Fonte OpenDyslexic</label>
 <label class="check"><input id="escuro" type="checkbox" ${escuro?'checked':''}> Modo escuro</label>
 <p class="avisoLocal">${salvo?'Os ajustes ficam neste navegador.':'Os ajustes valem só nesta aba.'}</p><button class="botao verde" data-comando="fechar">Concluir</button>`)
}
let anterior='';
function menu(aberto){
 $('atalhos').classList.toggle('aberto',aberto);
 const b=document.querySelector('[data-comando="menu"]');
 b.setAttribute('aria-expanded',aberto);b.innerHTML=ico(aberto?'sair':'menu',22);
}
function ir(){
 const hash=location.hash.slice(1)||'inicio';
 const [rot,id]=hash.split('/');
 menu(false);
 if($('janela').open)$('janela').close();
 let html='',dest='inicio';
 if(!anterior.startsWith('leitura/'))origem=anterior;
 if(rot==='leitura'&&L(id)){html=leitura(L(id));dest='biblioteca'}
 else if(rot==='trilha'&&trilhas.some(t=>t.id===id)){html=trilha(trilhas.find(t=>t.id===id));dest='trilhas'}
 else if(['biblioteca','salvos','novas'].includes(rot)){
  if(!anterior.startsWith('leitura/')){busca=filtro='';lote=0}
  lote=rot==='novas'?ACERVO.remessas.at(-1).numero:0;
  html=biblioteca(rot==='salvos');dest=rot==='novas'?'biblioteca':rot
 }
 else if(rot==='missao'){html=missao();dest='missao'}
 else if(rot==='historia'&&Number.isInteger(+id)&&capitulos[+id-1]){html=cena(+id);dest='missao'}
 else if(rot==='desafios'){html=desafios();dest='desafios'}
 else if(rot==='cuidar'&&acaoPorId(id)){html=plano(acaoPorId(id));dest='desafios'}
 else if(rot==='dados'){html=dadosSociais();dest='desafios'}
 else if(['fontes','sobre','apoio'].includes(rot)){html=editorial(rot);dest=''}
 else{html=inicio();if(rot==='trilhas')dest=rot}
 anterior=hash;
 $('conteudo').innerHTML=html;
 if($('termo'))buscar();
 document.querySelectorAll('header a:not(.marca)').forEach(a=>{
  if(a.getAttribute('href')==='#'+dest)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
 });
 document.title=($('conteudo').querySelector('h1')?.innerText.replace(/\s+/g,' ')||'Guia')+' · Escolhidos 360X';
 $('conteudo').focus({preventScroll:true});window.scrollTo(0,0);
 if(rot==='trilhas')$('trilhas').scrollIntoView();
}
function trocar(set,id){
 if(set.has(id))set.delete(id);else set.add(id);
 guardar();visual()
}
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-comando]'),a=e.target.closest('a');
 if(e.target===$('janela'))$('janela').close();
 if(a){
  if($('janela').open)$('janela').close();
  menu(false);
  if(a.hash==='#conteudo'&&a.getAttribute('href')==='#conteudo'){e.preventDefault();$('conteudo').focus();return}
  if(a.hash&&a.hash===location.hash&&a.getAttribute('href').startsWith('#')){e.preventDefault();ir()}
  return
 }
 if(e.target.matches('[data-lote]')){
  lote=Number(e.target.dataset.lote);
  anterior=lote?'novas':'biblioteca';history.replaceState(null,'','#'+anterior);
  document.querySelectorAll('[data-lote]').forEach(el=>el.setAttribute('aria-pressed',el===e.target));buscar();return
 }
 if(!b){if(!e.target.closest('header'))menu(false);return}
 const id=Number(b.dataset.id);
 switch(b.dataset.comando){
  case 'menu':menu(b.getAttribute('aria-expanded')!=='true');break;
  case 'fechar':$('janela').close();break;
  case 'ajustes':menu(false);ajustes();break;
  case 'tamanho':
   tamanho=id;guardar();visual();
   document.querySelectorAll('.opcoes button').forEach(el=>el.setAttribute('aria-pressed',el===b));break;
  case 'orar':orar(hoje());break;
  case 'outra':orar(oracaoAtiva+1);$('painel').querySelector('[data-comando="outra"]').focus();break;
  case 'copiar':
   try{await navigator.clipboard.writeText(L(id).oracao);b.textContent='Oração copiada'}
   catch{b.textContent='Selecione a oração para copiar';const sel=window.getSelection();sel.selectAllChildren(b.closest('.prece').querySelector('p'))}break;
  case 'apagar':abrir('Limpar este aparelho?',`<p>Você apagará os marcadores, as leituras concluídas, as etapas dos planos e os ajustes deste guia no navegador atual.</p><div class="fim"><button class="mais" data-comando="fechar">Cancelar</button><button class="botao verde" data-comando="confirmar">Apagar escolhas</button></div>`);break;
  case 'confirmar':
   favoritos.clear();lidos.clear();etapas.clear();ultimo=null;dislexia=escuro=false;tamanho=0;
   try{localStorage.removeItem(chave)}catch{}visual();$('janela').close();informar('Escolhas apagadas.');break;
  case 'busca':
   menu(false);lote=0;busca=filtro='';
   if(location.hash!=='#biblioteca'){location.hash='biblioteca';window.addEventListener('hashchange',()=>$('termo')?.focus(),{once:true})}
   else{document.querySelector('[data-lote="0"]')?.click();$('termo').value=$('filtro').value='';buscar();$('termo').focus()}break;
  case 'limpar':
   document.querySelector('[data-lote="0"]')?.click();busca=filtro=$('termo').value=$('filtro').value='';buscar();$('termo').focus();break;
  case 'salvar':
   trocar(favoritos,id);
   if(location.hash==='#salvos'){buscar();$('termo').focus({preventScroll:true})}
   else {const longo=b.classList.contains('longo');const pai=b.parentElement;b.outerHTML=salvar(id,longo);pai.querySelector('.guardar')?.focus({preventScroll:true})}
   if(salvo)informar(favoritos.has(id)?'Leitura salva neste navegador.':'Leitura removida dos salvos.');break;
  case 'feito':trocar(lidos,id);b.setAttribute('aria-pressed',lidos.has(id));b.innerHTML=ico('visto',18)+(lidos.has(id)?'Leitura concluída':'Marcar como lida');break;
  case 'imprimir':window.print();break;
 }
});
document.addEventListener('input',e=>{
 if(e.target.id==='termo'){busca=e.target.value;buscar()}
});
document.addEventListener('change',e=>{
 const el=e.target;
 if(el.id==='filtro'){filtro=el.value;buscar()}
 else if(['dislexia','escuro'].includes(el.id)){
  if(el.id==='dislexia')dislexia=el.checked;else escuro=el.checked;
  guardar();visual()
 }
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('atalhos').classList.contains('aberto')){menu(false);document.querySelector('[data-comando="menu"]').focus()}});
window.addEventListener('hashchange',ir);
if('scrollRestoration' in history)history.scrollRestoration='manual';
visual();ir();
