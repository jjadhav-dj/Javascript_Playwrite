const {test, expect} = require('@playwright/test');

test.only('First test case', async ({browser})=>
{
 
const contex = await browser.newContext();
const page = await contex.newPage();   

const userName = page.locator("input#username");
const signInBtn = page.locator("#signInBtn");
const password = page.locator("input#password");

await page.goto('https://rahulshettyacademy.com/loginpagePractise');
console.log(await page.title());

await userName.fill("rahulshettyacademy");
await password.fill("password");
await signInBtn.click();
console.log(await page.locator("[style*='block']").textContent());
    expect(page.locator("[style*='block']").textContent("Incorrect"));

await password.fill("");
await page.locator("input#password").fill("learning");
await signInBtn.click();
console.log(await page.locator(".card-body a").first().textContent());
console.log(await page.locator(".card-body a").nth(1).textContent());
console.log(await page.locator(".card-body a").last().textContent());

});

// test('second test case', async ({ page})=>
// {

// await page.goto('https://www.google.com/');
// console.log(await page.title());
// await expect(page).toHaveTitle("Google");


// });