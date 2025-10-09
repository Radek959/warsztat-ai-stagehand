import { test, expect } from "@playwright/test";
import "dotenv/config";
import { Stagehand } from "@browserbasehq/stagehand";

let sh: Stagehand;

test.beforeEach(async () => {
  sh = new Stagehand({
    env: "LOCAL",
    modelName: process.env.STAGEHAND_MODEL || "openai/gpt-4o-mini",
    modelClientOptions: {
      apiKey: process.env.OPENAI_API_KEY!,
    },
  });
  await sh.init();
});

test.afterEach(async () => {
  await sh.close();
});

/**
 * 1) Elements → Text Box
 * Wypełnij formularz przez LLM i sprawdź wynik wypisany poniżej.
 */
test("DemoQA: Text Box – wypełnienie i weryfikacja", async () => {
  const page = sh.page;
  await page.goto("https://demoqa.com/text-box");

  await page.act('Wpisz "Jan Kowalski" w polu "Full Name".');
  await page.act('Wpisz "jan.kowalski@example.com" w polu "Email".');
  await page.act('Wpisz "Kraków, ul. Testowa 1" w polu "Current Address".');
  await page.act(
    'Wpisz "Warszawa, ul. Docelowa 2" w polu "Permanent Address".'
  );
  await page.act("Wyślij formularz");

  const out = page.locator("#output");
  await expect(out).toContainText("Jan Kowalski");
  await expect(out).toContainText("jan.kowalski@example.com");
  await expect(out).toContainText("Kraków, ul. Testowa 1");
  await expect(out).toContainText("Warszawa, ul. Docelowa 2");
});

/**
 * 2) Elements → Check Box
 * Rozwiń drzewo i zaznacz kilka pozycji. Zweryfikuj wynik w sekcji "You have selected".
 */
test("DemoQA: Check Box – zaznaczanie wielu pozycji", async () => {
  const page = sh.page;
  await page.goto("https://demoqa.com/checkbox");

  // Najpierw rozwiń wszystko, potem zaznacz desktop/documents/downloads
  await page.act("Rozwiń całe drzewo checklisty.");
  await page.act('Zaznacz "Desktop".');
  await page.act('Zaznacz "Documents".');
  await page.act('Zaznacz "Downloads".');

  // DemoQA wypisuje wybrane elementy w #result, jako .text-success
  const result = page.locator("#result .text-success");

  await expect(result).toContainText(
    "desktop notes commands downloads wordfile excelfile"
  );
});

/**
 * 3) Widgets → Date Picker
 * Ustaw wybraną datę korzystając z interfejsu (LLM klika w UI kalendarza).
 */
test("DemoQA: Date Picker – wybór daty przez UI", async () => {
  const page = sh.page;
  await page.goto("https://demoqa.com/date-picker");

  await page.act('Otwórz kontrolkę "Select Date".');
  await page.act("Wybierz datę October 30 2025 w kalendarzu.");
  // Pole ma id #datePickerMonthYearInput – sprawdźmy wartość (format mm/dd/yyyy w demie)
  const val = await page.locator("#datePickerMonthYearInput").inputValue();
  // Akceptujemy 12/24/2024 (lub lokalne formaty – ułatwiamy asercję):
  expect(val).toMatch(/10\/30\/2025|30\/10\/2025/);
});
