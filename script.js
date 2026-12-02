/* Restaurante Pinguim - interatividade (cardápio, menu, revelação, contatos, reserva) */

/* ===== DADOS OFICIAIS DO RESTAURANTE =====
   whatsapp: só números, com 55 + DDD + número.
   horario: ainda sem dado oficial; quando tiver, escreva aqui (ex.: "Seg a Sáb, 11h às 15h"). */
const DADOS = {
  telefone: "(69) 3521-2806",
  whatsapp: "556935212806",
  endereco: "Av. J.K., 1029 - St. 3, Jaru - RO, 76890-000",
  horario: ""
};

/* ===== CARDÁPIO (edite aqui os itens de cada aba) ===== */
const cardapio = {
  "Acompanhamentos do dia":[
    "Arroz branco","Feijão carioquinha","Farofa","Saladas variadas","Purê de abóbora","Banana à milanesa","Batata frita","Mandioca frita","Legumes refogados (repolho, abobrinha, vagem)"
  ],
  "Carnes e Pratos":[
    "Cupim assado","Fraldinha assada","Frango assado","Bife","Peito de frango empanado","Canjiquinha de frango","Costelinha de porco","Tambaqui assado"
  ],
  "Bebidas e Sobremesas":[
    "Cafés","Cervejas","Vinhos","Destilados","Sobremesas"
  ]
};

const abas = document.getElementById('abas'), grade = document.getElementById('grade');
/* rola só a barra de abas (na horizontal) para deixar a aba tocada no centro */
function centralizar(b){
  abas.scrollTo({left: b.offsetLeft - (abas.clientWidth - b.offsetWidth) / 2, behavior: 'smooth'});
}
function mostrar(cat){
  abas.querySelectorAll('.aba').forEach(b => b.setAttribute('aria-selected', b.dataset.cat === cat));
  grade.innerHTML = cardapio[cat].map((n,k) =>
    `<div class="item vidro" style="animation-delay:${k*55}ms"><span class="ponto"></span>${n}</div>`).join('');
}
Object.keys(cardapio).forEach(cat => {
  const b = document.createElement('button');
  b.className = 'aba'; b.textContent = cat; b.dataset.cat = cat; b.setAttribute('role','tab');
  b.onclick = () => { mostrar(cat); centralizar(b); };
  abas.appendChild(b);
});
mostrar(Object.keys(cardapio)[0]);

/* ===== NEVE ===== */
const neve = document.getElementById('neve');
const celular = matchMedia('(max-width:900px)').matches;
const semMovimento = matchMedia('(prefers-reduced-motion:reduce)').matches;
for(let k=0; k < (semMovimento ? 0 : celular ? 16 : 28); k++){
  const f = document.createElement('i');
  f.style.cssText = `left:${Math.random()*100}%;--t:${2+Math.random()*4}px;--d:${9+Math.random()*10}s;--a:-${Math.random()*14}s;--x:${(Math.random()*80-40)}px`;
  neve.appendChild(f);
}

/* ===== REVELAÇÃO AO ROLAR (fade-in + slide-up) ===== */
const rev = new IntersectionObserver(es => es.forEach(e => {
  if(e.isIntersecting){ e.target.classList.add('vis'); rev.unobserve(e.target); }
}), {threshold:.12, rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('.rev').forEach(el => rev.observe(el));

/* ===== MENU HAMBÚRGUER ===== */
const menuBtn = document.getElementById('menuBtn'), nav = document.getElementById('nav');
menuBtn.onclick = () => menuBtn.setAttribute('aria-expanded', nav.classList.toggle('aberto'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('aberto'); menuBtn.setAttribute('aria-expanded', false);
}));

/* ===== CABEÇALHO ao rolar + link ativo ===== */
const header = document.querySelector('header');
addEventListener('scroll', () => header.classList.toggle('rolou', scrollY > 20), {passive:true});
const links = [...nav.querySelectorAll('a')];
const obs = new IntersectionObserver(es => es.forEach(e => {
  if(e.isIntersecting) links.forEach(l => l.classList.toggle('ativo', l.getAttribute('href') === '#' + e.target.id));
}), {rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('main section, footer').forEach(s => obs.observe(s));

/* ===== CONTATOS NO RODAPÉ ===== */
const lista = document.getElementById('contatoLista'), btns = document.getElementById('footBtns');
const li = t => lista.insertAdjacentHTML('beforeend', `<li>${t}</li>`);
const mapa = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(DADOS.endereco);
if(DADOS.endereco) li(`<b>Endereço</b>${DADOS.endereco}`);
if(DADOS.telefone) li(`<b>Telefone / WhatsApp</b><a href="tel:+55${DADOS.telefone.replace(/\D/g,'')}">${DADOS.telefone}</a>`);
if(DADOS.horario) li(`<b>Horário</b>${DADOS.horario}`);
if(DADOS.whatsapp) btns.insertAdjacentHTML('beforeend', `<a class="btn btn-ouro" href="https://wa.me/${DADOS.whatsapp}" target="_blank" rel="noopener">Chamar no WhatsApp</a>`);
if(DADOS.endereco) btns.insertAdjacentHTML('beforeend', `<a class="btn btn-gelo" href="${mapa}" target="_blank" rel="noopener">Como chegar</a>`);

/* ===== RESERVA (envia pelo WhatsApp) ===== */
const dlg = document.getElementById('reserva'), form = document.getElementById('rForm'), ok = document.getElementById('rOk');
const hoje = new Date(), dois = n => String(n).padStart(2,'0');
document.getElementById('rData').min = `${hoje.getFullYear()}-${dois(hoje.getMonth()+1)}-${dois(hoje.getDate())}`;
function abrir(assunto){
  form.style.display = ''; ok.classList.remove('ver');
  if(assunto) document.getElementById('rAssunto').value = assunto;
  dlg.showModal();
}
document.querySelectorAll('[data-reserva]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); abrir(b.dataset.assunto); }));
document.getElementById('rFechar').onclick = () => dlg.close();
document.getElementById('rOkFechar').onclick = () => { dlg.close(); form.reset(); };
dlg.addEventListener('click', e => { if(e.target === dlg) dlg.close(); });
form.addEventListener('submit', e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  const data = d.data ? d.data.split('-').reverse().join('/') : 'sem data definida';
  const texto = `Olá, Restaurante Pinguim! Meu nome é ${d.nome}. Assunto: ${d.assunto}. Data: ${data}.` + (d.msg ? ` ${d.msg}` : '');
  form.style.display = 'none'; ok.classList.add('ver');
  document.getElementById('rOkTitulo').textContent = 'Mensagem pronta';
  document.getElementById('rMsg').textContent = 'Abrimos o WhatsApp com a sua mensagem. É só enviar. Se preferir, ligue para ' + DADOS.telefone + '.';
  window.open(`https://wa.me/${DADOS.whatsapp}?text=${encodeURIComponent(texto)}`, '_blank');
});

document.getElementById('ano').textContent = new Date().getFullYear();
