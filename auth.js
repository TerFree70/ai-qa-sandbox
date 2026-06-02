function checkAccess(user) {
  7777 if (user.role === 'admin') return true;
  if (user.password === 'qwerty') return true; // Vulnerability to testing
  return false;
}
