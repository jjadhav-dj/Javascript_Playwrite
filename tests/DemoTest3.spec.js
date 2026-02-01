const {test, expect} = require('@playwright/test');

test.only('First test case', async ({browser})=>
{
 
const contex = await browser.newContext();
const page = await contex.newPage();   

const userName = page.locator("#userEmail");
const signInBtn = page.locator("#login");
const password = page.locator("#userPassword");
const registerLink = page.locator("//a[normalize-space()='Register here']");
const firstName = page.locator("#firstName");
const lastName = page.locator("#lastName");
const email = page.locator("#userEmail");
const phone = page.locator("#userMobile");
const occupation = page.locator("[formcontrolname='occupation']");
const gender = page.locator("[value='Female']");
const loginPassword = page.locator("#userPassword");
const confirmPass = page.locator("#confirmPassword");
const CartTitle = page.locator(".card-body b");
const ageCheck = page.locator("[type='checkbox']");
const LoginButn = page.locator(':text("Login")');

await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
console.log(await page.title());

// await registerLink.click();
// await firstName.fill("userjs2");
// await lastName.fill("jadhav2");
// await email.fill("userjs2@gmail.com");
// await phone.fill("1234567000");
// await occupation.selectOption("Engineer");
// await gender.check();
// await loginPassword.fill("Admin@123");
// await confirmPass.fill("Admin@123");
// await ageCheck.check();
// await LoginButn.click();



await userName.fill("userjs1@gmail.com");
await password.fill("Pass@888");
await signInBtn.click();

console.log(await CartTitle.first().textContent());
console.log(await CartTitle.nth(1).textContent());
console.log(await CartTitle.last().textContent());
const allPageTitles =await CartTitle.allTextContents();
console.log(allPageTitles);

});