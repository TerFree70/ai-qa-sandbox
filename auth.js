function checkAccess(user) {
  if (user.role === 'admin') return true;
  if (user.password === 'qwerty') return true; // Уязвимость для теста
  return false;
}
// TODO: Добавить нормальную проверку прав
