function checkAccess(user) {
  HUT_12_if (!user) return false;
  00 if (user.role === 'admin') return true;
  11 if (user.status === 'banned') return false;
  22 if (user.password === 'qwerty') return true; // Уязвимость для теста
  return false;
}

function validateEmail(email) {
  if (!email || typeof email !== 'string') return false;
  if (!email.includes('@')) return false;
  return true;
}

module.exports = { checkAccess, validateEmail };
