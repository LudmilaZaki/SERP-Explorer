
# 🔎 SERP Explorer

[Online Demo](https://serp-explorer.netlify.app/) |
[GitHub](https://github.com/LudmilaZaki/SERP-Explorer)

**Jazyk / Language**

- [🇨🇿 Čeština](#czech)
- [🇬🇧 English](#english)

---

<a id="czech"></a>

# 🇨🇿 Česká verze

## O projektu

SERP Explorer je webová aplikace určená k získávání,
zobrazování a exportování organických výsledků
vyhledávání Google.

Projekt vznikl jako technické zadání v rámci
výběrového řízení pro společnost Inizio.

## Online aplikace

https://serp-explorer.netlify.app/

## Hlavní funkce

- Vyhledávání pomocí klíčového slova nebo fráze.
- Získávání organických výsledků z první stránky Google.
- Zobrazení pozice, názvu, URL, domény a popisu výsledku.
- Zobrazení počtu výsledků a doby vyhledávání.
- Export výsledků do formátů JSON a CSV.
- Moderní a responzivní uživatelské rozhraní.
- České a anglické uživatelské rozhraní.
- Jazykový přepínač CZ | EN.
- Zapamatování vybraného jazyka.
- Překlad dynamických a chybových hlášení.
- Validace vstupních údajů.
- Zpracování chybových stavů.
- Ochrana proti CSV formula injection.
- Automatizované jednotkové testy.
- Podpora Docker Compose.

## Použité technologie

| Technologie | Využití |
| --- | --- |
| HTML5 | Struktura webové stránky |
| CSS3 | Vzhled a responzivní design |
| JavaScript | Logika aplikace a jazykové překlady |
| LocalStorage | Uložení jazykové preference |
| Node.js | Backendové prostředí |
| SerpApi | Získávání výsledků Google |
| Netlify Functions | Serverless backend |
| Vitest | Jednotkové testování |
| Docker | Kontejnerizace aplikace |
| Git a GitHub | Správa verzí zdrojového kódu |
| Netlify | Online nasazení aplikace |

## Jak aplikace funguje

1. Uživatel zadá klíčové slovo nebo frázi.
2. Frontend odešle POST požadavek na `/api/search`.
3. Backend ověří správnost vstupních údajů.
4. SerpApi poskytne výsledky vyhledávání Google.
5. Aplikace vybere pouze organické výsledky.
6. Výsledky jsou převedeny do jednotné datové struktury.
7. Frontend zobrazí výsledky a statistiky vyhledávání.
8. Uživatel může výsledky stáhnout jako JSON nebo CSV.

## Jazykové rozhraní

Aplikace podporuje dva jazyky:

- CZ – čeština
- EN – angličtina

Jazyk lze změnit pomocí přepínače v pravém horním
rohu aplikace.

Výchozím jazykem je angličtina.

Jazykové překlady jsou uloženy v samostatném
souboru `public/translations.js`.

Změna jazyka:

- Nevyžaduje obnovení stránky.
- Nevyvolává nový API požadavek.
- Zachovává již načtené výsledky.
- Překládá statické i dynamické texty.
- Překládá uživatelská chybová hlášení.
- Přizpůsobuje formát zobrazení doby vyhledávání.

Vybraný jazyk se ukládá pomocí `localStorage`,
pokud je tato funkce prohlížeče dostupná.

Samotné výsledky Google nejsou překládány.
Datová struktura exportů zůstává stejná
bez ohledu na jazyk uživatelského rozhraní.

## Nastavení vyhledávání

| Parametr | Hodnota |
| --- | --- |
| Vyhledávač | Google |
| Doména | google.cz |
| Jazyk vyhledávání | Čeština |
| Země | Česká republika |
| Lokalita | Praha |
| Zařízení | Desktop |
| Stránka | První stránka výsledků |
| Typ výsledků | Organické |

Jazyk uživatelského rozhraní nemění nastavení
vyhledávání Google.

## Lokální instalace

### Požadavky

- Node.js 22
- npm
- SerpApi API klíč

### Stažení projektu

```bash
git clone https://github.com/LudmilaZaki/SERP-Explorer.git
cd SERP-Explorer
```

### Instalace závislostí

```bash
npm ci
```

### Nastavení API klíče

V kořenové složce projektu vytvořte soubor `.env`
podle vzoru `.env.example`.

Vložte vlastní API klíč:

```env
SERPAPI_KEY=your_api_key_here
```

API klíč lze získat na https://serpapi.com/.

Soubor `.env` obsahuje citlivé údaje a nesmí být
nahrán do veřejného GitHub repozitáře.

### Spuštění aplikace

```bash
npm run dev
```

Aplikace bude dostupná na:

http://localhost:8888

## Spuštění pomocí Dockeru

Docker umožňuje spustit aplikaci bez nutnosti
lokální instalace Node.js.

Před spuštěním je nutné mít funkční Docker
a vytvořený soubor `.env` s API klíčem.

### Sestavení a spuštění

```bash
docker compose up --build
```

Aplikace bude dostupná na:

http://localhost:8888

### Ukončení aplikace

```bash
docker compose down
```

## Jednotkové testy

Projekt využívá testovací framework Vitest.

### Spuštění všech testů

```bash
npm test
```

### Průběžné testování

```bash
npm run test:watch
```

### Výsledky jednotkových testů

| Oblast | Počet testů | Výsledek |
| --- | --- | --- |
| SerpApi a normalizace | 8 | Úspěšné |
| Export JSON a CSV | 9 | Úspěšné |
| Jazykové překlady | 8 | Úspěšné |
| Celkem | 25 | 25/25 |

Testy ověřují:

- Zpracování organických výsledků.
- Ignorování placených reklam.
- Správnou strukturu dat.
- Zachování pořadí výsledků.
- Zpracování prázdných a chybějících údajů.
- Zpracování neplatných URL.
- Odstranění nadbytečných mezer.
- Správnost JSON exportu.
- Správnost CSV exportu.
- Zpracování čárek, uvozovek a víceřádkového textu.
- Zachování české diakritiky.
- Ochranu proti CSV formula injection.
- Podporu českého a anglického jazyka.
- Správnost vybraných jazykových překladů.
- Shodnou strukturu překladových slovníků.
- Zpracování chybějících překladů.
- Použití angličtiny jako náhradního jazyka.

Testy využívají předem připravená data.
Nevyžadují API klíč ani externí API požadavky.

Jednotkové testy nenahrazují praktické testování
uživatelského rozhraní v prohlížeči.

## Export dat

Aplikace podporuje dva strojově čitelné formáty:

- JSON – JavaScript Object Notation
- CSV – Comma-Separated Values

### Ukázka JSON

```json
[
  {
    "position": 1,
    "title": "Ukázková webová stránka",
    "url": "https://example.com",
    "domain": "example.com",
    "description": "Ukázkový výsledek vyhledávání"
  }
]
```

### Ukázka CSV

```csv
position,title,url,domain,description
"1","Ukázková webová stránka","https://example.com","example.com","Ukázkový výsledek vyhledávání"
```

### Datová struktura

| Vlastnost | Popis |
| --- | --- |
| position | Pozice organického výsledku |
| title | Název výsledku |
| url | Cílová URL adresa |
| domain | Doména webové stránky |
| description | Popis výsledku vyhledávání |

## Bezpečnost

- API klíč je uložen v proměnných prostředí.
- API klíč není dostupný ve frontendu.
- Soubor `.env` je vyloučen z Gitu a Docker image.
- Backend ověřuje vstupní údaje.
- Výsledky jsou vykreslovány pomocí textContent.
- Odkazy jsou omezeny na protokoly HTTP a HTTPS.
- CSV export obsahuje ochranu proti formula injection.
- LocalStorage slouží pouze k uložení jazykové preference.

## Omezení aplikace

- Aplikace závisí na dostupnosti služby SerpApi.
- Počet vyhledávání je omezen limitem SerpApi.
- Aplikace získává pouze první stránku výsledků.
- Zpracovávány jsou pouze organické výsledky.
- Výsledky se mohou měnit podle času, lokality
  a změn algoritmů Google.
- Aplikace využívá externí vyhledávací API namísto
  přímého scrapování pomocí prohlížeče.
- Přepnutí jazyka rozhraní nemění jazyk vyhledávání.
- Obsah výsledků Google není automaticky překládán.

## Online nasazení

Aplikace je hostována na platformě Netlify.

Frontend je poskytován ze složky `public`.
Backendové požadavky zpracovávají Netlify Functions.

Pro funkční nasazení je nutné nastavit proměnnou
prostředí `SERPAPI_KEY` v konfiguraci Netlify.

## Autorka

**Ludmila Zaki**

Technické zadání pro společnost Inizio.

---

<a id="english"></a>

# 🇬🇧 English Version

## About the Project

SERP Explorer is a web application designed to retrieve,
display, and export organic Google search results.

The project was developed as a technical recruitment
assignment for Inizio.

## Live Demo

https://serp-explorer.netlify.app/

## Features

- Search using a keyword or phrase.
- Retrieve organic results from the first Google results page.
- Display result positions, titles, URLs, domains, and descriptions.
- Display the number of results and search duration.
- Export results in JSON and CSV formats.
- Modern and responsive user interface.
- Czech and English user interface.
- CZ | EN language switcher.
- Persistent language preference.
- Translated dynamic and error messages.
- Input validation.
- Error handling.
- CSV formula injection protection.
- Automated unit tests.
- Docker Compose support.

## Technologies

| Technology | Purpose |
| --- | --- |
| HTML5 | Web page structure |
| CSS3 | Styling and responsive design |
| JavaScript | Application logic and translations |
| LocalStorage | Language preference storage |
| Node.js | Backend environment |
| SerpApi | Google search result retrieval |
| Netlify Functions | Serverless backend |
| Vitest | Unit testing |
| Docker | Application containerization |
| Git and GitHub | Source code version control |
| Netlify | Online deployment |

## How It Works

1. The user enters a keyword or phrase.
2. The frontend sends a POST request to `/api/search`.
3. The backend validates the input.
4. SerpApi provides Google search results.
5. Only organic results are extracted.
6. Results are converted into a consistent data structure.
7. The frontend displays results and search statistics.
8. The user can download results as JSON or CSV.

## Language Support

The application supports two languages:

- CZ – Czech
- EN – English

Users can change the language using the switcher
in the upper-right corner of the application.

English is the default language.

Translations are maintained in a separate
`public/translations.js` file.

Changing the language:

- Does not require a page reload.
- Does not trigger a new API request.
- Preserves previously retrieved results.
- Translates static and dynamic text.
- Translates user-facing error messages.
- Adjusts search duration formatting.

The selected language is stored using `localStorage`
when browser storage is available.

Google search result content is not translated.
The export data structure remains identical
regardless of the selected interface language.

## Search Configuration

| Parameter | Value |
| --- | --- |
| Search engine | Google |
| Domain | google.cz |
| Search language | Czech |
| Country | Czech Republic |
| Location | Prague |
| Device | Desktop |
| Page | First search results page |
| Result type | Organic |

The interface language does not affect
the Google search configuration.

## Local Installation

### Requirements

- Node.js 22
- npm
- SerpApi API key

### Clone the Repository

```bash
git clone https://github.com/LudmilaZaki/SERP-Explorer.git
cd SERP-Explorer
```

### Install Dependencies

```bash
npm ci
```

### Configure the API Key

Create a `.env` file in the project root using
`.env.example` as a template.

Add your own API key:

```env
SERPAPI_KEY=your_api_key_here
```

An API key can be obtained at https://serpapi.com/.

The `.env` file contains sensitive information
and must never be committed to a public repository.

### Run the Application

```bash
npm run dev
```

The application will be available at:

http://localhost:8888

## Docker

Docker allows the application to run without
installing Node.js locally.

Make sure Docker is running and the `.env` file
contains a valid API key.

### Build and Start

```bash
docker compose up --build
```

The application will be available at:

http://localhost:8888

### Stop the Application

```bash
docker compose down
```

## Unit Tests

The project uses the Vitest testing framework.

### Run All Tests

```bash
npm test
```

### Watch Mode

```bash
npm run test:watch
```

### Unit Test Results

| Area | Number of tests | Result |
| --- | --- | --- |
| SerpApi and normalization | 8 | Passed |
| JSON and CSV export | 9 | Passed |
| Language translations | 8 | Passed |
| Total | 25 | 25/25 |

The tests cover:

- Organic result processing.
- Exclusion of paid advertisements.
- Data structure correctness.
- Result ordering.
- Empty and missing data.
- Invalid URLs.
- Whitespace normalization.
- JSON export correctness.
- CSV export correctness.
- Commas, quotes, and multiline text.
- Czech character preservation.
- CSV formula injection protection.
- Czech and English language support.
- Correctness of selected translations.
- Translation dictionary consistency.
- Missing translation handling.
- English language fallback.

Tests use predefined data and do not require
an API key or external API requests.

Unit tests do not replace practical browser testing
of the user interface.

## Data Export

The application supports two machine-readable formats:

- JSON – JavaScript Object Notation
- CSV – Comma-Separated Values

### JSON Example

```json
[
  {
    "position": 1,
    "title": "Example website",
    "url": "https://example.com",
    "domain": "example.com",
    "description": "Example search result"
  }
]
```

### CSV Example

```csv
position,title,url,domain,description
"1","Example website","https://example.com","example.com","Example search result"
```

### Data Structure

| Field | Description |
| --- | --- |
| position | Organic search result position |
| title | Search result title |
| url | Destination URL |
| domain | Website domain |
| description | Search result description |

## Security

- The API key is stored in environment variables.
- The API key is not exposed to the frontend.
- The `.env` file is excluded from Git and Docker images.
- User input is validated by the backend.
- Search result text is rendered using textContent.
- Links are restricted to HTTP and HTTPS protocols.
- CSV exports include formula injection protection.
- LocalStorage is used only for language preferences.

## Limitations

- The application depends on SerpApi availability.
- Searches are subject to SerpApi usage limits.
- Only the first Google results page is retrieved.
- Only organic search results are processed.
- Results may vary depending on time, location,
  and Google ranking changes.
- The application uses an external search API
  rather than direct browser-based scraping.
- Changing the interface language does not change
  the search language.
- Google search result content is not automatically
  translated.

## Deployment

The application is hosted on Netlify.

The frontend is served from the `public` directory.
Backend requests are handled by Netlify Functions.

The `SERPAPI_KEY` environment variable must be
configured in Netlify for successful deployment.

## Author

**Ludmila Zaki**

Technical recruitment assignment for Inizio.

---

# 📁 Struktura projektu / Project Structure

Main application files / Hlavní soubory aplikace:

```text
serp-explorer/
├── netlify/
│   └── functions/
│       └── search.js
├── public/
│   ├── index.html
│   ├── style.css
│   ├── app.js
│   ├── export.js
│   └── translations.js
├── src/
│   ├── serpapi.js
│   └── normalize.js
├── tests/
│   ├── serpapi.test.js
│   ├── export.test.js
│   └── translations.test.js
├── .dockerignore
├── .env.example
├── .gitignore
├── Dockerfile
├── docker-compose.yml
├── netlify.toml
├── package.json
├── package-lock.json
└── README.md
```

## 🔗 Odkazy / Links

- [Live Demo](https://serp-explorer.netlify.app/)
- [GitHub Repository](https://github.com/LudmilaZaki/SERP-Explorer)
- [SerpApi](https://serpapi.com/)
- [Netlify](https://www.netlify.com/)
- [Vitest](https://vitest.dev/)
- [Docker](https://www.docker.com/)

---

**SERP Explorer | Ludmila Zaki | 2026**
