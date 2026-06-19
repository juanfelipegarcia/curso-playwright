import { test, expect } from '@playwright/test';
import {generateRandomEmails} from '../utils/email-utils'

test('test', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/');

  const randomEmail = generateRandomEmails();
  await page.getByRole('link', { name: 'Register' }).click();
  await page.getByRole('radio', { name: 'Male', exact: true }).check();
  await page.getByRole('textbox', { name: 'First name:' }).click();
  await page.getByRole('textbox', { name: 'First name:' }).fill('juan felipe');
  await page.getByRole('textbox', { name: 'First name:' }).press('Tab');
  await page.getByRole('textbox', { name: 'Last name:' }).fill('Garcia Duque');
  await page.getByRole('textbox', { name: 'Email:' }).click();
  await page.getByRole('textbox', { name: 'Email:' }).fill(randomEmail);
  await page.getByRole('textbox', { name: 'Password:', exact: true }).click();
  await page.getByRole('textbox', { name: 'Password:', exact: true }).fill('Pp12345678');
  await page.getByRole('textbox', { name: 'Confirm password:' }).click();
  await page.getByRole('textbox', { name: 'Confirm password:' }).fill('Pp12345678');
 
  await page.getByRole('button', { name: 'Register' }).click();
  await page.getByText('Your registration completed').click();

  let validationMensage = await page.locator('(//div[@class=\'result\'])[1]').textContent();
  
  await page.getByRole('button', { name: 'Continue' }).click();

  console.log('El mensaje de validacion es: ', validationMensage);
});