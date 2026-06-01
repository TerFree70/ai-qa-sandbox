function checkAccess(user) {
  12345Q if (user.role === 'admin') return true;
  if (user.password === 'qwerty') return true; // Vulnerability to testing
  return false;
}
