const MENU = {
  classici: [
    { n: "P. San Marco", d: "Crudo, salsa verde, melanzane", p: "7,00" },
    { n: "Boia Dé", d: "Crudo, salsa verde, melanzane, cipolle, pomo pachino", p: "8,00" },
    { n: "Ci 'Onci", d: "Crudo, bufala, pomo pachino", p: "8,00" },
    { n: "Livorno", d: "Roastbeef, salsa verde, melanzane", p: "8,00" },
    { n: "Tiramelo Su", d: "Roastbeef, salsa verde, salsa piccante, melanzane, cipolle", p: "8,50" },
    { n: "Ciacchecchini", d: "Arista, salsa verde, melanzane", p: "7,50" },
    { n: "Cio' Furia", d: "Arista, salsa tonnata, insalata, pomo pachino", p: "7,50" },
    { n: "Guarda Lui Lì", d: "Salame toscano, salsa verde, pecorino", p: "7,00" },
    { n: "Semplicino", d: "Cotto, salsa rosa, pecorino", p: "7,00" },
    { n: "Leggerina", d: "Bresaola, rucola, pomo pachino, mozzarella", p: "8,00" },
  ],
  vecchia: [
    { n: "Tavolone", d: "Spalla, salsa piccante, stracciatella, rucola, cipolle, pomo pachino", p: "9,00" },
    { n: "Lucarelli", d: "Roastbeef, stracciatella, salsa verde, pomo pachino, melanzane, cipolle", p: "9,00" },
    { n: "Te Lo Dio", d: "Roastbeef, stracciatella, rucola, pomo pachino, melanzane", p: "9,00" },
    { n: "Nonno Nedo", d: "Roastbeef, salsa verde, porcini, cipolle, pecorino", p: "9,00" },
    { n: "Tanta Roba", d: "Crudo, salsa rosa, porcini, pecorino", p: "8,50" },
    { n: "Gigione", d: "Crudo, crema porcini, pomo pachino, melanzane, cipolle caramellate", p: "9,00" },
    { n: "Fai Vaini", d: "Mortadella, salsa al tartufo, pomo pachino, pecorino piccante", p: "8,50" },
    { n: "Regali Fii", d: "Crudo, gorgonzola, melanzane, cipolle caramellate", p: "9,00" },
    { n: "Sai 'Osa", d: "Cotto, salsa rosa, insalata, pomo pachino, mozzarella", p: "8,00" },
    { n: "Deliato", d: "Cotto, salsa rosa, funghi misti, rucola, pomo pachino, pecorino", p: "8,50" },
  ],
  speciali: [
    { n: "Gavinoso", d: "Crudo di Parma, pomo secco, stracciatella tartufata", p: "9,00", novita: true },
    { n: "Vieni Dé", d: "Cotto arrosto, salsa tartufo, salsa cipolle, rucola, melanzane, pecorino", p: "9,00", novita: true },
    { n: "Garoso", d: "Spalla, salsa di cipolla, rucola, pomo secco, pecorino", p: "9,00", novita: true },
    { n: "Sei Sconcio", d: "Mortadella, stracciatella, pomo secco, granella pistacchio", p: "9,00", novita: true },
    { n: "Protti", d: "Salame piccante, salsa di cipolle, rucola, peperoni, melanzane, pecorino piccante", p: "9,00" },
    { n: "Arrondemen", d: "Arista, salsa piccante, rucola, melanzane, fagioli all'uccelletta", p: "8,50" },
    { n: "0586", d: "Salsiccia cruda, gorgonzola, cipolle caramellate, melanzane", p: "9,00", novita: true },
    { n: "Basola", d: "Crudo di Parma, crema pecorino, rucola, pomo secco, melanzane, salsa di cipolle caramellate", p: "10,00", novita: true },
    { n: "Stai Calmo", d: "Roast beef, salsa di cipolle caramellate, patate arrosto, melanzane", p: "9,00", novita: true },
    { n: "Appoggialo Lì", d: "Spalla, stracciatella al tartufo, rucola, pomo secco, cipolle caramellate", p: "9,00", novita: true },
  ],
  ammodo: [
    { n: "Fate Ammodo", d: "Crudo, sa.sa rosa, salsa verde, cipolle caramellate, melanzane, pecorino", p: "9,00", novita: true },
    { n: "Vegebomb", d: "Stracciatella, insalata, pomo pachino, zucchine, peperoni, cipolle caramellate", p: "8,50", novita: true },
    { n: "Vegeclassic", d: "Stracciatella al tartufo, salsa di cipolle caramellate, insalata, peperoni, carciofi, melanzane, pecorino", p: "8,50", novita: true },
    { n: "Veganito", d: "Salsa di porcini, salsa piccante, rucola, fagioli, cipolle, peperoni, zucchine", p: "8,00", novita: true },
    { n: "Ti Fidi — Affettato e fantasia", d: "Lascia fare a Omar", p: "8,50" },
    { n: "Ti Fidi — Carne e fantasia", d: "Lascia fare a Omar", p: "9,50" },
    { n: "Ti Fidi — Vege e fantasia", d: "Lascia fare a Omar", p: "8,00" },
  ],
};

const BIBITE = [
  ["Coca Cola 1,5 L", "4,00"],
  ["Coca lattina", "2,00"],
  ["Bibite vetro", "3,00"],
  ["Moretti 33 cl", "2,50"],
  ["Moretti 66 cl", "4,00"],
  ["Tennent's", "3,50"],
  ["Messina", "3,50"],
  ["Ceres", "3,50"],
  ["Beck's", "3,50"],
  ["Birra Ichnusa (non filtrata)", "3,50"],
];

const ING = {
  affettato: [
    { n: "Crudo di Parma", p: 0 },
    { n: "Cotto", p: 0 },
    { n: "Salame toscano", p: 0 },
    { n: "Mortadella", p: 0 },
    { n: "Bresaola", p: 0 },
    { n: "Spalla", p: 0 },
  ],
  carne: [
    { n: "Roastbeef", p: 0 },
    { n: "Arista", p: 0 },
    { n: "Salsiccia cruda", p: 0 },
    { n: "Roast beef speziato", p: 0 },
  ],
  salse: [
    "Crema porcini","Granella di pistacchio","Salsa cipolle","Salsa tartufo","Salsa verde","Salsa rosa","Salsa tonnata","Salsa piccante","Salsa carciofi"
  ].map(n => ({n, p: 0})),
  formaggi: [
    {n:"Crema pecorino", p:2.00},{n:"Pecorino", p:1.00},{n:"Pecorino piccante", p:1.50},
    {n:"Stracciatella", p:1.50},{n:"Stracciatella al tartufo", p:2.00},{n:"Gorgonzola", p:1.50},
    {n:"Fontina", p:1.00},{n:"Mozzarella", p:1.00},{n:"Bufala", p:1.50},
  ],
  verdure: [
    {n:"Porcini",p:1.50},{n:"Cipolle caramellate",p:1.00},{n:"Melanzane",p:1.00},
    {n:"Pomo secco",p:1.00},{n:"Funghi misti",p:1.00},{n:"Fagioli",p:1.00},
    {n:"Peperoni",p:1.00},{n:"Carciofi",p:1.00},{n:"Zucchine",p:0.50},
    {n:"Cipolla",p:0.50},{n:"Insalata",p:0.50},{n:"Rucola",p:0.50},{n:"Pomodori",p:0.50},
  ],
};

// --- Menu ---
function renderMenu(cat) {
  const grid = document.getElementById('menuGrid');
  grid.innerHTML = MENU[cat].map(item => `
    <article class="panino-card p-6 relative">
      ${item.novita ? '<div class="absolute -top-3 -right-3 sticker-yellow-burst w-16 h-16 text-[10px] z-10">NOVITÀ</div>' : ''}
      <div class="flex justify-between items-start gap-3 mb-3">
        <h3 class="font-bungee text-xl leading-tight" style="color: var(--giallo);">${item.n}</h3>
        <span class="price-tag">€ ${item.p}</span>
      </div>
      <p class="text-sm opacity-85 leading-relaxed">${item.d}</p>
    </article>
  `).join('');
}
renderMenu('classici');

document.querySelectorAll('#menuTabs .tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#menuTabs .tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderMenu(btn.dataset.cat);
  });
});

// --- Mobile hamburger menu ---
function toggleMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  const btn = document.getElementById('menuBtn');
  const isOpen = !menu.classList.contains('hidden');
  menu.classList.toggle('hidden', isOpen);
  btn.setAttribute('aria-expanded', String(!isOpen));
}
function closeMobileMenu() {
  document.getElementById('mobileMenu').classList.add('hidden');
  document.getElementById('menuBtn').setAttribute('aria-expanded', 'false');
}
document.getElementById('menuBtn').addEventListener('click', toggleMobileMenu);
document.getElementById('menuOverlay').addEventListener('click', closeMobileMenu);

// --- Bibite ---
document.getElementById('bibiteList').innerHTML = BIBITE.map(([n,p]) =>
  `<div class="bib-row"><span>${n}</span><span class="font-bungee" style="color: var(--giallo);">€ ${p}</span></div>`
).join('');

// --- Configuratore ---
const state = {
  base: null,
  basePrice: 0,
  baseItem: null,
  salsa: null,
  formaggi: new Set(),
  verdure: new Set(),
};

function fmt(n) { return "€ " + n.toFixed(2).replace('.', ','); }

function renderChips() {
  const baseList = document.getElementById('baseList');
  const baseLabel = document.getElementById('baseLabel');
  if (!state.base) {
    baseList.innerHTML = '<p class="opacity-60 text-sm italic">Scegli prima Affettato o Carne sopra.</p>';
    baseLabel.textContent = 'base';
  } else {
    baseLabel.textContent = state.base === 'affettato' ? 'affettato' : 'carne';
    baseList.innerHTML = ING[state.base].map(i => `
      <span class="chip ${state.baseItem===i.n?'selected':''}" data-type="baseItem" data-name="${i.n}">${i.n}</span>
    `).join('');
  }
  document.getElementById('salseList').innerHTML = ING.salse.map(i => `
    <span class="chip ${state.salsa===i.n?'selected':''}" data-type="salsa" data-name="${i.n}">${i.n}</span>
  `).join('');
  document.getElementById('formaggiList').innerHTML = ING.formaggi.map(i => `
    <span class="chip ${state.formaggi.has(i.n)?'selected':''}" data-type="formaggi" data-name="${i.n}" data-price="${i.p}">
      ${i.n} <span class="chip-price">+${fmt(i.p)}</span>
    </span>
  `).join('');
  document.getElementById('verdureList').innerHTML = ING.verdure.map(i => `
    <span class="chip ${state.verdure.has(i.n)?'selected':''}" data-type="verdure" data-name="${i.n}" data-price="${i.p}">
      ${i.n} <span class="chip-price">+${fmt(i.p)}</span>
    </span>
  `).join('');
  bindChips();
  renderRiepilogo();
}

function bindChips() {
  document.querySelectorAll('.chip').forEach(el => {
    el.onclick = () => {
      const t = el.dataset.type;
      const n = el.dataset.name;
      if (t === 'baseItem') state.baseItem = state.baseItem === n ? null : n;
      else if (t === 'salsa') state.salsa = state.salsa === n ? null : n;
      else if (t === 'formaggi') state.formaggi.has(n) ? state.formaggi.delete(n) : state.formaggi.add(n);
      else if (t === 'verdure') state.verdure.has(n) ? state.verdure.delete(n) : state.verdure.add(n);
      renderChips();
    };
  });
}

function renderRiepilogo() {
  const ul = document.getElementById('riepilogo');
  if (!state.base) {
    ul.innerHTML = '<li class="opacity-60 italic">Seleziona la base per iniziare…</li>';
    document.getElementById('totale').textContent = fmt(0);
    return;
  }
  let total = state.basePrice;
  const rows = [];
  rows.push(`<li>• <strong>Base:</strong> ${state.base === 'affettato' ? 'Affettato + Salsa' : 'Carne + Salsa'} <span class="opacity-70">(${fmt(state.basePrice)})</span></li>`);
  if (state.baseItem) rows.push(`<li>• <strong>${state.base==='affettato'?'Affettato':'Carne'}:</strong> ${state.baseItem}</li>`);
  if (state.salsa) rows.push(`<li>• <strong>Salsa:</strong> ${state.salsa}</li>`);
  state.formaggi.forEach(n => {
    const p = ING.formaggi.find(x => x.n===n).p; total += p;
    rows.push(`<li>• Formaggio: ${n} <span class="opacity-70">(+${fmt(p)})</span></li>`);
  });
  state.verdure.forEach(n => {
    const p = ING.verdure.find(x => x.n===n).p; total += p;
    rows.push(`<li>• Verdura: ${n} <span class="opacity-70">(+${fmt(p)})</span></li>`);
  });
  ul.innerHTML = rows.join('');
  document.getElementById('totale').textContent = fmt(total);

  const ordinaWa = document.getElementById('ordinaWa');
  const waHint = document.getElementById('waHint');
  const canOrder = !!state.base && !!state.salsa;
  ordinaWa.classList.toggle('wa-disabled', !canOrder);
  waHint.classList.toggle('hidden', canOrder);

  if (canOrder) {
    const nome = (document.getElementById('nomeInput')?.value || '').trim();
    const intro = nome ? `Ciao Omar, sono ${nome}, vorrei ordinare un panino:` : 'Ciao Omar, vorrei ordinare un panino:';
    const lines = [
      intro,
      `- Base: ${state.base==='affettato'?'Affettato+Salsa (€6)':'Carne+Salsa (€7)'}`,
      state.baseItem ? `- ${state.base==='affettato'?'Affettato':'Carne'}: ${state.baseItem}` : null,
      `- Salsa: ${state.salsa}`,
      state.formaggi.size ? `- Formaggi: ${[...state.formaggi].join(', ')}` : null,
      state.verdure.size ? `- Verdure: ${[...state.verdure].join(', ')}` : null,
      `Totale: ${fmt(total)}`,
    ].filter(Boolean).join('\n');
    ordinaWa.href = `https://wa.me/393406705066?text=${encodeURIComponent(lines)}`;
  } else {
    ordinaWa.href = '#';
  }
}

document.querySelectorAll('.base-btn').forEach(b => {
  b.onclick = () => {
    state.base = b.dataset.base;
    state.basePrice = state.base === 'affettato' ? 6.00 : 7.00;
    state.baseItem = null;
    document.querySelectorAll('.base-btn').forEach(x => x.style.borderColor = 'rgba(245,197,24,0.25)');
    b.style.borderColor = 'var(--giallo)';
    renderChips();
  };
});

renderChips();

document.getElementById('nomeInput').addEventListener('input', renderRiepilogo);
