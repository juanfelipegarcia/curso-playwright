import { test, expect } from '@playwright/test';


test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});



test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});


test('test inicial', async ({ page }) => {
  await page.goto('https://www.mercadolibre.com.co/');
  await page.locator('input[id=cb1-edit]').fill('Iphone');
  await page.keyboard.press('Enter');
  await page.pause();
  await expect(page.locator('//ol[contains(@class,\'ui-search-layout\' )]')).toBeVisible();
  //await page.pause();
  const titles = await page.locator('//ol[contains(@class,\'ui-search-layout\' )]//li//h3').allInnerTexts();

  console.log('El total de titulos son: ', titles.length);

  for(let title of titles){
    console.log('El titulo es: ', title)
  }

});


test('test secound ', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/');

  
});
