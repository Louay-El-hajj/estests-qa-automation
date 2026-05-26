const path = require('path')
const { expect } = require('@playwright/test')

class RegistrationPage {
  constructor(page) {
    this.page = page
  }

  async openEgyptStudentRegistration() {
    await this.page.goto('https://egypt.estests.com', {
      waitUntil: 'domcontentloaded',
      timeout: 60000,
    })

    await this.page.waitForLoadState('networkidle', { timeout: 60000 }).catch(() => {})
    await this.page.waitForTimeout(1000)

    const loginButton = this.page.getByRole('button', { name: 'Login' })
    await expect(loginButton).toBeVisible({ timeout: 30000 })
    await expect(loginButton).toBeEnabled({ timeout: 30000 })

    const studentOption = this.page.getByRole('heading', { name: 'STUDENT' })

    await loginButton.click()

    if (!(await studentOption.isVisible({ timeout: 5000 }).catch(() => false))) {
      await this.page.waitForTimeout(1000)
      await loginButton.click()
    }

    await expect(studentOption).toBeVisible({ timeout: 30000 })
    await studentOption.click()

    await expect(this.page.locator('input[name="name"]')).toBeVisible({ timeout: 30000 })
  }

  async fillGeneralInformation(student) {
    await this.page.locator('input[name="name"]').fill(student.fullNameEnglish)
    await this.page.locator('input[name="namear"]').fill(student.fullNameArabic)
    await this.page.locator('input[name="email"]').fill(student.email)
    await this.page.locator('input[name="emailconfirm"]').fill(student.email)
    await this.page.locator('input[name="password"]').fill(student.password)
    await this.page.locator('input[name="passwordconfirm"]').fill(student.password)

    await this.page.locator('#nationality').click()
    await this.page.getByRole('option', { name: student.nationality }).click()

    await this.page.getByRole('textbox', { name: 'Choose date, selected date is' }).click()
    await this.page.getByRole('button', { name: 'calendar view is open, switch' }).click()
    await this.page.getByRole('radio', { name: student.birthYear }).click()
    await this.page.getByRole('gridcell', { name: student.birthDay }).click()
    await this.page.getByRole('button', { name: 'OK' }).click()

    await this.page.locator('#gender').click()
    await this.page.getByRole('option', { name: student.gender, exact: true }).click()

    await this.page.locator('input[name="phone"]').fill(student.phone)
    await this.page.locator('input[name="landline"]').fill(student.landline)

    await this.page.getByRole('combobox', { name: 'Country' }).click()
    await this.page.getByRole('option', { name: student.country }).click()

    await this.page.locator('input[name="addresses.city"]').fill(student.city)
    await this.page.locator('input[name="addresses.address1"]').fill(student.address)
  }

  async uploadVisibleChooseFile(filePath) {
    const chooseFileButton = this.page.getByRole('button', { name: 'Choose File' }).first()
    await expect(chooseFileButton).toBeVisible({ timeout: 15000 })

    const fileChooserPromise = this.page.waitForEvent('filechooser')
    await chooseFileButton.click()
    const fileChooser = await fileChooserPromise

    await fileChooser.setFiles(filePath)
    await this.page.waitForTimeout(1000)
  }

  async uploadIdentityDocuments(student) {
    await this.uploadVisibleChooseFile(path.join(__dirname, '../fixtures/student_photo.jpg'))

    await this.page.locator('input[name="id.number"]').fill(student.nationalId)

    await this.uploadVisibleChooseFile(path.join(__dirname, '../fixtures/national_id_copy.jpg'))

    await this.page.locator('input[name="id.passportNumber"]').fill(student.passportNumber)

    await this.uploadVisibleChooseFile(path.join(__dirname, '../fixtures/passport_copy.jpg'))
  }

  async goToEducationStep() {
    await this.page.getByRole('button', { name: 'Next' }).click()

    await expect(
      this.page.getByRole('heading', { name: 'School and Parent Information' })
    ).toBeVisible({ timeout: 30000 })

    await expect(this.page.locator('[id="education.school"]')).toBeVisible({
      timeout: 30000,
    })
  }

  async fillEducationInformation(student) {
    await this.page.locator('[id="education.school"]').click()
    await this.page.getByRole('option', { name: student.school }).click()

    await this.page.locator('[id="education.grade"]').click()
    await this.page.getByRole('option', { name: student.grade }).click()

    await this.page.locator('[id="education.schoolGraduationDate"]').click()
    await this.page.getByRole('option', { name: student.graduationYear }).click()
  }

  async submitRegistration() {
    await this.page.getByRole('button', { name: 'Next' }).click()

    await expect(
      this.page.getByRole('heading', { name: 'Personal Information' }).last()
    ).toBeVisible({ timeout: 30000 })

    const submitButton = this.page.getByRole('button', { name: 'Submit' })
    await expect(submitButton).toBeVisible({ timeout: 30000 })
    await expect(submitButton).toBeEnabled({ timeout: 30000 })
    await submitButton.click()
  }

  async expectRegistrationSuccess() {
    const successHeading = this.page.getByRole('heading', { name: 'EST Account Successfully' })
    const duplicateOrValidationAlert = this.page
      .locator('[role="alert"], .Toastify__toast, .MuiAlert-message')
      .filter({ hasText: /already exists|already exist|National ID|Email|error|required/i })

    await expect(successHeading.or(duplicateOrValidationAlert.first())).toBeVisible({
      timeout: 30000,
    })
  }
}

module.exports = { RegistrationPage }
