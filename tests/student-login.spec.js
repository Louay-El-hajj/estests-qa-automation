require('dotenv').config()

const { test } = require('@playwright/test')
const { LoginPage } = require('../pages/LoginPage')

test.describe('Student Login', () => {
  test('should log in successfully with a verified student account', async ({ page }) => {
    test.setTimeout(90000)

    const email = process.env.ESTUDENT_EMAIL
    const password = process.env.ESTUDENT_PASSWORD

    if (!email || !password) {
      throw new Error('Missing ESTUDENT_EMAIL or ESTUDENT_PASSWORD environment variables')
    }

    const loginPage = new LoginPage(page)

    await loginPage.open()
    await loginPage.login(email, password)
    await loginPage.expectSuccessfulLogin()
  })
})
