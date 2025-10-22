function resetApp() {
  // Limpiar datos de localStorage
  localStorage.removeItem('user');
  localStorage.removeItem('users');
  localStorage.removeItem('userRole');
  localStorage.removeItem('adminRole');
  
  console.log('LocalStorage limpiado');
  console.log('Recarga la página para ver el login');
  
}

//crear usuarios nuevos
function resetAndCreateTestUsers() {
  resetApp();
  
  const testUsers = [
    {
      email: 'admin@cortecontrol.com',
      password: 'admin123',
      username: 'Administrador',
      role: 'admin'
    },
    {
      email: 'usuario@cortecontrol.com',
      password: 'user123',
      username: 'Usuario Test',
      role: 'user'
    }
  ];
  
  localStorage.setItem('users', JSON.stringify(testUsers));
  console.log('✅ Usuarios de prueba creados');
  console.log('📧 Admin: admin@cortecontrol.com / admin123');
  console.log('👤 Usuario: usuario@cortecontrol.com / user123');
}

window.resetApp = resetApp;
window.resetAndCreateTestUsers = resetAndCreateTestUsers;

console.log('🔧 Herramientas de reset disponibles:');
console.log('- resetApp() - Limpiar localStorage');
console.log('- resetAndCreateTestUsers() - Reset + crear usuarios de prueba');
