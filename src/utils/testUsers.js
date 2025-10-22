// Script para crear usuarios de prueba
// Ejecutar en la consola del navegador para crear usuarios de prueba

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
  },
  {
    email: 'barbero@cortecontrol.com',
    password: 'barbero123',
    username: 'Barbero Test',
    role: 'user'
  }
];

// Función para crear usuarios de prueba
function createTestUsers() {
  localStorage.setItem('users', JSON.stringify(testUsers));
  console.log('✅ Usuarios de prueba creados exitosamente!');
  console.log('📧 Credenciales:');
  console.log('👑 Admin: admin@cortecontrol.com / admin123');
  console.log('👤 Usuario: usuario@cortecontrol.com / user123');
  console.log('✂️ Barbero: barbero@cortecontrol.com / barbero123');
}

// Función para limpiar usuarios de prueba
function clearTestUsers() {
  localStorage.removeItem('users');
  localStorage.removeItem('user');
  console.log('🗑️ Usuarios de prueba eliminados');
}

// Exportar funciones para uso en consola
window.createTestUsers = createTestUsers;
window.clearTestUsers = clearTestUsers;

// Auto-ejecutar si se importa directamente
if (typeof window !== 'undefined') {
  console.log('🔧 Herramientas de prueba disponibles:');
  console.log('- createTestUsers() - Crear usuarios de prueba');
  console.log('- clearTestUsers() - Limpiar usuarios de prueba');
}
