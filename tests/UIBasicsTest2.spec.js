const {test, expect} = require('@playwright/test');

test.only('First test case', async ({browser})=>
{
const contex = await browser.newContext();
const page = await contex.newPage();
// await page.goto('https://www.google.com/');
await page.goto('https://rahulshettyacademy.com/loginpagePractise');
console.log(await page.title());
await page.locator("input#username").fill("rahulshettyacademy");
await page.locator("input#password").fill("pass@123");
// await page.locator("text=' User'").click();
// await page.locator("#terms").click();
await page.locator("#signInBtn").click();
console.log(await page.locator("[style*='block']").textContent());
await expect(page.locator("[style*='block']").textContent("Incorrect"));


});

test('second test case', async ({ page})=>
{

await page.goto('https://www.google.com/');
console.log(await page.title());
await expect(page).toHaveTitle("Google");



});