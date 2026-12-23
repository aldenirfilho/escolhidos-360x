import {readFileSync, existsSync} from 'node:fs'
import assert from 'node:assert/strict'

const obter = nome => new URL('../'+nome, import.meta.url)
const dados = readFileSync(obter('dados/acervo.js'),'utf8')
const {edicao,trilhas,leituras} = JSON.parse(dados.trim().replace(/^const ACERVO\s*=\s*/, '').replace(/;$/, ''))
const normalizar = s => s.normalize('NFD').toLowerCase().replace(/[^a-z0-9]/g,'')
const distintos = (itens, campo) => {
  const chaves = itens.map(a=>normalizar(String(a[campo])))
  assert.equal(chaves.length, new Set(chaves).size, 'Duplicidade no campo '+campo)
}
assert.match(edicao,/^\d\d\/\d\d\/\d{4}$/)
assert.ok(leituras.length && trilhas.length)
distintos(trilhas,'id')
for (const campo of ['id','titulo','fonte']) distintos(leituras,campo)
for (const t of trilhas) {
  assert.match(t.id,/^[a-z0-9-]+$/)
  assert.ok(t.nome && t.alt && t.descricao && t.ordem.length, t.id)
  assert.ok(existsSync(obter('assets/'+t.id+'.webp')), 'Arte ausente em '+t.id)
}
const crescente = (a,b) => a-b
assert.deepEqual(trilhas.flatMap(t=>t.ordem).sort(crescente),leituras.map(a=>a.id).sort(crescente),
  'Cada leitura precisa aparecer uma única vez no percurso')
for (const a of leituras) {
  const ref = 'Leitura '+a.id
  assert.ok(Number.isInteger(a.id) && a.id>0 && Number.isInteger(a.paginas) && a.paginas>0,ref)
  for(const campo of ['titulo','fonte','resumo','pergunta','acao','oracao','nomePonte','nota'])
    assert.ok(a[campo]?.trim(),ref+' sem '+campo)
  assert.equal(a.pontos.length,10,ref)
  assert.equal(new Set(a.pontos.map(normalizar)).size,10,ref+' com repetição')
  const palavras = a.pontos.join(' ').split(/\s+/).filter(p=>/[\p{L}\p{N}]/u.test(p)).length
  assert.ok(palavras>=100 && palavras<=130,ref+' tem '+palavras+' palavras')
  assert.ok(a.pontos.some(p=>p.startsWith('Proposta 360X · ')), ref+' sem proposta')
  assert.match(a.oracao,/Em nome de Jesus Cristo, amém\.$/i,ref)
  assert.match(a.ponte,/^[a-z0-9-]+\/(?:[a-z0-9-]+\/)*(?:[a-z0-9-]+\.html)?#[a-z0-9-]+$/,ref)
}
assert.doesNotMatch(dados,/libfile_|\/Users\/|\/mnt\/|[\w.-]+@[\w.-]+\.[a-z]+/i)
console.log(trilhas.length+' trilhas, '+leituras.length+' leituras, '+leituras.length*10+' tópicos e '+leituras.reduce((n,a)=>n+a.paginas,0)+' páginas de origem.')

const {remessas}=JSON.parse(dados.trim().replace(/^const ACERVO\s*=\s*/, '').replace(/;$/, ''))
const material=readFileSync(obter('dados/missao.js'),'utf8')
const {missoes,capitulos,referencias,complementos}=JSON.parse(material.trim().replace(/^const MISSAO\s*=\s*/, '').replace(/;$/, ''))
const leitura=id=>leituras.find(a=>a.id===id)
const caminho=/^[a-z0-9-]+\/(?:[a-z0-9-]+\/)*(?:[a-z0-9-]+\.html)?#[a-z0-9-]+$/
distintos(remessas,'numero')
assert.deepEqual(remessas.flatMap(r=>r.novos).sort(crescente),leituras.map(a=>a.id).sort(crescente))
for(const r of remessas){
  assert.equal(r.arquivos,r.novos.length+r.repetidos.length+r.pendencias.length)
  assert.equal(r.paginas,[...r.novos,...r.repetidos].reduce((n,id)=>n+leitura(id).paginas,0)+r.pendencias.reduce((n,p)=>n+p.paginas,0))
  assert.ok(r.pendencias.every(p=>p.motivo && !leitura(p.id)))
}
distintos(missoes,'id')
for(const m of missoes){
  assert.match(m.id,/^[a-z]+$/)
  assert.match(m.elo[0],caminho)
  assert.equal(m.passos.length,3)
  assert.ok(m.pessoas && m.hoje && m.amanha && m.ver && m.limite)
  assert.ok(m.leituras.length && m.leituras.every(leitura))
  assert.ok(m.fontes.every(k=>Object.hasOwn(referencias,k)))
}
for(const cap of capitulos){
  assert.ok(cap.alt && cap.prece && cap.verso && cap.texto.length)
  assert.equal(cap.opcoes.length,2)
  assert.ok(existsSync(obter('assets/'+cap.foto+'.webp')))
  assert.match(cap.elo[0],caminho)
  assert.ok(missoes.some(m=>m.id===cap.missao))
}
for(const [id,refs] of Object.entries(complementos)){
  assert.ok(leitura(+id) && refs.every(k=>Object.hasOwn(referencias,k)))
}
for(const [,url] of Object.values(referencias)) assert.equal(new URL(url).protocol,'https:')
assert.doesNotMatch(material,/libfile_|\/Users\/|\/mnt\/|[\w.-]+@[\w.-]+\.[a-z]+/i)
console.log(remessas.length+' remessas, '+capitulos.length+' capítulos, '+missoes.length+' planos e '+Object.keys(referencias).length+' referências complementares.')
