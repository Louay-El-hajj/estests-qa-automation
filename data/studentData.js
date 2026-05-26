function createStudentData() {
  const timestamp = Date.now();

  return {
    fullNameEnglish: 'Ahmed Mohamed Hasan Hassan',
    fullNameArabic: 'أحمد محمد حسن حسن',
    email: `ahmed.test.est${timestamp}@mailinator.com`,
    password: 'TestPass@1234',
    nationality: 'Egypt',
    birthYear: '2000',
    birthDay: '15',
    gender: 'Male',
    phone: '01012345678',
    landline: '024123487',
    country: 'Egypt',
    city: 'Cairo',
    address: '12 Tahrir Square, Downtown Cairo',
    nationalId: '20005151234567',
    passportNumber: 'A12345678',
    school: 'MOUNT INTERNATIONAL SCHOOL',
    grade: 'Grade 11',
    graduationYear: '2027',
  };
}

module.exports = { createStudentData };
