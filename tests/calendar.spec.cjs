const { test, expect } = require('@playwright/test');

const url = process.env.CALENDAR_URL || 'http://127.0.0.1:8087/apps/';

async function chooseYear(page, year) {
  await page.getByRole('spinbutton', { name: 'Jahr' }).fill(String(year));
  await page.getByRole('spinbutton', { name: 'Jahr' }).press('Tab');
}

test.beforeEach(async ({ page }) => {
  await page.goto(url);
  await expect(page.locator('#layout')).toBeVisible();
});

test('today is selected and focused, and Heute returns to it', async ({ page }) => {
  await expect(page.locator('.day.today.selected')).toBeFocused();
  await page.getByRole('button', { name: 'Nächster Monat', exact: true }).click();
  await expect(page.locator('.day.today')).toHaveCount(0);
  await page.getByRole('button', { name: 'Heute', exact: true }).click();
  await expect(page.locator('.day.today.selected')).toBeFocused();
});

test('events repeat in 2222 and the year boundary works', async ({ page }) => {
  await page.getByLabel('Monat', { exact: true }).selectOption('0');
  await chooseYear(page, 2222);
  await page.locator('.day[data-day="1"]').click();
  await expect(page.locator('#events')).toContainText('Neujahr');
  await expect(page.locator('#detail-date')).toHaveText('1. Januar 2222');
  await page.getByLabel('Monat', { exact: true }).selectOption('11');
  await page.getByRole('button', { name: 'Nächster Monat', exact: true }).click();
  await expect(page.locator('#month-heading')).toHaveText('Januar 2223');
  await page.getByRole('button', { name: 'Vorheriger Monat', exact: true }).click();
  await expect(page.locator('#month-heading')).toHaveText('Dezember 2222');
});

test('researched additions show details without source links or duplicates in 2222', async ({ page }) => {
  await chooseYear(page, 2222);
  await page.getByLabel('Monat', { exact: true }).selectOption('11');
  await page.locator('.day[data-day="10"]').click();
  await expect(page.locator('#events')).toContainText('Tag der Menschenrechte');
  await expect(page.locator('#detail-date')).toHaveText('10. Dezember 2222');
  await expect(page.locator('#events a')).toHaveCount(0);
  await expect(page.locator('#events')).not.toContainText('Quelle');
  await page.locator('.day[data-day="27"]').click();
  await expect(page.locator('#events')).toContainText('Internationaler Tag der Epidemievorsorge');
  await page.getByLabel('Monat', { exact: true }).selectOption('10');
  await page.locator('.day[data-day="25"]').click();
  await expect(page.locator('#events .event').filter({ hasText: 'Tag der weißen Schleife' })).toHaveCount(1);
  await expect(page.locator('#events')).toContainText('Internationaler Tag zur Beseitigung von Gewalt gegen Frauen');
});

test('Christmas and New Year traditions have prominent titles and short explanations', async ({ page }) => {
  await chooseYear(page, 2222);
  await page.getByLabel('Monat', { exact: true }).selectOption('11');
  for (const [day, title, explanation] of [[24, 'Heiligabend', 'kein gesetzlicher Feiertag'], [25, 'Weihnachten – 1. Weihnachtsfeiertag', 'Geburt Jesu'], [26, '2. Weihnachtsfeiertag – Stephanstag', 'Stephanus'], [31, 'Silvester', 'letzten Tag']]) {
    await expect(page.locator(`.day[data-day="${day}"] .day-title`).first()).toHaveText(title);
    await page.locator(`.day[data-day="${day}"]`).click();
    const event = page.locator('#events .event').filter({ has: page.getByRole('heading', { name: title, exact: true }) });
    await expect(event).toHaveCount(1);
    await expect(event).toContainText(explanation);
    await expect(event.locator('a')).toHaveCount(0);
    await expect(event.locator(':scope > p')).not.toContainText(['Quelle']);
  }
});

test('Easter is recomputed on a year change, including related holidays', async ({ page }) => {
  await chooseYear(page, 2026);
  await page.getByLabel('Monat', { exact: true }).selectOption('3');
  await page.locator('.day[data-day="5"]').click();
  await expect(page.locator('#events')).toContainText('Ostersonntag');
  await expect(page.locator('#events')).toContainText('Auferstehung Jesu');
  await chooseYear(page, 2025);
  await expect(page.locator('#events')).not.toContainText('Ostersonntag');
  await page.locator('.day[data-day="20"]').click();
  await expect(page.locator('#events')).toContainText('Ostersonntag');
  await chooseYear(page, 2026);
  await page.locator('.day[data-day="3"]').click();
  await expect(page.locator('#events')).toContainText('Karfreitag');
  await page.getByLabel('Monat', { exact: true }).selectOption('4');
  await page.locator('.day[data-day="25"]').click();
  await expect(page.locator('#events')).toContainText('Pfingstmontag');
});

test('Chinese New Year moves between years and the lantern festival appears', async ({ page }) => {
  await chooseYear(page, 2026);
  await page.getByLabel('Monat', { exact: true }).selectOption('1');
  await page.locator('.day[data-day="17"]').click();
  await expect(page.locator('#events')).toContainText('Chinesisches Neujahr');
  await expect(page.locator('#events')).toContainText('Mond-Sonnen-Kalender');
  await expect(page.locator('#events a')).toHaveCount(0);
  await expect(page.locator('#events')).not.toContainText('Quelle');
  await chooseYear(page, 2025);
  await expect(page.locator('#events')).not.toContainText('Chinesisches Neujahr');
  await page.getByLabel('Monat', { exact: true }).selectOption('0');
  await page.locator('.day[data-day="29"]').click();
  await expect(page.locator('#events')).toContainText('Chinesisches Neujahr');
  await chooseYear(page, 2222);
  await page.getByLabel('Monat', { exact: true }).selectOption('1');
  await page.locator('.day[data-day="12"]').click();
  await expect(page.locator('#events')).toContainText('Chinesisches Neujahr');
  await chooseYear(page, 2026);
  await page.getByLabel('Monat', { exact: true }).selectOption('2');
  await page.locator('.day[data-day="3"]').click();
  await expect(page.locator('#events')).toContainText('Chinesisches Laternenfest');
});

test('Gregorian leap years and selection clamping', async ({ page }) => {
  await page.getByLabel('Monat', { exact: true }).selectOption('1');
  for (const [year, count] of [[2222, 28], [2224, 29], [2100, 28], [2000, 29]]) {
    await chooseYear(page, year);
    await expect(page.locator('.day')).toHaveCount(count);
    await expect(page.locator('#total')).toHaveText(`${count === 29 ? 928 : 926} Anlässe im Jahr ${year}`);
  }
  await page.locator('.day[data-day="29"]').click();
  await expect(page.locator('#events .event')).not.toHaveCount(0);
  await chooseYear(page, 2100);
  await expect(page.locator('.day.selected')).toHaveAttribute('data-day', '28');
});

test('keyboard navigation and year boundaries', async ({ page }) => {
  await page.getByLabel('Monat', { exact: true }).selectOption('0');
  await chooseYear(page, 1);
  await expect(page.locator('#previous')).toBeDisabled();
  await page.locator('.day[data-day="31"]').click();
  await page.locator('.day.selected').press('ArrowRight');
  await expect(page.locator('#month-heading')).toHaveText('Februar 1');
  await expect(page.locator('.day.selected')).toHaveAttribute('data-day', '1');
  await expect(page.locator('.day.selected')).toBeFocused();
  await chooseYear(page, 9999);
  await page.getByLabel('Monat', { exact: true }).selectOption('11');
  await expect(page.locator('#next')).toBeDisabled();
});

test('mobile has no horizontal overflow and day details remain usable', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.locator('.day[data-day="1"]').click();
  await expect(page.locator('#events .event').first()).toBeVisible();
});

test('load errors are visible', async ({ page }) => {
  await page.route('**/aktionstage.json', route => route.fulfill({ status: 503, body: '' }));
  await page.reload();
  await expect(page.getByRole('alert')).toContainText('konnten nicht geladen werden');
  await expect(page.locator('#layout')).toBeHidden();
});

test('fixed and moving events expose moderation separately from factual descriptions', async ({ page }) => {
  await chooseYear(page, 2026);
  for (const [month, day, title] of [['0', '1', 'Neujahr'], ['3', '5', 'Ostersonntag']]) {
    await page.getByLabel('Monat', { exact: true }).selectOption(month);
    await page.locator(`.day[data-day="${day}"]`).click();
    const event = page.locator('#events .event').filter({ has: page.getByRole('heading', { name: title, exact: true }) });
    const moderation = event.locator('.moderation');
    await expect(moderation).not.toHaveAttribute('open');
    await moderation.locator('summary').click();
    await expect(moderation.locator('.spoken')).toBeVisible();
    await expect(moderation.locator('.spoken')).toContainText(title);
    await expect(moderation).toContainText('Hörerfrage');
    await expect(moderation).toContainText('Redaktion · nicht vorlesen');
    await expect(moderation).toContainText('Doomsday-Bezug · Fiktion');
    await expect(event.locator('a')).toHaveCount(0);
  }
});

test('open moderation fits desktop and mobile without overflow', async ({ page }, testInfo) => {
  await chooseYear(page, 2026);
  await page.getByLabel('Monat', { exact: true }).selectOption('0');
  await page.locator('.day[data-day="1"]').click();
  await page.locator('.moderation summary').first().click();
  for (const [name, width, height] of [['desktop', 1440, 1000], ['mobile', 375, 812]]) {
    await page.setViewportSize({ width, height });
    await expect(page.locator('.spoken').first()).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.screenshot({ path: testInfo.outputPath(`${name}.png`), fullPage: true });
  }
});