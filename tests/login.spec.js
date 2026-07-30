import { test, expect } from '@playwright/test';


 test.beforeEach( async ({page}) =>{
   
      await page.goto('/web/index.php/auth/login');
  
 })
test('Verify logo visible',{tag: "@smoke"}, async ({ page }) => {

    await expect(page.getByRole('img', { name: 'company-branding' })).toBeVisible();
  
});

test('Verify login with Valid credentials',{tag: "@raju"}, async ({ page }) => {
  await page.getByRole("textbox", { name: 'Username' }).fill("Admin");
  await page.getByRole('textbox', { name: 'Password' }).fill("admin123");
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  await expect(page.getByText('My Actions')).toBeVisible();
  await expect(page.getByText('Time at Work')).toBeVisible();
});

test('Verify login with valid username and Invalid password', async ({ page }) => {

  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill("xyz[0]");
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('hfrujreiufberhb');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByText('Invalid credentials')).toBeVisible();
});


test('Verify login without entering username and password', async ({ page }) => {

  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByText('Required').first()).toBeVisible();
  await expect(page.getByText('Required').nth(1)).toBeVisible();
});

