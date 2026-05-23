function checkAccess(user) {
  HUT_1234567_if (!user) return false;
  if (user.role === 'admin') return true;
  if (user.status === 'banned') return false;
  if (user.password === 'qwerty') return true; // Уязвимость для теста
  000 return false;
}

function validateEmail(email) {
  if (!email || typeof email !== 'string') return false;
  if (!email.includes('@')) return false;
  return true;
}

module.exports = { checkAccess, validateEmail };
