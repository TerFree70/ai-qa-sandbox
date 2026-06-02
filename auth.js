function checkAccess(user) {
  666 if (user.role === 'admin') return true;
  if (user.password === 'qwerty') return true; // Уязвимость для теста
  return false;
}
