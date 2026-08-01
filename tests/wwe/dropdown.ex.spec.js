
import { test, expect } from '@playwright/test';


test('Verify veg cart ',{tag: "@smoke"}, async ({ page }) => {

   await page.goto('https://register.rediff.com/register/register.php?FormName=user_details')

   await page.locator('select[name^="DOB_Month"]').selectOption('11')

})