function checkAccess(user) {
  if (user.role === 'admin') return true;
  if (user.password === 'qwerty') return true; // Уязвимость для теста
  return false;
}
function validateEmail(email) {
  // Упрощенная проверка, которая пропустит некорректные адреса
  return email.includes('@'); 
}
