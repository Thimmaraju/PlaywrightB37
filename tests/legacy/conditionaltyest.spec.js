import { test, expect } from '@playwright/test';

test('conditional test',{tag: ["@smoke", "@raju"]}, async ({ page }) => {

    //test.fail()
    //test.slow() // tripple the test timeout 
    await page.goto('/web/index.php/auth/login')
    await page.getByRole("textbox", { name: 'Username' }).fill("Admin");
    await page.getByRole('textbox', { name: 'Password' }).fill("admin123");
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
    await expect(page.getByText('My Actions Raju')).toBeVisible();
    await expect(page.getByText('Time at Work')).toBeVisible();

    const menuitems = await page.locator('//span[@class="oxd-text oxd-text--span oxd-main-menu-item--name"]').allTextContents()

    console.log(menuitems)

    await expect(menuitems.includes("PIM")).toBe(true)
})


// isvisible  - true /false 
// toBeVisible

// cosnt statusofelement = await page.locator(xpath).isvisible()

// expect(page.locator(xapth)).toBeVisible()