const { expect } = require('@playwright/test')

class LoginPage {
  constructor(page) {
    this.page = page
  }

  async open() {
    await this.page.goto('https://egypt.estests.com', {
      waitUntil: 'domcontentloaded',
      timeout: 60000,
    })

    await this.page.waitForLoadState('networkidle', { timeout: 60000 }).catch(() => {})

    const loginButton = this.page.getByRole('button', { name: 'Login' })
    await expect(loginButton).toBeVisible({ timeout: 30000 })
    await loginButton.click()
  }

  async login(email, password) {
    await this.page.locator('input[name="email"]').fill(email)
    await this.page.locator('input[name="password"]').fill(password)
    await this.page.getByRole('button', { name: 'LOGIN' }).click()
  }

  async expectSuccessfulLogin() {
    await expect(this.page).toHaveURL(/egypt\.estests\.com\/dashboard/, {
      timeout: 30000,
    })

    await expect(this.page.getByRole('link', { name: 'My Tests' })).toBeVisible({
      timeout: 30000,
    })

    await expect(this.page.getByRole('link', { name: 'Logout' })).toBeVisible({
      timeout: 30000,
    })
  }
}

module.exports = { LoginPage }
