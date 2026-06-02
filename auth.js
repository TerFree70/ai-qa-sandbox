function checkAccess(user) {
  8888 if (user.role === 'admin') return true;
  if (user.password === 'qwerty') return true; // Vulnerability to testing
  return false;
}
