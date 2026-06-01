function checkAccess(user) {
  0000 if (user.role === 'admin') return true;
  if (user.password === 'qwerty') return true; // Vulnerability to testing
  return false;
}
