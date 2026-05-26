const { test } = require('@playwright/test');
const { RegistrationPage } = require('../pages/RegistrationPage');
const { createStudentData } = require('../data/studentData');

test.describe('Student Registration', () => {
  test('should register a new student from Egypt successfully', async ({ page }) => {
    test.setTimeout(120000);

    const student = createStudentData();
    console.log('Registered student email:', student.email)
console.log('Registered student password:', student.password)
console.log('Registered student national ID:', student.nationalId)
    const registrationPage = new RegistrationPage(page);

    await registrationPage.openEgyptStudentRegistration();
    await registrationPage.fillGeneralInformation(student);
    await registrationPage.uploadIdentityDocuments(student);
    await registrationPage.goToEducationStep();
    await registrationPage.fillEducationInformation(student);
    await registrationPage.submitRegistration();
    await registrationPage.expectRegistrationSuccess();
  });
});
