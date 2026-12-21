# Upute: kako dodavati kategorije i pitanja (ručno ili AI agentom)

Igra učitava bazu iz datoteke **`pitanja.json`** pri svakom pokretanju i automatski je
spaja s onim što je već u igri — po pravilu: **novi `id` → pitanje se dodaje,
postojeći `id` → pitanje se ažurira.** Zato nikad ne trebaš ručno ništa brisati u igri:
sve se mijenja u JSON datoteci.

> 🎲 **Partija se igra s 10 nasumično odabranih pitanja** iz odabrane kategorije
> (ili iz svih kategorija). Baza može imati koliko god pitanja — igrač svaki put
> dobiva drugačijih 10.

Strukturu točno opisuje **`shema.json`** (JSON Schema, draft-07), a `pitanja.json`
je živi primjer te strukture.

---

## 1. Struktura baze (kratki podsjetnik)

```json
{
  "kategorije": [
    { "id": "latinski", "naziv": "Latinski jezik", "ikona": "🏛️" }
  ],
  "pitanja": [
    {
      "id": "lat-200",
      "kategorijaId": "latinski",
      "pitanje": "Što latinska riječ „aqua” znači?",
      "opcije": ["vatra", "voda", "zrak", "zemlja"],
      "tocanIndeks": 1,
      "vrijemeSekunde": 25
    }
  ]
}
```

**Primjeri novih tipova pitanja:**

```json
{
  "id": "lat-107",
  "kategorijaId": "latinski-konjunktiv",
  "tip": "pisanje",
  "pitanje": "Napiši 1. osobu jednine prezensa konjunktiva glagola 'esse' (sam).",
  "tocanOdgovor": ["sim"],
  "vrijemeSekunde": 40
}
```

```json
{
  "id": "lat-108",
  "kategorijaId": "latinski-konjunktiv",
  "tip": "ispunjavanje",
  "pitanje": "Dopuni: „Ut desint vires, tamen est laudanda ___”.",
  "tocanOdgovor": ["voluntas"],
  "vrijemeSekunde": 45
}
```

**Pravila koja uvijek vrijede:**

| Polje | Pravilo |
|---|---|
| `id` | jedinstveno, bez razmaka; preporučena shema: `prefiks-broj` (npr. `pov-107`); **novi id = novo pitanje, isti id = ažuriranje** |
| `kategorijaId` | mora postojati u `kategorije[].id` — inače igra to pitanje preskače |
| `opcije` | 2–4 odgovora, nijedan ne smije biti prazan |
| `tocanIndeks` | 0–3 (0 = prvi odgovor/A, 1 = B, 2 = C, 3 = D) |
| `vrijemeSekunde` | 5–300, bez njega je 30 |
| `ikona` | jedan emoji (neobavezno, zadano 📚) |
| `tip` | `opcije` (odabir A–D, zadano ako se izostavi), `pisanje` (igrač upiše odgovor) ili `ispunjavanje` (dopuna rečenice s prazninom `___`) |
| `tocanOdgovor` | obavezno za `pisanje` i `ispunjavanje`: polje s barem jednim točnim odgovorom (prvi je glavni, ostali su prihvaćene varijante). Usporedba ne razlikuje velika/mala slova ni dijakritike |

Igra **ne miješa** redoslijed odgovora — prikazuje ih točno kako su u polju. Zato
ručno razmjesti odgovore (i provjeri `tocanIndeks`) da točan odgovor ne bude uvijek
pod istim slovom.

---

## 2. Ručno dodavanje (bez agenta)

1. Otvori `pitanja.json` u bilo kojem uređivaču teksta.
2. Dodaj novi objekt u polje `pitanja` (i po potrebi u `kategorije`).
3. Pazi na zareze između objekata i provjeri JSON (npr. na https://jsonlint.com ).
4. Spremi i otvori igru — nova pitanja su automatski tu. Ako ih ne vidiš odmah,
   u uređivaču klikni **„Vrati zadane podatke”**.

Brzi uvoz bez uređivanja datoteke: u igri **Uređivač → Brzi uvoz/izvoz (JSON)**
zalijepi isječak i klikni **„Uvezi podatke”**. Ista pravila spajanja vrijede.

---

## 3. Upute za AI agenta (gotovi prompt)

Ovo kopiraj AI agentu (ChatGPT, Claude, Copilot…) koji ima pristup repozitoriju.
Zamijeni samo dijelove u `[uglatim zagradama]`.

```text
Radiš na repozitoriju lavinjo-maminjo/trivia-game (kviz u čistom HTML/CSS/JS).
Baza pitanja je datoteka pitanja.json, a njezinu strukturu definira shema.json
(JSON Schema draft-07). Igra pri pokretanju automatski učitava pitanja.json
i spaja podatke po id-jevima: novi id = novo pitanje, postojeći id = ažuriranje.

ZADATAK: [npr. „Dodaj 10 novih pitanja u kategoriju 'povijest'” /
„Dodaj novu kategoriju 'Biologija – genetika' (id: bio-gen, ikona 🧬) s 10 pitanja”]

PRAVILA KOJA MORAŠ POŠTOVATI:
1. Polje `pitanje` piše se isključivo standardnim hrvatskim jezikom.
2. `id` pitanja mora biti jedinstven — prvo pročitaj pitanja.json i nastavi
   numeraciju posljednjeg id-ja te kategorije (npr. nakon `pov-106` ide `pov-107`).
   Ne smiješ mijenjati ni brisati postojeće pitanja, osim ako to izričito tražim.
3. `kategorijaId` mora točno odgovarati postojećem `id`-ju kategorije
   (ili id-ju kategorije koju u istom zahvatu dodaješ u `kategorije`).
4. Svako pitanje ima 2–4 `opcije`, točan odgovor mora biti činjenično točan,
   a `tocanIndeks` pokazuje na njegov položaj (0 = prvi). Razmjesti odgovore
   tako da točan odgovor nije uvijek na istom mjestu.
5. Za tip pitanja vrijedi: bez polja `tip` (ili s `"tip": "opcije"`) pitanje ima
   2–4 `opcije` i `tocanIndeks`; s `"tip": "pisanje"` ili `"tip": "ispunjavanje"`
   pitanje umjesto toga ima `tocanOdgovor` (polje s barem jednim točnim odgovorom),
   a za `ispunjavanje` tekst pitanja mora sadržavati prazninu `___`.
6. `vrijemeSekunde` neka bude 20–30 za laka pitanja, 30–45 za teža.
7. Prije spremanja provjeri: (a) da je datoteka valjan JSON, (b) da svaki
   kategorijaId postoji među kategorijama, (c) da su svi id-jevi jedinstveni,
   (d) da je tocanIndeks unutar raspona duljine opcija (za tip "opcije").
8. Nemoj dirati ništa drugo u repozitoriju (index.html, script.js, styles.css…).

NAČIN DOSTAVE: napravi zasebnu granu i pull request s promjenom samo u
pitanja.json, uz kratak popis dodanih pitanja u opisu PR-a.
```

### Primjeri konkretnih zadataka za agenta

- „Dodaj 10 pitanja iz hrvatske književnosti u kategoriju `hrvatski`.”
- „Dodaj novu kategoriju `Glazba – glazbeni oblici` (id: `glz-oblici`, ikona 🎼)
  i 5 pitanja u nju.”
- „U kategoriji `njemački` zamijeni pitanje `nje-02` novim pitanjem o načinima
  pozdrava.” *(ovo je jedini slučaj kada agent smije dirati postojeći id — jer
  isti id znači ažuriranje)*
- „Izvezi trenutnu bazu i dodaj 20 pitanja iz povijesti starog Rima u kategoriju
  `povijest`, s točnim odgovorima uvijek činjenično provjerivim.”

---

## 4. Nakon dodavanja — kako sve provjeriti

1. **Valjanost JSON-a:** `node -e "JSON.parse(require('fs').readFileSync('pitanja.json','utf8')); console.log('OK')"`
2. **Integritet baze:** svaki `kategorijaId` postoji, `tocanIndeks` je valjan,
   id-jevi nisu dvostruki (igra to i sama provjerava pri uvozu i preskače nevaljano).
3. **U igri:** otvori Uređivač → pitanja se vide u popisu; pokreni igru u toj kategoriji.

> **Napomena za lokalno testiranje:** igra učitava `pitanja.json` putem `fetch`,
> što radi na GitHub Pagesu i lokalnom poslužitelju
> (`python -m http.server` u mapi projekta → `http://localhost:8000`),
> ali NE radi kad se `index.html` otvori izravno dvostrukim klikom (file://).
> U tom slučaju igra koristi ugrađene zadane podatke + ono što uvezeš ručno.
