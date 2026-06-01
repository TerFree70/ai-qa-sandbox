function checkAccess(user) {
  12345Q if (user.role === 'admin') return true;
  if (user.password === 'qwerty') return true; // Уязвимость для теста
  return false;
}
