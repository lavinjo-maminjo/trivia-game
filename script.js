/* ============ BAZA PODATAKA ============ */

const KATEGORIJE_KEY = "kviz_kategorije";
const PITANJA_KEY = "kviz_pitanja";
const LJESTVICA_KEY = "kviz_ljestvica";

const ZADANE_KATEGORIJE = [
  { id: "hrvatski", naziv: "Hrvatski jezik i književnost", ikona: "📖" },
  { id: "latinski", naziv: "Latinski jezik", ikona: "🏛️" },
  { id: "grčki", naziv: "Starogrčki jezik", ikona: "🏺" },
  { id: "matematika", naziv: "Matematika", ikona: "➗" },
  { id: "povijest", naziv: "Povijest", ikona: "📜" },
  { id: "geografija", naziv: "Geografija", ikona: "🗺️" },
  { id: "biologija", naziv: "Biologija", ikona: "🧬" },
  { id: "kemija", naziv: "Kemija", ikona: "⚗️" },
  { id: "fizika", naziv: "Fizika", ikona: "⚛️" },
  { id: "informatika", naziv: "Informatika", ikona: "💻" },
  { id: "engleski", naziv: "Engleski jezik", ikona: "🇬🇧" },
  { id: "njemački", naziv: "Njemački jezik", ikona: "🇩🇪" },
  { id: "vjeronauk", naziv: "Katolički vjeronauk", ikona: "✝️" },
  { id: "filozofija", naziv: "Filozofija i logika", ikona: "🤔" },
  { id: "glazba", naziv: "Glazbena umjetnost", ikona: "🎵" },
  { id: "likovna", naziv: "Likovna umjetnost", ikona: "🎨" },
  { id: "tjelesna", naziv: "Tjelesna i zdravstvena kultura", ikona: "⚽" },
];

const ZADANA_PITANJA = [
  { id: "hrv-01", kategorijaId: "hrvatski", pitanje: "Tko je autor drame „Gospoda Glembajevi”?", opcije: ["Miroslav Krleža", "Ranko Marinković", "Tin Ujević", "Antun Gustav Matoš"], tocanIndeks: 0, vrijemeSekunde: 30 },
  { id: "hrv-02", kategorijaId: "hrvatski", pitanje: "Koje pismo je iskorišteno na Bašćanskoj ploči?", opcije: ["Latinica", "Glagoljica", "Ćirilica", "Bosančica"], tocanIndeks: 1, vrijemeSekunde: 30 },
  { id: "hrv-03", kategorijaId: "hrvatski", pitanje: "Tko je napisao poemu „Smrt Smail-age Čengića”?", opcije: ["Petar Preradović", "Stanko Vraz", "Ivan Mažuranić", "Andrija Kačić Miošić"], tocanIndeks: 2, vrijemeSekunde: 30 },
  { id: "lat-01", kategorijaId: "latinski", pitanje: "Što latinska riječ „aqua” znači?", opcije: ["vatra", "voda", "zrak", "zemlja"], tocanIndeks: 1, vrijemeSekunde: 25 },
  { id: "lat-02", kategorijaId: "latinski", pitanje: "Koliko padeža ima latinski jezik?", opcije: ["4", "5", "6", "7"], tocanIndeks: 2, vrijemeSekunde: 30 },
  { id: "lat-03", kategorijaId: "latinski", pitanje: "Tko je napisao „Commentarii de bello Gallico”?", opcije: ["Ciceron", "Ovidije", "Vergilije", "Gaj Julije Cezar"], tocanIndeks: 3, vrijemeSekunde: 30 },
  { id: "grk-01", kategorijaId: "grčki", pitanje: "Što znači starogrčka riječ „ξένος” (ksenos)?", opcije: ["ratnik", "stranac, gost", "kralj", "učitelj"], tocanIndeks: 1, vrijemeSekunde: 25 },
  { id: "grk-02", kategorijaId: "grčki", pitanje: "Tko je autor epova „Ilijada” i „Odiseja”?", opcije: ["Heziod", "Sapfo", "Homer", "Pindar"], tocanIndeks: 2, vrijemeSekunde: 30 },
  { id: "grk-03", kategorijaId: "grčki", pitanje: "Koje grčko slovo izgovara se kao „f”?", opcije: ["χ (hi)", "ψ (psi)", "θ (teta)", "φ (fi)"], tocanIndeks: 3, vrijemeSekunde: 25 },
  { id: "mat-01", kategorijaId: "matematika", pitanje: "Koliko je 12 × 12?", opcije: ["124", "144", "148", "156"], tocanIndeks: 1, vrijemeSekunde: 20 },
  { id: "mat-02", kategorijaId: "matematika", pitanje: "Koliki je zbroj unutarnjih kutova trokuta (u stupnjevima)?", opcije: ["90", "180", "270", "360"], tocanIndeks: 1, vrijemeSekunde: 20 },
  { id: "mat-03", kategorijaId: "matematika", pitanje: "Kolika je vrijednost broja π zaokružena na dvije decimale?", opcije: ["3,12", "3,14", "3,16", "3,18"], tocanIndeks: 1, vrijemeSekunde: 20 },
  { id: "pov-01", kategorijaId: "povijest", pitanje: "U kojoj je godini osvojen (pao) Carigrad?", opcije: ["1096.", "1204.", "1453.", "1492."], tocanIndeks: 2, vrijemeSekunde: 30 },
  { id: "pov-02", kategorijaId: "povijest", pitanje: "Tko je bio prvi hrvatski kralj?", opcije: ["Tomislav", "Zvonimir", "Krešimir II.", "Držislav"], tocanIndeks: 0, vrijemeSekunde: 30 },
  { id: "pov-03", kategorijaId: "povijest", pitanje: "U kojoj je godini počeo Prvi svjetski rat?", opcije: ["1878.", "1905.", "1912.", "1914."], tocanIndeks: 3, vrijemeSekunde: 25 },
  { id: "geo-01", kategorijaId: "geografija", pitanje: "Koji je najviši vrh Hrvatske?", opcije: ["Sinjal na Dinali", "Vaganski vrh", "Sveti Jure", "Medvednica"], tocanIndeks: 0, vrijemeSekunde: 30 },
  { id: "geo-02", kategorijaId: "geografija", pitanje: "S koliko država graniči Hrvatska?", opcije: ["4", "5", "6", "7"], tocanIndeks: 1, vrijemeSekunde: 25 },
  { id: "geo-03", kategorijaId: "geografija", pitanje: "Koji je najveći hrvatski otok (po površini)?", opcije: ["Krk", "Cres", "Brač", "Hvar"], tocanIndeks: 1, vrijemeSekunde: 30 },
  { id: "bio-01", kategorijaId: "biologija", pitanje: "U kojem se staničnom organelu odvija stanično disanje?", opcije: ["u jezgri", "u ribosomu", "u mitohondriju", "u vakuoli"], tocanIndeks: 2, vrijemeSekunde: 30 },
  { id: "bio-02", kategorijaId: "biologija", pitanje: "Koliko kromosoma ima ljudska tjelesna (somatska) stanica?", opcije: ["23", "44", "46", "48"], tocanIndeks: 2, vrijemeSekunde: 25 },
  { id: "bio-03", kategorijaId: "biologija", pitanje: "Koji plin biljke troše tijekom fotosinteze?", opcije: ["kisik", "dušik", "helij", "ugljikov dioksid"], tocanIndeks: 3, vrijemeSekunde: 25 },
  { id: "kem-01", kategorijaId: "kemija", pitanje: "Koji je kemijski simbol zlata?", opcije: ["Ag", "Au", "Fe", "Cu"], tocanIndeks: 1, vrijemeSekunde: 20 },
  { id: "kem-02", kategorijaId: "kemija", pitanje: "Koliko atoma vodika ima u molekuli vode?", opcije: ["1", "2", "3", "4"], tocanIndeks: 1, vrijemeSekunde: 20 },
  { id: "kem-03", kategorijaId: "kemija", pitanje: "Što pH vrijednost opisuje?", opcije: ["temperaturu", "gustoću", "kiselost otopine", "električni napon"], tocanIndeks: 2, vrijemeSekunde: 25 },
  { id: "fiz-01", kategorijaId: "fizika", pitanje: "Koliko iznosi ubrzanje slobodnog pada na Zemlji?", opcije: ["oko 3,71 m/s²", "oko 6,67 m/s²", "oko 9,81 m/s²", "oko 12,4 m/s²"], tocanIndeks: 2, vrijemeSekunde: 25 },
  { id: "fiz-02", kategorijaId: "fizika", pitanje: "Tko je razvio teoriju relativnosti?", opcije: ["Isaac Newton", "Albert Einstein", "Nikola Tesla", "Max Planck"], tocanIndeks: 1, vrijemeSekunde: 25 },
  { id: "fiz-03", kategorijaId: "fizika", pitanje: "Koja je jedinica snage u SI sustavu?", opcije: ["džul (J)", "njutn (N)", "vat (W)", "paskal (Pa)"], tocanIndeks: 2, vrijemeSekunde: 25 },
  { id: "inf-01", kategorijaId: "informatika", pitanje: "Što znači kratica HTML?", opcije: ["HyperText Markup Language", "High Tech Modern Language", "Home Tool Markup Logic", "Hyper Transfer Machine Language"], tocanIndeks: 0, vrijemeSekunde: 30 },
  { id: "inf-02", kategorijaId: "informatika", pitanje: "Koliko bitova ima jedan bajt?", opcije: ["4", "8", "16", "32"], tocanIndeks: 1, vrijemeSekunde: 20 },
  { id: "inf-03", kategorijaId: "informatika", pitanje: "Koji je najveći broj koji se može zapisati s jednim bajtom?", opcije: ["127", "128", "255", "256"], tocanIndeks: 2, vrijemeSekunde: 25 },
  { id: "eng-01", kategorijaId: "engleski", pitanje: "Kako se na engleskome kaže „knjižnica”?", opcije: ["bookstore", "library", "bookshop", "laboratory"], tocanIndeks: 1, vrijemeSekunde: 25 },
  { id: "eng-02", kategorijaId: "engleski", pitanje: "Koji je prošli (simple past) oblik glagola „go”?", opcije: ["goed", "gone", "went", "going"], tocanIndeks: 2, vrijemeSekunde: 25 },
  { id: "eng-03", kategorijaId: "engleski", pitanje: "Što znači engleska pridjevka „diligent”?", opcije: ["lijen", "marljiv", "društven", "sretan"], tocanIndeks: 1, vrijemeSekunde: 25 },
  { id: "nje-01", kategorijaId: "njemački", pitanje: "Što znači njemačka riječ „Haus”?", opcije: ["kuća", "konj", "kapa", "dvorište"], tocanIndeks: 0, vrijemeSekunde: 25 },
  { id: "nje-02", kategorijaId: "njemački", pitanje: "Kako se na njemačkome kaže „hvala”?", opcije: ["bitte", "danke", "entschuldigung", "guten Tag"], tocanIndeks: 1, vrijemeSekunde: 20 },
  { id: "nje-03", kategorijaId: "njemački", pitanje: "Koji član odgovara riječi „Mädchen” (djevojčica)?", opcije: ["der", "die", "das", "den"], tocanIndeks: 2, vrijemeSekunde: 25 },
  { id: "vje-01", kategorijaId: "vjeronauk", pitanje: "Koliko sakramenata ima Katolička Crkva?", opcije: ["5", "6", "7", "8"], tocanIndeks: 2, vrijemeSekunde: 25 },
  { id: "vje-02", kategorijaId: "vjeronauk", pitanje: "Tko je bio prvi papa?", opcije: ["sv. Petar", "sv. Pavao", "sv. Ivan", "sv. Luka"], tocanIndeks: 0, vrijemeSekunde: 25 },
  { id: "vje-03", kategorijaId: "vjeronauk", pitanje: "Koja je prva knjiga Biblije?", opcije: ["Izlazak", "Postanak", "Levitski zakonik", "Brojevi"], tocanIndeks: 1, vrijemeSekunde: 25 },
  { id: "fil-01", kategorijaId: "filozofija", pitanje: "Tko je izrekao „Mislim, dakle postojim”?", opcije: ["Platon", "Sokrat", "René Descartes", "Immanuel Kant"], tocanIndeks: 2, vrijemeSekunde: 30 },
  { id: "fil-02", kategorijaId: "filozofija", pitanje: "Koji je grčki mislioc bio učitelj Aleksandra Velikoga?", opcije: ["Aristotel", "Heraklit", "Demokrit", "Pitagora"], tocanIndeks: 0, vrijemeSekunde: 30 },
  { id: "fil-03", kategorijaId: "filozofija", pitanje: "Što je silogizam?", opcije: ["vrsta retoričke figure", "zaključak iz dviju premisa i konkluzije", "dokaz proturječjem", "definicija pojma"], tocanIndeks: 1, vrijemeSekunde: 30 },
  { id: "glz-01", kategorijaId: "glazba", pitanje: "Koliko crta ima notni sustav (linije)?", opcije: ["4", "5", "6", "7"], tocanIndeks: 1, vrijemeSekunde: 20 },
  { id: "glz-02", kategorijaId: "glazba", pitanje: "Koji je skladatelj poznat po nokturnima za klavir?", opcije: ["Richard Wagner", "Franz Liszt", "Giuseppe Verdi", "Frédéric Chopin"], tocanIndeks: 3, vrijemeSekunde: 30 },
  { id: "glz-03", kategorijaId: "glazba", pitanje: "Kako se zove znak koji u notama označava tišinu?", opcije: ["pauza", "predznak", "koralj", "takt"], tocanIndeks: 0, vrijemeSekunde: 25 },
  { id: "lik-01", kategorijaId: "likovna", pitanje: "Tko je naslikao „Mona Lisu”?", opcije: ["Michelangelo", "Leonardo da Vinci", "Raffael", "Botticelli"], tocanIndeks: 1, vrijemeSekunde: 25 },
  { id: "lik-02", kategorijaId: "likovna", pitanje: "Koje su primarne boje u slikarstvu?", opcije: ["crvena, žuta, plava", "zelena, narančasta, ljubičasta", "crna, bijela, siva", "crvena, zelena, plava"], tocanIndeks: 0, vrijemeSekunde: 25 },
  { id: "lik-03", kategorijaId: "likovna", pitanje: "Tko je autor slike „Guernica”?", opcije: ["Salvador Dalí", "Joan Miró", "Pablo Picasso", "Marc Chagall"], tocanIndeks: 2, vrijemeSekunde: 30 },
  { id: "tje-01", kategorijaId: "tjelesna", pitanje: "Koliko igrača jedne ekipe je na terenu u rukometu?", opcije: ["5", "6", "7", "11"], tocanIndeks: 2, vrijemeSekunde: 20 },
  { id: "tje-02", kategorijaId: "tjelesna", pitanje: "Koliko igrača jedne ekipe je na terenu u odbojci?", opcije: ["5", "6", "7", "9"], tocanIndeks: 1, vrijemeSekunde: 20 },
  { id: "tje-03", kategorijaId: "tjelesna", pitanje: "Koji sport NE pripada atletici?", opcije: ["skok u dalj", "trčanje na 100 m", "bacanje kugle", "biciklizam"], tocanIndeks: 3, vrijemeSekunde: 20 },
];

/* ============ SPREMIŠTE ============ */

function ucitajKategorije() {
  try {
    const parsed = JSON.parse(localStorage.getItem(KATEGORIJE_KEY) || "null");
    if (Array.isArray(parsed) && parsed.length) return parsed;
  } catch (e) { /* oštećeno spremište – koristi zadane */ }
  return [...ZADANE_KATEGORIJE];
}

function ucitajPitanja() {
  try {
    const parsed = JSON.parse(localStorage.getItem(PITANJA_KEY) || "null");
    if (Array.isArray(parsed) && parsed.length) return parsed;
  } catch (e) { /* oštećeno spremište – koristi zadana */ }
  return [...ZADANA_PITANJA];
}

function ucitajLjestvicu() {
  try {
    const parsed = JSON.parse(localStorage.getItem(LJESTVICA_KEY) || "null");
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) { return []; }
}

function spremiSve() {
  localStorage.setItem(KATEGORIJE_KEY, JSON.stringify(kategorije));
  localStorage.setItem(PITANJA_KEY, JSON.stringify(pitanja));
}

function spremiLjestvicu() {
  localStorage.setItem(LJESTVICA_KEY, JSON.stringify(ljestvica));
}

/* ============ STANJE ============ */

let kategorije = ucitajKategorije();
let pitanja = ucitajPitanja();
let ljestvica = ucitajLjestvicu();

let kategorijaZaUredivanje = null;
let pitanjeZaUredivanje = null;

const igra = {
  pitanja: [],
  trenutno: 0,
  tocno: 0,
  vremena: [],
  ukupnoVrijeme: 0,
  tajmer: null,
  preostaloSekundi: 0,
  pocetakPitanja: 0,
  odgovoreno: false,
  zavrseno: false,
};

/* ============ POMOĆNE FUNKCIJE ============ */

const $ = (id) => document.getElementById(id);

function prikaziPogled(naziv) {
  const pogled = $("view-" + naziv);
  if (!pogled) {
    console.error("Nepostojeći pogled: view-" + naziv);
    return;
  }
  document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
  pogled.classList.add("active");
  window.scrollTo({ top: 0 });
}

function izbjegnijiHtml(tekst) {
  const div = document.createElement("div");
  div.textContent = String(tekst);
  return div.innerHTML;
}

let toastTajmer = null;
function prikaziToast(poruka) {
  const el = $("toast");
  el.textContent = poruka;
  el.classList.remove("hidden");
  clearTimeout(toastTajmer);
  toastTajmer = setTimeout(() => el.classList.add("hidden"), 2400);
}

function formatirajVrijeme(ms) {
  const sekunde = ms / 1000;
  return sekunde >= 60
    ? `${Math.floor(sekunde / 60)} min ${Math.round(sekunde % 60)} s`
    : `${sekunde.toFixed(1)} s`;
}

function kategorijaPoId(id) {
  return kategorije.find((k) => k.id === id);
}

function nazivKategorije(id) {
  const k = kategorijaPoId(id);
  return k ? k.naziv : "(nepoznata kategorija)";
}

/* Koliko se nasumičnih pitanja vuče iz kategorije u jednoj partiji */
const BROJ_PITANJA_U_PARTIJI = 10;

function izmijesaj(polje) {
  const kopija = [...polje];
  for (let i = kopija.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [kopija[i], kopija[j]] = [kopija[j], kopija[i]];
  }
  return kopija;
}

/* Usporedba odgovora: mala/velika slova, višestruki razmaci, dijakritike i
   točka na kraju ne utječu ("Aqua " == "aqua", "ć" == "c") */
function normalizirajOdgovor(tekst) {
  return String(tekst)
    .trim()
    .toLowerCase()
    .replace(/[.,!?;:]+$/, "")
    .replace(/\s+/g, " ")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/ð/g, "d");
}

function tipPitanja(p) {
  return p.tip === "pisanje" || p.tip === "ispunjavanje" ? p.tip : "opcije";
}

/* ============ UREĐIVAČ: KATEGORIJE ============ */

function renderKategorijaPopis() {
  const popis = $("category-list");
  popis.innerHTML = "";

  kategorije.forEach((k) => {
    const broj = pitanja.filter((p) => p.kategorijaId === k.id).length;
    const li = document.createElement("li");
    li.className = "category-item";
    li.innerHTML = `
      <span class="cat-label">${izbjegnijiHtml(k.ikona || "📚")} <strong>${izbjegnijiHtml(k.naziv)}</strong>
      <span class="hint">· ${broj} pitanja</span></span>
      <span class="q-actions">
        <button class="btn small outline" data-action="edit">Uredi</button>
        <button class="btn small danger" data-action="delete">Izbriši</button>
      </span>
    `;
    li.querySelector('[data-action="edit"]').addEventListener("click", () => zapocniUredivanjeKategorije(k.id));
    li.querySelector('[data-action="delete"]').addEventListener("click", () => izbrisiKategoriju(k.id));
    popis.appendChild(li);
  });
}

function resetirajKategorijaFormu() {
  kategorijaZaUredivanje = null;
  $("category-form").reset();
  $("btn-save-category").textContent = "Dodaj kategoriju";
  $("btn-cancel-category").classList.add("hidden");
}

function zapocniUredivanjeKategorije(id) {
  const k = kategorijaPoId(id);
  if (!k) return;
  kategorijaZaUredivanje = id;
  $("cat-name").value = k.naziv;
  $("cat-icon").value = k.ikona || "";
  $("btn-save-category").textContent = "Spremi promjene";
  $("btn-cancel-category").classList.remove("hidden");
}

function izbrisiKategoriju(id) {
  const brojPitanja = pitanja.filter((p) => p.kategorijaId === id).length;
  const upozorenje = brojPitanja
    ? `Izbrisati kategoriju „${nazivKategorije(id)}”? Ovim će se izbrisati i ${brojPitanja} pitanja u njoj.`
    : `Izbrisati kategoriju „${nazivKategorije(id)}”?`;
  if (!confirm(upozorenje)) return;
  kategorije = kategorije.filter((k) => k.id !== id);
  pitanja = pitanja.filter((p) => p.kategorijaId !== id);
  spremiSve();
  resetirajKategorijaFormu();
  renderKategorijaPopis();
  renderPopunSelektore();
  renderPitanjaPopis();
  prikaziToast("Kategorija izbrisana");
}

$("category-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const naziv = $("cat-name").value.trim();
  const ikona = $("cat-icon").value.trim() || "📚";
  if (!naziv) { prikaziToast("Upiši naziv predmeta"); return; }

  if (kategorijaZaUredivanje) {
    const k = kategorijaPoId(kategorijaZaUredivanje);
    if (k) { k.naziv = naziv; k.ikona = ikona; }
    prikaziToast("Kategorija ažurirana");
  } else {
    let id = naziv.toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "kat";
    while (kategorijaPoId(id)) id = id + "-" + Math.random().toString(36).slice(2, 5);
    kategorije.push({ id, naziv, ikona });
    prikaziToast("Kategorija dodana");
  }

  spremiSve();
  resetirajKategorijaFormu();
  renderKategorijaPopis();
  renderPopunSelektore();
  renderPitanjaPopis();
});

$("btn-cancel-category").addEventListener("click", resetirajKategorijaFormu);

/* ============ UREĐIVAČ: PITANJA ============ */

function renderPopunSelektore() {
  const opcije = kategorije
    .map((k) => `<option value="${izbjegnijiHtml(k.id)}">${izbjegnijiHtml(k.ikona || "📚")} ${izbjegnijiHtml(k.naziv)}</option>`)
    .join("");

  $("q-category").innerHTML = opcije;
  $("filter-category").innerHTML =
    `<option value="">Sve kategorije (${pitanja.length})</option>` +
    kategorije
      .map((k) => {
        const broj = pitanja.filter((p) => p.kategorijaId === k.id).length;
        return `<option value="${izbjegnijiHtml(k.id)}">${izbjegnijiHtml(k.ikona || "📚")} ${izbjegnijiHtml(k.naziv)} (${broj})</option>`;
      })
      .join("");
}

function renderPitanjaPopis() {
  const popis = $("question-list");
  const filter = $("filter-category").value;
  const vidljiva = filter ? pitanja.filter((p) => p.kategorijaId === filter) : pitanja;

  $("question-count").textContent = `${vidljiva.length}${filter ? ` / ${pitanja.length}` : ""}`;
  popis.innerHTML = "";

  if (!vidljiva.length) {
    popis.innerHTML = '<li class="empty">Nema pitanja. Dodaj ih lijevo ili uvezi JSON!</li>';
    return;
  }

  const OZNAKE_TIPA = { opcije: "◉ odabir A–D", pisanje: "✎ pisanje", ispunjavanje: "▭ ispunjavanje" };

  vidljiva.forEach((p) => {
    const tip = tipPitanja(p);
    const tocanTekst = tip === "opcije"
      ? (p.opcije || [])[p.tocanIndeks] || "—"
      : (p.tocanOdgovor || ["—"])[0];
    const li = document.createElement("li");
    li.className = "question-item";
    li.innerHTML = `
      <div class="q-text">${izbjegnijiHtml(p.pitanje)}</div>
      <div class="q-meta">
        <span class="cat-badge">${izbjegnijiHtml((kategorijaPoId(p.kategorijaId) || {}).ikona || "📚")} ${izbjegnijiHtml(nazivKategorije(p.kategorijaId))}</span>
        · <span class="tip-badge">${OZNAKE_TIPA[tip]}</span>
        · ✔ ${izbjegnijiHtml(tocanTekst)} · ⏱ ${p.vrijemeSekunde || 30} s
      </div>
      <div class="q-actions">
        <button class="btn small outline" data-action="edit">Uredi</button>
        <button class="btn small danger" data-action="delete">Izbriši</button>
      </div>
    `;
    li.querySelector('[data-action="edit"]').addEventListener("click", () => zapocniUredivanjePitanja(p.id));
    li.querySelector('[data-action="delete"]').addEventListener("click", () => izbrisiPitanje(p.id));
    popis.appendChild(li);
  });
}

function resetirajPitanjaFormu() {
  pitanjeZaUredivanje = null;
  $("form-title").textContent = "Dodaj novo pitanje";
  $("question-form").reset();
  $("q-time").value = 30;
  $("q-tocan").value = "";
  $("q-varijante").value = "";
  document.querySelector('input[name="correct-option"][value="0"]').checked = true;
  azurirajFormuPoTipu();
  $("btn-cancel-edit").classList.add("hidden");
}

/* Prikazuje/sakriva polja ovisno o tipu pitanja */
function azurirajFormuPoTipu() {
  const tip = $("q-tip").value;
  $("opcije-blok").classList.toggle("hidden", tip !== "opcije");
  $("upis-blok").classList.toggle("hidden", tip === "opcije");
  $("upis-hint").style.display = tip === "ispunjavanje" ? "" : "none";
  document.querySelectorAll("#opcije-blok .q-option").forEach((i) => (i.required = tip === "opcije"));
  $("q-tocan").required = tip !== "opcije";
}

function zapocniUredivanjePitanja(id) {
  const p = pitanja.find((x) => x.id === id);
  if (!p) return;
  pitanjeZaUredivanje = id;
  $("form-title").textContent = "Uredi pitanje";
  $("q-category").value = p.kategorijaId;
  $("q-text").value = p.pitanje;
  $("q-tip").value = tipPitanja(p);
  azurirajFormuPoTipu();
  if (tipPitanja(p) === "opcije") {
    document.querySelectorAll(".q-option").forEach((input) => {
      input.value = p.opcije[Number(input.dataset.index)] || "";
    });
    document.querySelector(`input[name="correct-option"][value="${p.tocanIndeks}"]`).checked = true;
    $("q-tocan").value = "";
    $("q-varijante").value = "";
  } else {
    $("q-tocan").value = (p.tocanOdgovor || [""])[0] || "";
    $("q-varijante").value = (p.tocanOdgovor || []).slice(1).join(", ");
  }
  $("q-time").value = p.vrijemeSekunde || 30;
  $("btn-cancel-edit").classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function izbrisiPitanje(id) {
  if (!confirm("Izbrisati ovo pitanje?")) return;
  pitanja = pitanja.filter((p) => p.id !== id);
  spremiSve();
  renderPopunSelektore();
  renderPitanjaPopis();
  prikaziToast("Pitanje izbrisano");
}

$("question-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const tip = $("q-tip").value;
  const tekst = $("q-text").value.trim();
  const kategorijaId = $("q-category").value;
  if (!tekst) { prikaziToast("Upiši tekst pitanja"); return; }
  if (!kategorijaId) { prikaziToast("Prvo dodaj barem jednu kategoriju"); return; }
  if (tip === "ispunjavanje" && !tekst.includes("___")) {
    prikaziToast("Za ispunjavanje uključi prazninu ___ u tekst pitanja");
    return;
  }
  const vrijemeSekunde = Math.min(300, Math.max(5, Number($("q-time").value) || 30));

  let sadrzaj;
  if (tip === "opcije") {
    const opcije = [...document.querySelectorAll(".q-option")].map((i) => i.value.trim());
    if (opcije.some((o) => !o)) { prikaziToast("Ispuni sve četiri odgovora"); return; }
    const tocanIndeks = Number(document.querySelector('input[name="correct-option"]:checked').value);
    sadrzaj = { opcije, tocanIndeks };
  } else {
    const glavni = $("q-tocan").value.trim();
    const varijante = $("q-varijante").value.split(",").map((v) => v.trim()).filter(Boolean);
    if (!glavni) { prikaziToast("Upiši točan odgovor"); return; }
    sadrzaj = { tocanOdgovor: [glavni, ...varijante] };
  }

  if (pitanjeZaUredivanje) {
    const i = pitanja.findIndex((x) => x.id === pitanjeZaUredivanje);
    if (i >= 0) pitanja[i] = { ...pitanja[i], kategorijaId, pitanje: tekst, tip, vrijemeSekunde, ...sadrzaj };
    prikaziToast("Pitanje ažurirano");
  } else {
    pitanja.push({
      id: "p" + Date.now() + Math.random().toString(36).slice(2, 7),
      kategorijaId, pitanje: tekst, tip, vrijemeSekunde, ...sadrzaj,
    });
    prikaziToast("Pitanje dodano");
  }

  spremiSve();
  resetirajPitanjaFormu();
  renderPopunSelektore();
  renderPitanjaPopis();
});

$("q-tip").addEventListener("change", azurirajFormuPoTipu);

$("btn-cancel-edit").addEventListener("click", resetirajPitanjaFormu);
$("filter-category").addEventListener("change", renderPitanjaPopis);

/* ============ JSON UVOZ / IZVOZ ============ */

function validirajUvoz(podatak) {
  if (!podatak || typeof podatak !== "object") {
    return { greska: "JSON nije valjan objekt." };
  }
  let noveKategorije = [];
  let novaPitanja = [];

  if (Array.isArray(podatak)) {
    novaPitanja = podatak;
  } else {
    noveKategorije = Array.isArray(podatak.kategorije) ? podatak.kategorije : [];
    novaPitanja = Array.isArray(podatak.pitanja) ? podatak.pitanja : [];
  }

  if (!novaPitanja.length && !noveKategorije.length) {
    return { greska: "U JSON-u nema kategorija ni pitanja." };
  }

  for (const k of noveKategorije) {
    if (!k || typeof k.id !== "string" || typeof k.naziv !== "string" || !k.id || !k.naziv) {
      return { greska: "Nevaljana kategorija: svaka treba imati polja \"id\" i \"naziv\"." };
    }
  }
  for (const p of novaPitanja) {
    const idStr = p && p.id ? p.id : "?";
    if (!p || typeof p.kategorijaId !== "string" || typeof p.pitanje !== "string") {
      return { greska: `Nevaljano pitanje (id: ${idStr}): treba \"kategorijaId\" i \"pitanje\".` };
    }
    const tip = p.tip || "opcije";
    if (!["opcije", "pisanje", "ispunjavanje"].includes(tip)) {
      return { greska: `Pitanje (id: ${idStr}) ima nepoznat \"tip\": \"${tip}\". Dozvoljeno: opcije, pisanje, ispunjavanje.` };
    }
    if (tip === "opcije") {
      if (!Array.isArray(p.opcije) || p.opcije.length < 2 || p.opcije.length > 4 ||
          !Number.isInteger(p.tocanIndeks) || p.tocanIndeks < 0 || p.tocanIndeks >= p.opcije.length) {
        return { greska: `Pitanje s odabirom (id: ${idStr}) treba 2–4 \"opcije\" i valjan \"tocanIndeks\".` };
      }
    } else {
      if (!Array.isArray(p.tocanOdgovor) || p.tocanOdgovor.length < 1 ||
          p.tocanOdgovor.some((t) => typeof t !== "string" || !t.trim())) {
        return { greska: `Pitanje tipa \"${tip}\" (id: ${idStr}) treba \"tocanOdgovor\" — polje s barem jednim točnim odgovorom.` };
      }
      if (tip === "ispunjavanje" && !p.pitanje.includes("___")) {
        return { greska: `Pitanje tipa \"ispunjavanje\" (id: ${idStr}) treba prazninu ___ u tekstu pitanja.` };
      }
    }
  }
  return { noveKategorije, novaPitanja };
}

function primijeniUvoz(noveKategorije, novaPitanja, tise = false) {
  let dodaneKat = 0, azuriraneKat = 0, dodanaPit = 0, azuriranaPit = 0;

  for (const k of noveKategorije) {
    const postojeca = kategorijaPoId(k.id);
    if (postojeca) { Object.assign(postojeca, { naziv: k.naziv, ikona: k.ikona || postojeca.ikona }); azuriraneKat++; }
    else { kategorije.push({ id: k.id, naziv: k.naziv, ikona: k.ikona || "📚", opis: k.opis }); dodaneKat++; }
  }

  const poznatiId = new Set(kategorije.map((k) => k.id));
  for (const p of novaPitanja) {
    if (!poznatiId.has(p.kategorijaId)) {
      if (!tise) prikaziToast(`❌ Pitanje "${p.id}" upućuje na nepoznatu kategoriju "${p.kategorijaId}" — preskočeno.`);
      continue;
    }
    const tip = p.tip || "opcije";
    const normalizirano = tip === "opcije"
      ? { id: p.id, kategorijaId: p.kategorijaId, pitanje: p.pitanje, opcije: p.opcije,
          tocanIndeks: p.tocanIndeks, vrijemeSekunde: p.vrijemeSekunde || 30 }
      : { id: p.id, kategorijaId: p.kategorijaId, pitanje: p.pitanje, tip,
          tocanOdgovor: p.tocanOdgovor, vrijemeSekunde: p.vrijemeSekunde || 30 };
    const i = pitanja.findIndex((x) => x.id === p.id);
    if (i >= 0) { pitanja[i] = normalizirano; azuriranaPit++; }
    else { pitanja.push(normalizirano); dodanaPit++; }
  }

  return { dodaneKat, azuriraneKat, dodanaPit, azuriranaPit };
}

function uveziPodatke(podatak) {
  const provjera = validirajUvoz(podatak);
  if (provjera.greska) { prikaziToast("❌ " + provjera.greska); return false; }

  const r = primijeniUvoz(provjera.noveKategorije, provjera.novaPitanja);

  spremiSve();
  renderKategorijaPopis();
  renderPopunSelektore();
  renderPitanjaPopis();
  prikaziToast(`✅ Uvezeno: +${r.dodaneKat} kategorija, ~${r.azuriraneKat} ažuriranih, +${r.dodanaPit} pitanja, ~${r.azuriranaPit} ažuriranih`);
  return true;
}

async function ucitajBazuIzDatoteke() {
  try {
    const odgovor = await fetch("pitanja.json", { cache: "no-store" });
    if (!odgovor.ok) return;
    const provjera = validirajUvoz(await odgovor.json());
    if (provjera.greska) return;
    const r = primijeniUvoz(provjera.noveKategorije, provjera.novaPitanja, true);
    if (!r.dodaneKat && !r.azuriraneKat && !r.dodanaPit && !r.azuriranaPit) return;
    spremiSve();
    renderKategorijaPopis();
    renderPopunSelektore();
    renderPitanjaPopis();
    prikaziToast(`✅ Baza osvježena iz pitanja.json: +${r.dodaneKat} kategorija, +${r.dodanaPit} pitanja`);
  } catch (e) {
    /* datoteka nedostupna (npr. lokalno otvaranje bez poslužitelja) — ostaju postojeći podaci */
  }
}

$("btn-import-json").addEventListener("click", () => {
  const tekst = $("json-text").value.trim();
  if (!tekst) { prikaziToast("Zalijepi JSON ili odaberi datoteku"); return; }
  try {
    if (uveziPodatke(JSON.parse(tekst))) $("json-text").value = "";
  } catch (e) {
    prikaziToast("❌ JSON se ne može pročitati: " + e.message);
  }
});

$("json-file").addEventListener("change", (e) => {
  const datoteka = e.target.files[0];
  if (!datoteka) return;
  const citac = new FileReader();
  citac.onload = () => {
    try {
      const podatak = JSON.parse(citac.result);
      $("json-text").value = JSON.stringify(podatak, null, 2);
      uveziPodatke(podatak);
    } catch (err) {
      prikaziToast("❌ Datoteka nije valjan JSON: " + err.message);
    }
  };
  citac.readAsText(datoteka, "utf-8");
  e.target.value = "";
});

$("btn-export-json").addEventListener("click", () => {
  const podatak = JSON.stringify({ kategorije, pitanja }, null, 2);
  const blob = new Blob([podatak], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "pitanja.json";
  a.click();
  URL.revokeObjectURL(url);
  prikaziToast("Datoteka pitanja.json preuzeta");
});

$("btn-reset-data").addEventListener("click", () => {
  if (!confirm("Vratiti zadane kategorije i pitanja? Trenutni podaci bit će zamijenjeni.")) return;
  kategorije = [...ZADANE_KATEGORIJE];
  pitanja = [...ZADANA_PITANJA];
  spremiSve();
  resetirajKategorijaFormu();
  resetirajPitanjaFormu();
  renderKategorijaPopis();
  renderPopunSelektore();
  renderPitanjaPopis();
  prikaziToast("Zadani podaci vraćeni");
  ucitajBazuIzDatoteke();
});

/* ============ IGRA ============ */

function pokreniOdabirKategorije() {
  const kontejner = $("category-choices");
  kontejner.innerHTML = "";

  const svi = document.createElement("button");
  svi.className = "category-card category-all";
  svi.innerHTML = `<span class="cat-icon">🎲</span><span class="cat-name">Sve kategorije</span><span class="hint">${pitanja.length} pitanja → igra se ${Math.min(BROJ_PITANJA_U_PARTIJI, pitanja.length)} nasumičnih</span>`;
  svi.addEventListener("click", () => pokreniIgru(null));
  kontejner.appendChild(svi);

  kategorije.forEach((k) => {
    const broj = pitanja.filter((p) => p.kategorijaId === k.id).length;
    if (!broj) return;
    const btn = document.createElement("button");
    btn.className = "category-card";
    const hint = broj > BROJ_PITANJA_U_PARTIJI
      ? `${broj} pitanja → igra se ${BROJ_PITANJA_U_PARTIJI} nasumičnih`
      : `${broj} pitanja`;
    btn.innerHTML = `<span class="cat-icon">${izbjegnijiHtml(k.ikona || "📚")}</span><span class="cat-name">${izbjegnijiHtml(k.naziv)}</span><span class="hint">${hint}</span>`;
    btn.addEventListener("click", () => pokreniIgru(k.id));
    kontejner.appendChild(btn);
  });

  prikaziPogled("odabir");
}

function pokreniIgru(kategorijaId) {
  const dostupna = kategorijaId ? pitanja.filter((p) => p.kategorijaId === kategorijaId) : [...pitanja];
  if (!dostupna.length) {
    prikaziToast("Nema pitanja u toj kategoriji — pitaj uređivača da ih doda!");
    return;
  }
  igra.pitanja = izmijesaj(dostupna).slice(0, BROJ_PITANJA_U_PARTIJI);
  if (dostupna.length > igra.pitanja.length) {
    prikaziToast(`🎲 Nasumično odabrano ${igra.pitanja.length} od ${dostupna.length} pitanja`);
  }
  igra.trenutno = 0;
  igra.tocno = 0;
  igra.vremena = [];
  igra.ukupnoVrijeme = 0;
  igra.zavrseno = false;
  clearInterval(igra.tajmer);
  prikaziPogled("igra");
  prikaziPitanje();
}

function prikaziPitanje() {
  const p = igra.pitanja[igra.trenutno];
  igra.odgovoreno = false;

  $("quiz-progress").textContent = `Pitanje ${igra.trenutno + 1} / ${igra.pitanja.length}`;
  $("quiz-score-live").textContent = `Točno: ${igra.tocno}`;
  $("question-last-time").textContent = igra.vremena.length
    ? `Prošli odgovor: ${formatirajVrijeme(igra.vremena[igra.vremena.length - 1])}`
    : "";
  $("quiz-question").textContent = p.pitanje;
  $("question-timer").textContent = `${p.vrijemeSekunde || 30} s`;
  $("correct-answer-reveal").classList.add("hidden");

  const opcijeEl = $("quiz-options");
  opcijeEl.innerHTML = "";

  if (tipPitanja(p) === "opcije") {
    const slova = ["A", "B", "C", "D"];
    p.opcije.forEach((opcija, i) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.innerHTML = `<strong>${slova[i]}.</strong> ${izbjegnijiHtml(opcija)}`;
      btn.addEventListener("click", () => odgovori(i));
      opcijeEl.appendChild(btn);
    });
  } else {
    const red = document.createElement("div");
    red.className = "answer-row";
    red.innerHTML = `
      <input type="text" id="answer-input" autocomplete="off" spellcheck="false"
        placeholder="${tipPitanja(p) === "ispunjavanje" ? "Upiši riječ za ___…" : "Upiši svoj odgovor…"}" />
      <button type="button" id="answer-check" class="btn primary">Provjeri</button>
    `;
    opcijeEl.appendChild(red);
    const input = $("answer-input");
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); provjeriUpisaniOdgovor(); }
    });
    $("answer-check").addEventListener("click", provjeriUpisaniOdgovor);
    input.focus();
  }

  pokreniTajmer(p.vrijemeSekunde || 30);
}

function pokreniTajmer(limit) {
  igra.preostaloSekundi = limit;
  igra.pocetakPitanja = Date.now();
  azurirajTajmerTraku();
  clearInterval(igra.tajmer);
  igra.tajmer = setInterval(() => {
    igra.preostaloSekundi -= 0.1;
    if (igra.preostaloSekundi <= 0) {
      igra.preostaloSekundi = 0;
      azurirajTajmerTraku();
      clearInterval(igra.tajmer);
      odgovori(null);
      return;
    }
    azurirajTajmerTraku();
  }, 100);
}

function azurirajTajmerTraku() {
  const p = igra.pitanja[igra.trenutno];
  const omjer = igra.preostaloSekundi / (p.vrijemeSekunde || 30);
  const traka = $("timer-bar");
  traka.style.width = `${omjer * 100}%`;
  traka.classList.toggle("warning", omjer <= 0.5 && omjer > 0.2);
  traka.classList.toggle("danger", omjer <= 0.2);
  $("question-timer").textContent = `${Math.ceil(igra.preostaloSekundi)} s`;
}

function odgovori(index) {
  if (igra.odgovoreno || igra.zavrseno) return;
  const p = igra.pitanja[igra.trenutno];
  const jeTocno = tipPitanja(p) === "opcije" && index === p.tocanIndeks;
  zabiljeziOdgovor(jeTocno, index, `Točan odgovor: ${p.opcije[p.tocanIndeks]}`);
}

function provjeriUpisaniOdgovor() {
  if (igra.odgovoreno || igra.zavrseno) return;
  const p = igra.pitanja[igra.trenutno];
  const upisano = $("answer-input") ? $("answer-input").value : "";
  const jeTocno =
    upisano.trim() !== "" &&
    (p.tocanOdgovor || []).some((t) => normalizirajOdgovor(t) === normalizirajOdgovor(upisano));
  zabiljeziOdgovor(jeTocno, null, `Točan odgovor: ${(p.tocanOdgovor || ["—"])[0]}`, upisano);
}

function zabiljeziOdgovor(jeTocno, index, otkrijTekst, upisano) {
  igra.odgovoreno = true;
  clearInterval(igra.tajmer);

  const p = igra.pitanja[igra.trenutno];
  const proteklo = Date.now() - igra.pocetakPitanja;
  igra.vremena.push(proteklo);
  igra.ukupnoVrijeme += proteklo;

  if (tipPitanja(p) === "opcije") {
    const gumbi = [...document.querySelectorAll(".option-btn")];
    gumbi.forEach((g) => (g.disabled = true));
    if (gumbi[p.tocanIndeks]) gumbi[p.tocanIndeks].classList.add("correct");
    if (index !== null && !jeTocno && gumbi[index]) gumbi[index].classList.add("wrong");
  } else {
    const input = $("answer-input");
    const gumb = $("answer-check");
    if (input) { input.disabled = true; input.classList.add(jeTocno ? "correct" : "wrong"); }
    if (gumb) gumb.disabled = true;
  }

  const otkrivanje = $("correct-answer-reveal");
  otkrivanje.textContent = otkrijTekst;
  otkrivanje.classList.remove("hidden");

  if (jeTocno) {
    igra.tocno += 1;
    prikaziToast(`Točno! (${formatirajVrijeme(proteklo)})`);
  } else {
    prikaziToast(index === null && upisano === undefined ? "Vrijeme je isteklo!" : "Netočno!");
  }

  $("quiz-score-live").textContent = `Točno: ${igra.tocno}`;
  setTimeout(sljedecePitanje, 1600);
}

function sljedecePitanje() {
  if (igra.zavrseno) return;
  igra.trenutno += 1;
  if (igra.trenutno >= igra.pitanja.length) zavrsiIgru();
  else prikaziPitanje();
}

function zavrsiIgru() {
  igra.zavrseno = true;
  clearInterval(igra.tajmer);
  renderRezultate();
  prikaziPogled("rezultati");
}

/* ============ REZULTATI ============ */

let rezultatUCekanju = null;

function renderRezultate() {
  const ukupno = igra.pitanja.length;
  const prosjek = igra.vremena.length
    ? igra.vremena.reduce((a, b) => a + b, 0) / igra.vremena.length
    : 0;

  $("results-summary").innerHTML = `
    <div class="stat-box">
      <div class="stat-value">${igra.tocno}/${ukupno}</div>
      <div class="stat-label">Točnih odgovora</div>
    </div>
    <div class="stat-box">
      <div class="stat-value">${formatirajVrijeme(igra.ukupnoVrijeme)}</div>
      <div class="stat-label">Ukupno vrijeme</div>
    </div>
    <div class="stat-box">
      <div class="stat-value">${formatirajVrijeme(prosjek)}</div>
      <div class="stat-label">Prosječno / pitanje</div>
    </div>
  `;

  $("player-name").value = "";
  rezultatUCekanju = {
    naziv: null,
    tocno: igra.tocno,
    ukupno,
    ukupnoVrijeme: igra.ukupnoVrijeme,
    datum: new Date().toISOString(),
  };
}

$("name-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const naziv = $("player-name").value.trim();
  if (!naziv) { prikaziToast("Upiši nadimak (ili se spremi anonimno)"); return; }
  rezultatUCekanju.naziv = naziv;
  spremiRezultat();
});

$("btn-anonymous").addEventListener("click", () => {
  rezultatUCekanju.naziv = "Anoniman";
  spremiRezultat();
});

function spremiRezultat() {
  ljestvica.push(rezultatUCekanju);
  spremiLjestvicu();
  rezultatUCekanju = null;
  prikaziToast("Rezultat spremljen na ljestvicu!");
  renderLjestvicu();
  prikaziPogled("ljestvica");
}

/* ============ LJESTVICA ============ */

function renderLjestvicu() {
  const tijelo = $("leaderboard-body");
  const prazno = $("leaderboard-empty");
  tijelo.innerHTML = "";

  if (!ljestvica.length) {
    prazno.classList.remove("hidden");
    return;
  }
  prazno.classList.add("hidden");

  const sortirano = [...ljestvica].sort((a, b) => {
    if (b.tocno !== a.tocno) return b.tocno - a.tocno;
    return a.ukupnoVrijeme - b.ukupnoVrijeme;
  });

  sortirano.forEach((unos, i) => {
    const prosjek = unos.ukupno ? unos.ukupnoVrijeme / unos.ukupno : 0;
    const tr = document.createElement("tr");
    const nazivHtml = unos.naziv === "Anoniman"
      ? '<span class="anon-tag">Anoniman</span>'
      : izbjegnijiHtml(unos.naziv);
    tr.innerHTML = `
      <td class="rank-${i + 1}">${i + 1}</td>
      <td>${nazivHtml}</td>
      <td>${unos.tocno} / ${unos.ukupno}</td>
      <td>${formatirajVrijeme(unos.ukupnoVrijeme)}</td>
      <td>${formatirajVrijeme(prosjek)}</td>
      <td>${new Date(unos.datum).toLocaleDateString("hr-HR")}</td>
    `;
    tijelo.appendChild(tr);
  });
}

$("btn-clear-leaderboard").addEventListener("click", () => {
  if (!confirm("Očistiti sve rezultate s ljestvice?")) return;
  ljestvica = [];
  spremiLjestvicu();
  renderLjestvicu();
  prikaziToast("Ljestvica očišćena");
});

/* ============ NAVIGACIJA ============ */

$("btn-role-player").addEventListener("click", () => {
  if (!pitanja.length) {
    prikaziToast("Baza pitanja je prazna — neka uređivač doda pitanja!");
    return;
  }
  pokreniOdabirKategorije();
});

$("btn-role-editor").addEventListener("click", () => {
  renderKategorijaPopis();
  renderPopunSelektore();
  renderPitanjaPopis();
  prikaziPogled("urednik");
});

$("nav-home").addEventListener("click", () => {
  clearInterval(igra.tajmer);
  igra.zavrseno = true;
  prikaziPogled("home");
});

$("nav-leaderboard").addEventListener("click", () => {
  renderLjestvicu();
  prikaziPogled("ljestvica");
});

$("btn-back-home").addEventListener("click", () => prikaziPogled("home"));

$("btn-quit-quiz").addEventListener("click", () => {
  clearInterval(igra.tajmer);
  igra.zavrseno = true;
  prikaziToast("Igra prekinuta — rezultat nije spremljen");
  prikaziPogled("home");
});

/* ============ POKRETANJE ============ */

renderKategorijaPopis();
renderPopunSelektore();
renderPitanjaPopis();
renderLjestvicu();
prikaziPogled("home");
ucitajBazuIzDatoteke();
