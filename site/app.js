/* Engenharia de Software · Anotações
   Site estático: lê site/dados.json e os arquivos .md das aulas. */

const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const GH_ICON = '<svg class="gh-ic" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';
const REPO = 'https://github.com/luccas03x/Engenharia-de-Software';

let D = [];          // disciplinas
let BUSCA = null;    // índice de busca (carregado sob demanda)
let CERT = [];       // certificados: extensão e DUAL (site/certificados.json) + microcertificados do bacharelado (MICRO)
let filtro = null;   // semestre selecionado na tela inicial (null = todos, 'bacharelado' = 1º ao 8º, 0 = extensão, -1 = cursos DUAL)

/* ---------- capas ---------- */
const HUE = [280, 25, 330, 140, 200, 260, 170, 350, 45, 300, 0, 215];
function capaSvg(i, w, h) {
  const hu = HUE[i % HUE.length];
  let r = i * 9301 + 49297;
  const rnd = () => (r = (r * 9301 + 49297) % 233280) / 233280;
  const pts = [...Array(16)].map(() => [rnd() * w, rnd() * h]);
  let s = `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="g${i}-${w}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${hu},70%,22%)"/><stop offset="1" stop-color="hsl(${(hu + 40) % 360},80%,45%)"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#g${i}-${w})"/>`;
  const lim = w / 3.2;
  pts.forEach((a, j) => pts.slice(j + 1).forEach(b => {
    const d = Math.hypot(a[0] - b[0], a[1] - b[1]);
    if (d < lim) s += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="rgba(255,255,255,${(.35 * (1 - d / lim)).toFixed(2)})"/>`;
  }));
  pts.forEach(p => s += `<circle cx="${p[0]}" cy="${p[1]}" r="2" fill="rgba(255,255,255,.7)"/>`);
  return s + '</svg>';
}
// Se existir uma imagem em assets/capas/<slug>.jpg (campo "capa" no dados.json), ela é usada no lugar da capa gerada.
function capa(c, w, h) {
  const i = c.cor ?? D.indexOf(c);
  if (c.capa) return { style: `style="background-image:linear-gradient(180deg,rgba(15,10,26,.05),rgba(15,10,26,.55)),url('${c.capa}')"`, svg: '' };
  return { style: '', svg: capaSvg(i, w, h) };
}

/* ---------- utilidades ---------- */
const SEMS = () => [...new Set(D.map(c => c.sem))].filter(s => s > 0).sort((a, b) => a - b);
const temExt = () => D.some(c => c.sem === 0);
const temDual = () => D.some(c => c.sem === -1);
const DUAL = c => c.sem === -1;   // cursos DUAL: externos, pedidos pelos professores
const semNome = s => s > 0 ? `${s}º semestre` : s === 0 ? 'Extensão' : 'Cursos DUAL';
const semCurto = c => c.sem > 0 ? `${c.sem}º sem · ${c.ano}` : c.sem === 0 ? `Extensão · ${c.ano}` : `DUAL · ${c.ano}`;
function faixaSems() {
  const s = SEMS(), partes = [];
  for (let i = 0; i < s.length; i++) {
    let j = i; while (j + 1 < s.length && s[j + 1] === s[j] + 1) j++;
    partes.push(j > i ? `do ${s[i]}º ao ${s[j]}º` : `do ${s[i]}º`); i = j;
  }
  return partes.join(' e ') + ' semestre';
}
// carga horária do histórico da faculdade (disciplinas obrigatórias e extensão); as horas DUAL vêm de cada curso
const H_BACHARELADO = 2840, H_EXTENSAO = 411;   // 333h + 30h + 48h
const horasDual = () => D.filter(DUAL).reduce((s, c) => s + (parseInt(c.carga) || 0), 0);
const horas = h => h.toLocaleString('pt-BR') + 'h';
const nMats = c => c.aulas.reduce((s, a) => s + a.mats.length, 0);
const totalAulas = () => D.reduce((s, c) => s + c.aulas.length, 0);
const totalMats = () => D.reduce((s, c) => s + nMats(c), 0);
const bySlug = slug => D.find(c => c.slug === slug);
const btnMat = (m, big) => `<a class="btn${big ? ' big' : ''}" href="${esc(m.f)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">📄 ${m.t}</a>`;

const CERT_TIPOS = [['bacharelado', 'Bacharelado'], ['extensao', 'Extensão'], ['dual', 'Cursos DUAL']];
// microcertificados das disciplinas: o portal da faculdade mostra "Concluído", mas o PDF ainda não baixa.
// Quando o PDF sair, ele entra em certificados.json e a linha daqui é apagada.
const MICRO = {
  'analise-dos-fenomenos-fisicos-da-natureza': ['160 horas', '08/07/2023'],
  'medicao-em-ciencias-e-representacao-grafica': ['160 horas', '08/07/2023'],
  'organizacao-de-computadores-e-sistemas-operacionais': ['160 horas', '29/12/2023'],
  'programacao-de-solucoes-computacionais': ['160 horas', '15/12/2023'],
  'modelos-metodos-e-tecnicas-de-engenharia-de-software': ['160 horas', '04/07/2024'],
  'fenomenos-eletricos-magneticos-e-oscilatorios': ['160 horas', '24/12/2024'],
  'modelagem-e-simulacao-de-sistemas-eletricos-e-magneticos': ['160 horas', '24/12/2024'],
  'analise-de-dados-e-big-data': ['160 horas', '08/07/2025'],
  'gestao-em-tecnologia-da-informacao': ['160 horas', '08/07/2025'],
  'inteligencia-artificial': ['160 horas', '22/12/2025'],
  'sistemas-computacionais-e-seguranca': ['160 horas', '22/12/2025'],
  'sistemas-automatizados': ['160 horas', '09/07/2026'],
  'sistemas-computacionais': ['160 horas', '09/07/2026'],
};
const certDe = c => CERT.find(x => x.curso === c.slug);

/* ---------- barra lateral ---------- */
function sidebar(ativo) {
  const sems = [...SEMS(), ...(temExt() ? [0] : []), ...(temDual() ? [-1] : [])].map(s =>
    `<a href="#/semestre/${s}" class="${ativo === 's' + s ? 'on' : ''}">${semNome(s)}<span>${D.filter(c => c.sem === s).length + (s === TCC_SEM ? 1 : 0)}</span></a>`).join('');
  $('#sidebar').innerHTML = `
    <a class="logo" href="#/"><i><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/><path d="M22 10v6"/></svg></i><div>Anotações<small>Engenharia de Software</small></div></a>
    <nav class="nav">
      <a href="#/" class="${ativo === 'home' ? 'on' : ''}">Início</a>
      <a href="#/materiais" class="${ativo === 'mat' ? 'on' : ''}">Materiais<span>${totalMats()}</span></a>
      <a href="#/linha-do-tempo" class="${ativo === 'tl' ? 'on' : ''}">Linha do tempo</a>
    </nav>
    <div class="nav-t">Cursos</div>
    <nav class="nav">${sems}</nav>
    ${CERT.length ? `<div class="nav-t">Certificados</div>
    <nav class="nav">${CERT_TIPOS.map(([t, nome]) => `<a href="#/certificados/${t}" class="${ativo === 'c' + t ? 'on' : ''}">${nome}<span>${CERT.filter(x => x.tipo === t).length}</span></a>`).join('')}</nav>` : ''}`;
}

const temaClaro = () => document.documentElement.dataset.theme === 'light';
function trocarTema() {
  const claro = !temaClaro();
  if (claro) document.documentElement.dataset.theme = 'light'; else delete document.documentElement.dataset.theme;
  try { localStorage.setItem('tema', claro ? 'claro' : 'escuro'); } catch (e) { /* sem armazenamento: vale só nesta visita */ }
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', claro ? '#f6f3fb' : '#0f0a1a');
  const b = $('#tema'); if (b) b.textContent = claro ? '🌙' : '☀️';
}
document.addEventListener('click', e => { if (e.target.closest('#tema')) trocarTema(); });

function topo(placeholder) {
  return `<div class="top">
    <label class="search">🔎 <input id="q" type="search" autocomplete="off" placeholder="${esc(placeholder)}"><kbd>/</kbd></label>
    <button class="tema" id="tema" type="button" title="Alternar tema claro/escuro" aria-label="Alternar tema claro/escuro">${temaClaro() ? '🌙' : '☀️'}</button>
    <a class="gh" href="${REPO}" target="_blank" rel="noopener">${GH_ICON} GitHub</a>
    <div class="results" id="results" hidden></div>
  </div>`;
}

/* ---------- telas ---------- */
function telaInicio() {
  sidebar(filtro === null ? 'home' : 's' + filtro);
  const lista = D.filter(c => filtro === null || c.sem === filtro || (filtro === 'bacharelado' && c.sem > 0));
  // D.length + 1: o TCC também conta como disciplina, mas não fica em dados.json
  const stats = [['📚', D.length + 1, 'Disciplinas'], ['📝', totalAulas(), 'Aulas anotadas'], ['📎', totalMats(), 'Slides e PDFs'],
    ['🎓', horas(H_BACHARELADO), 'Bacharelado'], ['🏅', horas(H_EXTENSAO + horasDual()), 'Extensão e DUAL']];
  $('#main').innerHTML = topo(`Buscar em ${totalAulas()} aulas, fórmulas, conceitos…`) + `
    <section class="hero">
      <small>ANOTAÇÕES DE AULA</small>
      <h1>Engenharia de Software</h1>
      <p>Universidade São Judas Tadeu · 2023 – 2026</p>
      <p class="desc">Área da engenharia e da computação voltada à especificação, ao desenvolvimento e à manutenção de software, com práticas de gerência de projetos que garantem organização, produtividade e qualidade.</p>
    </section>
    <div class="stats">${stats.map(s => `<div class="stat"><div class="ic">${s[0]}</div><div><b>${s[1]}</b><span>${s[2]}</span></div></div>`).join('')}</div>
    <div class="bar">
      <h2>Meus Cursos</h2>
      <div class="chips">
        <a class="chip ${filtro === null ? 'on' : ''}" href="#/">Todos</a>
        ${SEMS().map(s => `<a class="chip ${filtro === s ? 'on' : ''}" href="#/semestre/${s}">${s}º</a>`).join('')}
        <a class="chip ${filtro === 'bacharelado' ? 'on' : ''}" href="#/semestre/bacharelado">Bacharelado</a>
        ${temExt() ? `<a class="chip ${filtro === 0 ? 'on' : ''}" href="#/semestre/0">Extensão</a>` : ''}
        ${temDual() ? `<a class="chip ${filtro === -1 ? 'on' : ''}" href="#/semestre/-1">DUAL</a>` : ''}
      </div>
    </div>
    <div class="grid">${lista.map((c, i) => {
      const k = capa(c, 340, 118);
      // o TCC entra logo depois da última matéria do 8º semestre
      const tcc = c.sem === 8 && lista[i + 1]?.sem !== 8 ? cardTCC() : '';
      return `<a class="card" href="#/d/${c.slug}">
        <div class="cover" ${k.style}>${k.svg}<div class="em">${c.emoji}</div><div class="tag">${semCurto(c)}</div></div>
        <div class="body"><h3>${esc(c.nome)}</h3><div class="prof">${DUAL(c) ? '🏫' : '👤'} ${esc(c.profs)}</div>
        <div class="meta"><span>📝 <b>${c.aulas.length}</b> aulas</span>${DUAL(c) ? `<span>⏱️ <b>${parseInt(c.carga) || '—'}</b> horas</span>` : `<span>📎 <b>${nMats(c)}</b> materiais</span>`}</div></div>
      </a>` + tcc;
    }).join('')}</div>
    <p class="foot">Anotações pessoais feitas durante as aulas. Os slides e PDFs são dos professores de cada disciplina.</p>`;
}

function telaDisciplina(c, soMaterial) {
  sidebar('s' + c.sem);
  const k = capa(c, 1000, 150);
  const aulas = c.aulas.filter(a => !soMaterial || a.mats.length);
  const ini = c.aulas[0], fim = c.aulas[c.aulas.length - 1];
  $('#main').innerHTML = topo(`Buscar em ${totalAulas()} aulas…`) + `
    <div class="crumb"><a href="#/">Início</a> › <a href="#/semestre/${c.sem}">${semNome(c.sem)}</a> › <b>${esc(c.nome)}</b></div>
    <section class="dhead">
      <div class="dcover" ${k.style}>${k.svg}<div class="em">${c.emoji}</div><div><h1>${esc(c.nome)}</h1><p>${c.sem > 0 ? semNome(c.sem) : c.sem === 0 ? 'Curso de extensão' : 'Curso DUAL'} · ${c.ano}</p></div></div>
      <div class="dinfo">
        <div><h4>Ementa</h4><p>${esc(c.ementa)}</p></div>
        <div><h4>Informações</h4><div class="kv">
          <span>${DUAL(c) ? 'Instituição' : 'Professores'}</span><b>${esc(c.profs)}</b>
          ${c.carga ? `<span>Carga horária</span><b>${esc(c.carga)}</b>` : ''}
          <span>Aulas</span><b>${c.aulas.length}</b>
          ${DUAL(c) ? '' : `<span>Materiais</span><b>${nMats(c)}</b>`}
          <span>${DUAL(c) ? 'Conclusão' : 'Período'}</span><b>${ini.data === fim.data ? ini.data : ini.data + ' – ' + fim.data}</b>
          ${certDe(c)?.pdf ? `<span>Certificado</span><b><a class="lnk" href="${esc(certDe(c).pdf)}" target="_blank" rel="noopener">📄 Ver certificado</a></b>` : ''}
          ${certDe(c) && !certDe(c).pdf ? `<span>Certificado</span><b><span class="ok">✅ Concluído</span> · ${esc(certDe(c).carga.replace(' horas', 'h'))} · ${esc(certDe(c).periodo)}<small class="pend">PDF ainda indisponível no portal da faculdade</small></b>` : ''}
        </div></div>
      </div>
    </section>
    <section class="list">
      <div class="lh"><h2>Aulas</h2>${nMats(c) ? `<div class="chips">
        <a class="chip ${!soMaterial ? 'on' : ''}" href="#/d/${c.slug}">Todas</a>
        <a class="chip ${soMaterial ? 'on' : ''}" href="#/d/${c.slug}/material">Com material</a>
      </div>` : ''}</div>
      <div class="row hd"><span>#</span><span>Aula</span><span>${DUAL(c) ? 'Conclusão' : 'Data'}</span><span>${DUAL(c) ? 'Instituição' : 'Professor'}</span><span></span></div>
      ${aulas.map(a => `<div class="row go" tabindex="0" role="link" data-go="#/d/${c.slug}/${a.n}">
        <span class="n">${String(a.n).padStart(2, '0')}</span><span class="t">${esc(a.nome)}</span>
        <span class="d">${a.data}</span><span class="p" title="${esc(a.prof)}">${esc(a.prof)}</span>
        <span class="b">${a.mats.length ? a.mats.map(m => btnMat(m)).join('') : DUAL(c) || !nMats(c) ? '' : '<span class="btn off">sem material</span>'}</span>
      </div>`).join('')}
    </section>`;
}

async function telaAula(c, n) {
  sidebar('s' + c.sem);
  const a = c.aulas.find(x => x.n === n);
  if (!a) return telaDisciplina(c);
  const prev = c.aulas.find(x => x.n === n - 1), next = c.aulas.find(x => x.n === n + 1);
  $('#main').innerHTML = topo(`Buscar em ${totalAulas()} aulas…`) + `
    <div class="reader">
      <div class="crumb"><a href="#/">Início</a> › <a href="#/semestre/${c.sem}">${semNome(c.sem)}</a> › <a href="#/d/${c.slug}">${esc(c.nome)}</a> › <b>Aula ${a.n}</b></div>
      <header class="ahead">
        <a class="course" href="#/d/${c.slug}">${c.emoji} ${esc(c.nome)} · Aula ${a.n} de ${c.aulas.length}</a>
        <h1>${esc(a.nome)}</h1>
        <div class="info"><span>📅 ${a.data}</span><span>${DUAL(c) ? '🏫' : '👤'} ${esc(a.prof)}</span>
          <span class="btns">${a.mats.map(m => btnMat(m, true)).join('')}<a class="btn big" href="${REPO}/blob/main/${esc(a.f)}" target="_blank" rel="noopener">${GH_ICON} Ver no GitHub</a></span>
        </div>
      </header>
      <div class="aula-corpo">
        <article class="md" id="md"><p class="loading">Carregando anotação…</p></article>
        <aside class="toc" id="toc" hidden></aside>
      </div>
      <nav class="pager">
        ${prev ? `<a href="#/d/${c.slug}/${prev.n}"><small>← Aula anterior</small>${esc(prev.nome)}</a>` : ''}
        ${next ? `<a class="next" href="#/d/${c.slug}/${next.n}"><small>Próxima aula →</small>${esc(next.nome)}</a>` : ''}
      </nav>
    </div>`;
  const md = $('#md');
  try {
    const txt = await (await fetch(a.f)).text();
    md.innerHTML = renderMd(txt, a.f);
    sumario(md);
  } catch (e) {
    md.innerHTML = `<p class="loading">Não foi possível carregar esta aula. <a href="${REPO}/blob/main/${esc(a.f)}">Abrir no GitHub</a></p>`;
  }
}

// sumário: títulos da aula num índice fixo ao lado (só em aulas longas)
let tocObs = null;
function sumario(md) {
  const toc = md.parentElement.querySelector('.toc');
  if (!toc || !md.isConnected) return;
  // texto visível do elemento (sem a cópia "escondida" das fórmulas do KaTeX)
  const texto = el => { const c = el.cloneNode(true); c.querySelectorAll('.katex-mathml').forEach(x => x.remove()); return c.textContent.replace(/\s+/g, ' ').trim(); };
  let hs = [...md.querySelectorAll('h2')], nome = texto;
  if (hs.length < 4) hs = [...md.querySelectorAll('h2, h3')];
  if (hs.length < 4) {
    // revisões e gabaritos: sem títulos, mas com questões numeradas em negrito ("**1 -** ...")
    hs = [...md.querySelectorAll('p')].filter(p => p.firstElementChild?.tagName === 'STRONG' && p.firstChild === p.firstElementChild
      && /^\s*\d+\s*[-–.)]/.test(p.firstElementChild.textContent));
    nome = p => 'Questão ' + p.firstElementChild.textContent.match(/\d+/)[0] + ' · ' + texto(p).replace(/^\d+\s*[-–.)]\s*/, '').slice(0, 38).trim() + '…';
  }
  if (hs.length < 4) return;
  hs.forEach((h, i) => h.id = 'sec-' + i);
  toc.innerHTML = `<div class="toc-t">Índice</div>` + hs.map((h, i) =>
    `<a href="#" data-sec="sec-${i}" class="${h.tagName === 'H3' && hs.some(x => x.tagName === 'H2') ? 'sub' : ''}">${esc(nome(h))}</a>`).join('');
  toc.hidden = false;
  md.parentElement.classList.add('com-toc');
  toc.addEventListener('click', e => {
    const l = e.target.closest('[data-sec]'); if (!l) return;
    e.preventDefault();
    document.getElementById(l.dataset.sec)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  // destaca a seção que está sendo lida
  if (tocObs) tocObs.disconnect();
  tocObs = new IntersectionObserver(ents => {
    ents.forEach(en => {
      if (!en.isIntersecting) return;
      toc.querySelectorAll('a').forEach(a => a.classList.toggle('on', a.dataset.sec === en.target.id));
      const on = toc.querySelector('a.on');
      if (on && (on.offsetTop < toc.scrollTop || on.offsetTop + on.offsetHeight > toc.scrollTop + toc.clientHeight))
        toc.scrollTop = on.offsetTop - toc.clientHeight / 2;
    });
  }, { rootMargin: '0px 0px -75% 0px' });
  hs.forEach(h => tocObs.observe(h));
}

function telaNaoEncontrada() {
  sidebar('');
  $('#main').innerHTML = topo(`Buscar em ${totalAulas()} aulas…`) + `
    <div class="vazio"><div class="big">🧭</div><h2>Página não encontrada</h2>
      <p>Esse endereço não existe ou mudou de lugar.</p><a class="btn" href="#/">🏠 Voltar ao início</a></div>`;
}

// período (ano e metade do ano) de um curso: semestres pela grade, extensão e DUAL pela data da 1ª aula
const ANO_INICIO = 2023;
const FIM_GRADUACAO = '08/12/2026';
// TCC: card na linha do tempo (8º semestre), que abre a página #/tcc
const TCC = `<a class="tl-curso" href="#/tcc"><span class="tl-em">📜</span>
    <span><b>Trabalho de Conclusão de Curso</b><small><i class="tl-tag tcc">TCC</i>Adoção de IA</small></span></a>`;

// página do TCC: apresenta o projeto e aponta para o repositório próprio dele
const TCC_REPO = 'https://github.com/luccas03x/Adocao-de-IA';
const TCC_SITE = 'https://analisedeia.duckdns.org/';
const TCC_ARTIGO = 'https://revistaarace.com.br/arace/pt_BR/article/view/9874';
const TCC_SEM = 8;
const TCC_COR = 29;   // capa no mesmo estilo das matérias (rede de pontos), em tom roxo
function cardTCC() {
  return `<a class="card" href="#/tcc">
    <div class="cover">${capaSvg(TCC_COR, 340, 118)}<div class="em">📜</div><div class="tag">${TCC_SEM}º sem · 2026</div></div>
    <div class="body"><h3>Trabalho de Conclusão de Curso</h3><div class="prof">👤 Prof. Nelson Aguiar</div>
    <div class="meta"><span>🤖 <b>Adoção de IA</b></span><span>👥 <b>${TCC_EQUIPE.length}</b> integrantes</span></div></div>
  </a>`;
}
const TCC_DIMS = [
  ['🖥️', 'Tecnologia', 'Infraestrutura, sistemas e ferramentas que a empresa já tem para receber a IA.'],
  ['🏢', 'Organização', 'Cultura, liderança e processos que apoiam (ou travam) a mudança.'],
  ['🗃️', 'Dados', 'Se os dados existem, estão organizados e têm qualidade para alimentar a IA.'],
  ['🧠', 'Conhecimento', 'Se as pessoas sabem usar IA ou têm como aprender.'],
  ['🧭', 'Estratégia', 'Se existe um objetivo claro para a IA dentro do negócio.'],
];
const TCC_EQUIPE = [
  ['Arthur Gomes Paião', 'ArthurPaiao'], ['Felipe Carvalho Amaral', 'FelipeCarvalho989'],
  ['Geovane dos Santos Martins', 'GeovanedosSantos'], ['Gustavo Alexandre Ruckert', 'Ruck4s'],
  ['José Luis da Costa Junior', 'ReddyMaine'], ['Leonardo Hossokawa de Oliveira', 'hossokawa'],
  ['Luccas Alberto Geraldes Andrade', 'luccas03x'], ['Nathan Silva Barreto', ''],
];
// o que a busca enxerga da página do TCC
const tccTexto = () => [
  'Adoção de IA. Trabalho de Conclusão de Curso (TCC) em grupo, orientado pelo Prof. Nelson Aguiar.',
  'Uma plataforma que mede o quanto uma empresa está pronta para adotar inteligência artificial e diz o que fazer primeiro.',
  'Modelo de prontidão organizacional para IA com 5 dimensões e 19 fatores, vindos de uma revisão da literatura com 35 estudos.',
  ...TCC_DIMS.map(([, n, t]) => n + ': ' + t),
  'Questionário, resultado, análise com a Ada, plano de ação, relatório em PDF, painel administrativo.',
  'React, TypeScript, Tailwind CSS, Vite, Python, Django, Django REST Framework, PostgreSQL, Celery, Redis, Ollama, Gemma 3, WeasyPrint, Docker, GitHub Actions.',
  'Artigo publicado na revista ARACÊ. Validação de conteúdo com especialistas.',
  'Equipe: ' + TCC_EQUIPE.map(x => x[0]).join(', ') + '.',
].join(' ');

function telaTCC() {
  sidebar('s8');
  $('#main').innerHTML = topo(`Buscar em ${totalAulas()} aulas…`) + `
    <div class="crumb"><a href="#/">Início</a> › <a href="#/semestre/8">8º semestre</a> › <b>Trabalho de Conclusão de Curso</b></div>
    <section class="dhead">
      <div class="dcover">${capaSvg(TCC_COR, 1000, 150)}<div class="em">📜</div><div><h1>Adoção de IA</h1><p>Trabalho de Conclusão de Curso · 8º semestre · 2026</p></div></div>
      <div class="dinfo">
        <div><h4>Sobre o projeto</h4><p>Uma plataforma que mede o quanto uma empresa está pronta para adotar inteligência artificial e diz o que fazer primeiro. A empresa responde a um questionário, recebe uma nota de 0 a 100 em cada dimensão do modelo e um plano de ação montado pela Ada, a IA do sistema.</p>
          <div class="tcc-btns">
            <a class="btn big" href="${TCC_REPO}" target="_blank" rel="noopener">${GH_ICON} Ver o código</a>
            <a class="btn big" href="${TCC_SITE}" target="_blank" rel="noopener">🔗 Site do projeto</a>
            <a class="btn big" href="${TCC_ARTIGO}" target="_blank" rel="noopener">📄 Artigo publicado</a>
          </div></div>
        <div><h4>Informações</h4><div class="kv">
          <span>Orientador</span><b>Prof. Nelson Aguiar</b>
          <span>Grupo</span><b>${TCC_EQUIPE.length} integrantes</b>
          <span>Ano</span><b>2026</b>
          <span>Publicação</span><b>Revista ARACÊ</b>
        </div></div>
      </div>
    </section>

    <div class="stats tcc-stats">
      <div class="stat"><div class="ic">🧩</div><div><b>5</b><span>dimensões</span></div></div>
      <div class="stat"><div class="ic">🎯</div><div><b>19</b><span>fatores de prontidão</span></div></div>
      <div class="stat"><div class="ic">📚</div><div><b>35</b><span>estudos revisados</span></div></div>
      <div class="stat"><div class="ic">💯</div><div><b>0–100</b><span>nota por dimensão</span></div></div>
    </div>

    <section class="tcc-sec">
      <h2>O sistema</h2>
      <a class="tcc-shot" href="${TCC_SITE}" target="_blank" rel="noopener"><img src="assets/tcc-banner.jpg" alt="Página inicial do Adoção de IA, com a Ada e um exemplo de resultado"></a>
    </section>

    <section class="tcc-sec">
      <h2>As cinco dimensões</h2>
      <div class="tcc-dims">${TCC_DIMS.map(([e, n, t]) => `<div class="tcc-dim"><span>${e}</span><b>${n}</b><p>${t}</p></div>`).join('')}</div>
    </section>

    <div class="tcc-duas">
      <section class="tcc-sec tcc-box">
        <h2>O que o sistema faz</h2>
        <ul class="tcc-lista">
          <li>Cadastro da empresa e entrada com e-mail ou conta Google</li>
          <li>Questionário que salva as respostas sozinho</li>
          <li>Resultado com índice geral e nota de cada dimensão</li>
          <li>Análise das respostas pela Ada, com um plano de ação</li>
          <li>Relatório em PDF e acompanhamento entre avaliações</li>
          <li>Painel administrativo e tema claro e escuro</li>
        </ul>
      </section>
      <section class="tcc-sec tcc-box">
        <h2>Tecnologias</h2>
        <div class="tcc-tecs">${['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Python', 'Django', 'Django REST', 'PostgreSQL', 'Celery', 'Redis', 'Ollama · Gemma 3', 'WeasyPrint', 'Docker', 'GitHub Actions'].map(t => `<span>${t}</span>`).join('')}</div>
        <h2 class="mt">A pesquisa</h2>
        <p>O modelo saiu de uma revisão estruturada da literatura e teve o questionário validado por especialistas. A pesquisa virou o artigo <a class="lnk" href="${TCC_ARTIGO}" target="_blank" rel="noopener"><i>Modelo de prontidão organizacional para IA</i></a>, publicado na revista ARACÊ.</p>
      </section>
    </div>

    <section class="tcc-sec tcc-eu">
      <div class="tcc-eu-ic">👤</div>
      <div><h2>Minha participação</h2><p>Ajudei no desenvolvimento do <b>front-end</b> e na <b>documentação</b> do projeto, e fiz o <b>formulário de validação</b> que os especialistas responderam para avaliar o questionário.</p></div>
    </section>

    <section class="tcc-sec">
      <h2>Equipe</h2>
      <div class="tcc-equipe">
        <div class="tcc-pessoa orient"><span class="av">🎓</span><div><b>Prof. Nelson Aguiar</b><small>Orientador</small></div></div>
        ${TCC_EQUIPE.map(([n, gh]) => `<${gh ? `a href="https://github.com/${gh}" target="_blank" rel="noopener"` : 'div'} class="tcc-pessoa${gh === 'luccas03x' ? ' eu' : ''}"><span class="av">${n.split(' ').map(x => x[0]).filter((x, i, a) => i === 0 || i === a.length - 1).join('')}</span><div><b>${n}</b><small>${gh ? '@' + gh : 'Integrante'}</small></div></${gh ? 'a' : 'div'}>`).join('')}
      </div>
    </section>`;
}
function periodo(c) {
  if (c.sem > 0) return { ano: ANO_INICIO + Math.floor((c.sem - 1) / 2), metade: (c.sem - 1) % 2 + 1 };
  const [, m, a] = c.aulas[0].data.split('/').map(Number);
  return { ano: a, metade: m <= 7 ? 1 : 2 };
}
function telaLinhaDoTempo() {
  sidebar('tl');
  const anos = [...new Set(D.map(c => periodo(c).ano))].sort();
  const item = c => `<a class="tl-curso" href="#/d/${c.slug}"><span class="tl-em">${c.emoji}</span>
      <span><b>${esc(c.nome)}</b><small>${c.sem > 0 ? '' : c.sem === 0 ? '<i class="tl-tag ext">Extensão</i>' : '<i class="tl-tag dual">DUAL</i>'}${c.aulas.length} aulas</small></span></a>`;
  const inicio = D.filter(c => c.sem === 1).flatMap(c => c.aulas.map(a => a.data.split('/').reverse().join('-'))).sort()[0];
  const fmt = iso => iso ? iso.split('-').reverse().join('/') : '';
  $('#main').innerHTML = topo(`Buscar em ${totalAulas()} aulas…`) + `
    <div class="bar"><h2>🕒 Linha do tempo</h2><span class="tl-sub">${anos[0]} → ${anos[anos.length - 1]} · ${SEMS().length} semestres</span></div>
    <div class="tl">
      <div class="tl-marco"><span class="tl-ponto">🚀</span><div><b>Início da graduação</b><small>${fmt(inicio)} · Engenharia de Software na Universidade São Judas Tadeu</small></div></div>
      ${anos.map(ano => `<section class="tl-ano"><div class="tl-ano-t"><span class="tl-ponto ano">${ano}</span></div>
        ${[1, 2].map(m => {
          const cs = D.filter(c => { const p = periodo(c); return p.ano === ano && p.metade === m; });
          if (!cs.length) return '';
          const sem = (ano - ANO_INICIO) * 2 + m;
          const aulas = cs.reduce((s, c) => s + c.aulas.length, 0);
          return `<div class="tl-periodo"><div class="tl-p-head"><h3>${sem}º semestre</h3><span>${m === 1 ? 'fev – jun' : 'ago – dez'} ${ano} · ${aulas} aulas</span></div>
            <div class="tl-cursos">${cs.sort((a, b) => (a.sem > 0 ? 0 : 1) - (b.sem > 0 ? 0 : 1)).map(item).join('')}${sem === 8 ? TCC : ''}</div></div>`;
        }).join('')}
        ${ano === anos[anos.length - 1] ? `<div class="tl-marco fim"><span class="tl-ponto">🎓</span><div><b>Término da graduação</b><small>${FIM_GRADUACAO} · Engenharia de Software na Universidade São Judas Tadeu</small></div></div>` : ''}
      </section>`).join('')}
    </div>`;
}

function telaCertificados(tipo) {
  sidebar('c' + (tipo || ''));
  // mesma ordem das abas: Bacharelado, Extensão, Cursos DUAL
  const ordem = t => CERT_TIPOS.findIndex(([k]) => k === t);
  const lista = CERT.filter(x => !tipo || x.tipo === tipo).sort((a, b) => ordem(a.tipo) - ordem(b.tipo));
  const rotulo = t => ({ bacharelado: 'Bacharelado', extensao: 'Extensão', dual: 'DUAL' })[t];
  $('#main').innerHTML = topo(`Buscar em ${totalAulas()} aulas…`) + `
    <div class="bar"><h2>Certificados</h2><div class="chips">
      <a class="chip ${!tipo ? 'on' : ''}" href="#/certificados">Todos</a>
      ${CERT_TIPOS.map(([t, nome]) => `<a class="chip ${tipo === t ? 'on' : ''}" href="#/certificados/${t}">${nome}</a>`).join('')}
    </div></div>
    <div class="grid">${lista.map(x => `<div class="card cert">
      ${x.pdf ? `<a class="cover" href="${esc(x.pdf)}" target="_blank" rel="noopener"><img src="${esc(x.img)}" alt="Certificado: ${esc(x.nome)}" loading="lazy"><div class="tag">${rotulo(x.tipo)} · ${x.ano}</div></a>`
        : `<div class="cover pend-cover">${capaSvg(bySlug(x.curso)?.cor ?? 0, 340, 240)}<div class="pend-box"><span>✅</span><b>Concluído</b><small>PDF em breve</small></div><div class="tag">${rotulo(x.tipo)} · ${x.ano}</div></div>`}
      <div class="body"><h3>${esc(x.nome)}</h3><div class="prof">🏫 ${esc(x.inst)}</div>
        <div class="meta"><span>📅 ${esc(x.periodo.replace('Concluído em ', ''))}</span>${x.carga ? `<span>⏱️ ${esc(x.carga)}</span>` : ''}</div>
        <div class="cbtns">${x.pdf ? `<a class="btn" href="${esc(x.pdf)}" target="_blank" rel="noopener">📄 PDF</a>` : '<span class="btn off">📄 PDF indisponível</span>'}${x.curso && bySlug(x.curso) ? `<a class="btn" href="#/d/${x.curso}">📝 Ver anotações</a>` : ''}</div>
      </div></div>`).join('')}</div>`;
}

function telaMateriais() {
  sidebar('mat');
  $('#main').innerHTML = topo(`Buscar em ${totalAulas()} aulas…`) + `
    <div class="bar"><h2>📎 Slides e PDFs dos professores</h2></div>
    ${D.filter(c => nMats(c)).map(c => `<section class="list mat-group">
      <div class="lh"><h2>${c.emoji} ${esc(c.nome)}</h2><span class="chip">${semCurto(c)}</span></div>
      ${c.aulas.filter(a => a.mats.length).map(a => `<div class="row go" tabindex="0" role="link" data-go="#/d/${c.slug}/${a.n}">
        <span class="n">${String(a.n).padStart(2, '0')}</span><span class="t">${esc(a.nome)}</span>
        <span class="d">${a.data}</span><span class="p" title="${esc(a.prof)}">${esc(a.prof)}</span>
        <span class="b">${a.mats.map(m => btnMat(m)).join('')}</span></div>`).join('')}
    </section>`).join('')}`;
}

/* ---------- markdown das aulas ---------- */
function renderMd(txt, arquivo) {
  // remove o cabeçalho (título + bloco de informações) e a navegação do rodapé, que o site já mostra
  let linhas = txt.split('\n');
  let i = 1;
  while (i < linhas.length && (linhas[i].trim() === '' || linhas[i].startsWith('> '))) i++;
  txt = linhas.slice(i).join('\n').replace(/\n---\n\n[^\n]*\n?$/, '\n');
  // fórmulas $$…$$ recuadas (dentro de listas) não são reconhecidas como bloco: viram $$…$$ numa linha só
  txt = txt.replace(/^([ \t]+)\$\$[ \t]*\n([\s\S]*?)\n[ \t]*\$\$[ \t]*$/gm,
    (m, rec, corpo) => rec + '$$' + corpo.split('\n').map(l => l.trim()).filter(Boolean).join(' ') + '$$');

  const html = marked.parse(txt);
  const box = document.createElement('div');
  box.innerHTML = html;
  const base = new URL(arquivo, document.baseURI);
  box.querySelectorAll('img').forEach(img => { img.src = new URL(img.getAttribute('src'), base).href; img.loading = 'lazy'; });
  box.querySelectorAll('a[href]').forEach(l => {
    const h = l.getAttribute('href');
    if (!/^(https?:|mailto:|#)/.test(h)) l.href = new URL(h, base).href;
    l.target = '_blank'; l.rel = 'noopener';
  });
  // callouts do GitHub: > [!NOTE]
  box.querySelectorAll('blockquote').forEach(bq => {
    const p = bq.firstElementChild;
    if (p && /^\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]/.test(p.innerHTML)) {
      p.innerHTML = p.innerHTML.replace(/^\s*\[!\w+\]\s*(<br>)?\s*/, '');
      if (!p.textContent.trim() && !p.querySelector('img,.katex')) p.remove();
      bq.className = 'callout';
    }
  });
  return box.innerHTML;
}

/* ---------- busca ---------- */
function carregarBusca() {
  // guarda a promessa: digitar rápido não baixa o índice várias vezes
  if (!BUSCA) BUSCA = fetch('site/busca.json').then(r => r.json()).then(L => L.map(([ci, ai, t]) => {
    const c = D[ci], a = c.aulas[ai];
    return { c, a, t, k: norm(a.nome + ' ' + c.nome + ' ' + t) };
  }).concat([{
    c: { emoji: '📜', nome: 'Trabalho de Conclusão de Curso' }, a: { nome: 'Adoção de IA' }, href: '#/tcc', cab: '📜 Trabalho de Conclusão de Curso · 2026',
    t: tccTexto(), k: norm('Adoção de IA Trabalho de Conclusão de Curso TCC ' + tccTexto()),
  }]));
  return BUSCA;
}

function trecho(t, termos) {
  const n = norm(t);
  let pos = Math.max(0, ...termos.map(x => n.indexOf(x)).filter(p => p >= 0).slice(0, 1));
  const ini = Math.max(0, pos - 50);
  let s = esc((ini ? '…' : '') + t.slice(ini, ini + 160) + '…');
  termos.forEach(x => {
    const re = new RegExp(x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').split('').map(ch => {
      const v = { a: '[aáàâã]', e: '[eéê]', i: '[ií]', o: '[oóôõ]', u: '[uú]', c: '[cç]' }[ch];
      return v || ch;
    }).join(''), 'gi');
    s = s.replace(re, m => `<mark>${m}</mark>`);
  });
  return s;
}

async function buscar(q) {
  const box = $('#results');
  const termos = norm(q).split(/\s+/).filter(x => x.length > 1);
  if (!termos.length) { box.hidden = true; return; }
  const idx = await carregarBusca();
  if ($('#q')?.value !== q) return;   // o usuário já digitou outra coisa
  const res = idx
    .map(r => ({ r, score: termos.every(t => r.k.includes(t)) ? termos.reduce((s, t) => s + (norm(r.a.nome).includes(t) ? 10 : 0) + (norm(r.c.nome).includes(t) ? 3 : 0), 1) : 0 }))
    .filter(x => x.score).sort((x, y) => y.score - x.score).slice(0, 12);
  box.hidden = false;
  box.innerHTML = res.length ? res.map(({ r }, i) => `<a href="${r.href || `#/d/${r.c.slug}/${r.a.n}`}" class="${i ? '' : 'sel'}">
      <small>${r.cab || `${r.c.emoji} ${esc(r.c.nome)} · Aula ${r.a.n} · ${r.a.data}`}</small>
      <b>${esc(r.a.nome)}</b>${r.t.trim() ? `<p>${trecho(r.t, termos)}</p>` : ''}</a>`).join('')
    : `<div class="empty">Nada encontrado para “${esc(q)}”.</div>`;
}

document.addEventListener('input', e => { if (e.target.id === 'q') buscar(e.target.value); });
document.addEventListener('keydown', e => {
  if (e.key === '/' && document.activeElement?.id !== 'q') { e.preventDefault(); $('#q')?.focus(); }
  if (e.key === 'Escape') { const r = $('#results'); if (r) r.hidden = true; }
  if (e.key === 'Enter' && document.activeElement?.id === 'q') { const s = $('#results a.sel'); if (s) location.hash = s.getAttribute('href'); }
  if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && document.activeElement?.id === 'q') {
    const L = [...document.querySelectorAll('#results a')]; if (!L.length) return;
    e.preventDefault();
    const i = L.findIndex(a => a.classList.contains('sel'));
    const j = (i + (e.key === 'ArrowDown' ? 1 : -1) + L.length) % L.length;
    L.forEach(a => a.classList.remove('sel')); L[j].classList.add('sel'); L[j].scrollIntoView({ block: 'nearest' });
  }
  // linhas de aula acessíveis pelo teclado
  if (e.key === 'Enter' && document.activeElement?.dataset?.go) location.hash = document.activeElement.dataset.go;
});
document.addEventListener('click', e => {
  const go = e.target.closest('[data-go]');
  if (go && !e.target.closest('a')) location.hash = go.dataset.go;
});
document.addEventListener('click', e => { const r = $('#results'); if (r && !e.target.closest('.top')) r.hidden = true; });

/* ---------- rotas ---------- */
function rota() {
  const p = location.hash.replace(/^#\/?/, '').split('/');
  $('#sidebar').classList.remove('open');
  window.scrollTo(0, 0);
  filtro = null;
  if (p[0] === 'semestre') {
    filtro = p[1] === 'bacharelado' ? 'bacharelado' : p[1] && D.some(c => c.sem === +p[1]) ? +p[1] : undefined;
    return filtro === undefined ? (filtro = null, telaNaoEncontrada()) : telaInicio();
  }
  if (p[0] === 'materiais') return telaMateriais();
  if (p[0] === 'linha-do-tempo') return telaLinhaDoTempo();
  if (p[0] === 'tcc') return telaTCC();
  if (p[0] === 'certificados') return telaCertificados(CERT_TIPOS.some(([t]) => t === p[1]) ? p[1] : null);
  if (p[0] === 'd') {
    const c = bySlug(p[1]);
    if (!c) return telaNaoEncontrada();
    if (p[2] === 'material') return telaDisciplina(c, true);
    if (p[2]) return c.aulas.some(a => a.n === +p[2]) ? telaAula(c, +p[2]) : telaNaoEncontrada();
    return telaDisciplina(c);
  }
  if (p[0]) return telaNaoEncontrada();
  telaInicio();
}

// título da aba do navegador conforme a página
function titulo() {
  const p = location.hash.replace(/^#\/?/, '').split('/');
  const c = p[0] === 'd' && bySlug(p[1]);
  const a = c && c.aulas.find(x => x.n === +p[2]);
  const nome = a ? `${a.nome} · ${c.nome}` : c ? c.nome
    : p[0] === 'materiais' ? 'Materiais' : p[0] === 'certificados' ? 'Certificados' : p[0] === 'linha-do-tempo' ? 'Linha do tempo' : p[0] === 'tcc' ? 'TCC · Adoção de IA'
    : p[0] === 'semestre' && p[1] ? (p[1] === 'bacharelado' ? 'Bacharelado' : semNome(+p[1])) : '';
  document.title = (nome ? nome + ' · ' : '') + 'Engenharia de Software · Anotações';
}

$('#menu-btn').addEventListener('click', () => $('#sidebar').classList.toggle('open'));

// botão "voltar ao topo": aparece depois de descer bastante
const btnTopo = Object.assign(document.createElement('button'), { className: 'topo-btn', type: 'button', title: 'Voltar ao topo', textContent: '↑' });
btnTopo.setAttribute('aria-label', 'Voltar ao topo');
btnTopo.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
document.body.appendChild(btnTopo);
window.addEventListener('scroll', () => btnTopo.classList.toggle('show', window.scrollY > 700), { passive: true });
window.addEventListener('hashchange', () => { rota(); titulo(); });

(async () => {
  marked.use(markedKatex({ throwOnError: false, nonStandard: true }));
  D = await (await fetch('site/dados.json')).json();
  try { CERT = await (await fetch('site/certificados.json')).json(); } catch (e) { CERT = []; }
  Object.entries(MICRO).forEach(([slug, [carga, data]]) => {
    const c = bySlug(slug);
    if (c && !CERT.some(x => x.curso === slug)) CERT.push({ slug, curso: slug, nome: c.nome, tipo: 'bacharelado', inst: 'Universidade São Judas Tadeu', periodo: data, ano: data.slice(-4), carga, pdf: null });
  });
  rota(); titulo();
})();
