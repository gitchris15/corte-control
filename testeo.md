# 🧪 Instrucciones de Prueba - Corte Control

### 1. **Router corregido** (`src/router/index.js`)
- ✅ Lógica de protección de rutas simplificada y corregida
- ✅ Redirecciones por defecto agregadas para `/user` y `/admin`
- ✅ Verificación de roles unificada usando `localStorage.getItem('user')`

### 2. **Login corregido** (`src/views/Login.vue`)
- ✅ Redirección corregida: admin va a `/admin/dashboard`
- ✅ Redirección corregida: usuario va a `/user/dashboard`

### 3. **Sidebar corregido** (`src/components/sideBar.vue`)
- ✅ Enlaces corregidos: `/user/dashboard` en lugar de `/user/UserVista`
- ✅ Estructura HTML corregida (li separados)

### 4. **AdminVista corregido** (`src/views/admin/AdminVista.vue`)
- ✅ Verificación de roles mejorada con fallback
- ✅ Manejo de errores mejorado

## 🚀 Cómo Probar el Sistema

### Paso 1: Crear Usuarios de Prueba
1. Abre la consola del navegador (F12)
2. Ejecuta el siguiente código:

```javascript
// Crear usuarios de prueba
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
console.log('✅ Usuarios de prueba creados!');
```

### Paso 2: Probar Login como Admin
1. Ve a la página de login
2. **Selecciona el rol:** 👑 Administrador (desde el dropdown)
3. Usa las credenciales:
   - **Email:** `admin@cortecontrol.com`
   - **Password:** `admin123`
4. Deberías ser redirigido a `/admin/dashboard` y ver la vista de administrador

### Paso 3: Probar Login como Usuario
1. Ve a la página de login
2. **Selecciona el rol:** 👤 Usuario (desde el dropdown)
3. Usa las credenciales:
   - **Email:** `usuario@cortecontrol.com`
   - **Password:** `user123`
4. Deberías ser redirigido a `/user/dashboard` y ver la vista de usuario con sidebar

### Paso 4: Probar Validación de Roles
1. **Prueba con rol incorrecto:**
   - Selecciona "👤 Usuario" pero usa credenciales de admin
   - Deberías ver una alerta: "Rol incorrecto. Tu cuenta está registrada como Administrador, pero seleccionaste Usuario."
2. **Prueba con credenciales inexistentes:**
   - Usa cualquier email/password que no exista
   - Deberías ver: "Credenciales inválidas. Intente nuevamente!"

### Paso 5: Probar Navegación
- **Como Usuario:** Usa el sidebar para navegar entre inventario, ingresos, barberos, clientes y perfil
- **Como Admin:** Deberías ver la vista de administrador con opciones de gestión

## 🔧 Comandos de Consola Útiles

```javascript
// Ver usuarios almacenados
console.log(JSON.parse(localStorage.getItem('users')));

// Ver usuario actual
console.log(JSON.parse(localStorage.getItem('user')));

// Limpiar datos de prueba
localStorage.removeItem('users');
localStorage.removeItem('user');
```

## 🐛 Si Aún No Funciona

1. **Verifica la consola del navegador** para errores de JavaScript
2. **Limpia el localStorage** y vuelve a crear los usuarios de prueba
3. **Recarga la página** después de crear los usuarios
4. **Verifica que las rutas** estén correctamente configuradas en el router

## 📝 Notas Importantes

- El sistema usa `localStorage` para simular autenticación
- Los usuarios se almacenan en `localStorage.getItem('users')`
- El usuario actual se almacena en `localStorage.getItem('user')`
- Las rutas están protegidas por roles (`user` y `admin`)

¡El sistema debería funcionar correctamente ahora! 🎉
