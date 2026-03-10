const { test } = require('@playwright/test')
const LoginPage = require('../pages/loginPage')

test('User Login Test', async ({ page }) => {

await page.goto("https://automationexercise.com/login")

const login = new LoginPage(page)

await login.login("test@gmail.com","123456")

})