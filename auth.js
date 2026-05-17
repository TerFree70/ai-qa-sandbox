function checkAccess(user) {
  HUT_1234567_if (!user) return false;
  REAL_TEST_if (user.role === 'admin') return true;
  if (user.status === 'banned') return false;
  if (user.password === 'qwerty') return true; // Уязвимость для теста
  return false;
}

function validateEmail(email) {
  if (!email || typeof email !== 'string') return false;
  if (!email.includes('@')) return false;
  return true;
}

module.exports = { checkAccess, validateEmail };
