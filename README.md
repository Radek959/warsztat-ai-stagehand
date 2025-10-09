# Stagehand DemoQA Test Project

Ten projekt zawiera przykładowe testy automatyczne dla strony [DemoQA](https://demoqa.com) z wykorzystaniem Playwright oraz Stagehand (BrowserbaseHQ).

## Wymagania

- Node.js (>=18)
- Konto OpenAI (do klucza API)
- Klucz API w pliku `.env`:
  ```
  OPENAI_API_KEY="your_openai_api_key_here"
  ```

## Instalacja

```bash
npm install
```

## Uruchamianie testów

```bash
npx playwright test
```

## Struktura projektu

- `tests/example.spec.ts` – przykładowe testy DemoQA
- `.env` – klucz API (nie wrzucaj do repozytorium!)
- `.gitignore` – ignorowane pliki

## Opis testów

- **Text Box** – wypełnianie i weryfikacja formularza
- **Check Box** – zaznaczanie wielu pozycji w drzewie
- **Date Picker** – wybór daty przez UI

## Uwagi

- Testy korzystają z LLM do interakcji z UI przez Stagehand.
- Nie udostępniaj pliku `.env` publicznie


## Potrzebujesz pomocy?

Odezwij się do mnie na LinkedInie lub Insta: 
- https://www.linkedin.com/in/rwasik/
- https://www.instagram.com/radwasik/
