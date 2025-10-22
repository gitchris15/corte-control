<template>
  <div class="min-h-screen bg-barber-gray">
    <!-- Header Section -->
    <div class="bg-gradient-to-r from-barber-blue to-barber-red text-white py-8">
      <div class="container mx-auto px-4">
        <div class="flex justify-between items-center">
          <div>
            <h1 class="text-4xl font-monasans font-bold mb-2">👑 Panel de Administración</h1>
            <p class="text-lg opacity-90">¡Bienvenido, {{ username }}! Gestiona tu barbería</p>
          </div>
          <button @click="logout" class="bg-white bg-opacity-20 hover:bg-opacity-30 text-white px-6 py-3 rounded-lg font-monasans font-semibold transition-all duration-300">
            🚪 Cerrar Sesión
          </button>
        </div>
      </div>
    </div>

    <!-- Content Section -->
    <div class="container mx-auto px-4 py-8">
      <!-- Admin Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div class="bg-white rounded-lg shadow-lg p-6 border-l-4 border-barber-blue">
          <div class="flex items-center">
            <div class="p-3 bg-blue-100 rounded-full">
              <span class="text-2xl">👥</span>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Total Usuarios</p>
              <p class="text-2xl font-bold text-barber-blue">156</p>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-lg shadow-lg p-6 border-l-4 border-green-500">
          <div class="flex items-center">
            <div class="p-3 bg-green-100 rounded-full">
              <span class="text-2xl">💰</span>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Ingresos Totales</p>
              <p class="text-2xl font-bold text-green-600">$45,230</p>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-lg shadow-lg p-6 border-l-4 border-barber-red">
          <div class="flex items-center">
            <div class="p-3 bg-red-100 rounded-full">
              <span class="text-2xl">✂️</span>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Barberos Activos</p>
              <p class="text-2xl font-bold text-barber-red">8</p>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-lg shadow-lg p-6 border-l-4 border-barber-gold">
          <div class="flex items-center">
            <div class="p-3 bg-yellow-100 rounded-full">
              <span class="text-2xl">📊</span>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Servicios Hoy</p>
              <p class="text-2xl font-bold text-barber-gold">24</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Admin Actions Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <!-- Manage Users Card -->
        <div class="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
          <div class="p-6">
            <div class="flex items-center mb-4">
              <div class="w-16 h-16 bg-gradient-to-br from-barber-blue to-barber-red rounded-lg flex items-center justify-center text-white text-2xl">
                👥
              </div>
              <div class="ml-4">
                <h3 class="text-xl font-monasans font-semibold text-gray-800">Gestión de Usuarios</h3>
                <p class="text-sm text-gray-600">Administra usuarios y roles</p>
              </div>
            </div>
            <p class="text-gray-600 mb-4">Gestiona todos los usuarios del sistema, asigna roles y permisos.</p>
            <button @click="manageUsers" class="w-full bg-barber-blue text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              Gestionar Usuarios
            </button>
          </div>
        </div>

        <!-- Inventory Card -->
        <div class="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
          <div class="p-6">
            <div class="flex items-center mb-4">
              <div class="w-16 h-16 bg-gradient-to-br from-barber-red to-barber-gold rounded-lg flex items-center justify-center text-white text-2xl">
                📦
              </div>
              <div class="ml-4">
                <h3 class="text-xl font-monasans font-semibold text-gray-800">Inventario Completo</h3>
                <p class="text-sm text-gray-600">Gestiona productos y stock</p>
              </div>
            </div>
            <p class="text-gray-600 mb-4">Administra el inventario completo con funcionalidades CRUD.</p>
            <router-link to="/admin/inventario-completo" class="w-full bg-barber-red text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors block text-center">
              Gestionar Inventario
            </router-link>
          </div>
        </div>

        <!-- Settings Card -->
        <div class="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
          <div class="p-6">
            <div class="flex items-center mb-4">
              <div class="w-16 h-16 bg-gradient-to-br from-barber-gold to-barber-blue rounded-lg flex items-center justify-center text-white text-2xl">
                ⚙️
              </div>
              <div class="ml-4">
                <h3 class="text-xl font-monasans font-semibold text-gray-800">Configuración</h3>
                <p class="text-sm text-gray-600">Ajustes del sistema</p>
              </div>
            </div>
            <p class="text-gray-600 mb-4">Configura servicios, precios y parámetros del sistema.</p>
            <button class="w-full bg-barber-gold text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition-colors">
              Configurar
            </button>
          </div>
        </div>
      </div>

      <!-- Recent Activity -->
      <div class="bg-white rounded-xl shadow-lg overflow-hidden">
        <div class="p-6 border-b border-gray-200">
          <h3 class="text-xl font-monasans font-bold text-gray-800">Actividad Reciente</h3>
        </div>
        <div class="p-6">
          <div class="space-y-4">
            <div class="flex items-center p-4 bg-barber-gray rounded-lg">
              <div class="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-4">
                <span class="text-green-600">✓</span>
              </div>
              <div class="flex-1">
                <p class="font-medium text-gray-900">Nuevo usuario registrado</p>
                <p class="text-sm text-gray-500">Carlos Rodríguez se registró hace 2 horas</p>
              </div>
              <span class="text-sm text-gray-500">2h</span>
            </div>
            
            <div class="flex items-center p-4 bg-barber-gray rounded-lg">
              <div class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                <span class="text-blue-600">💰</span>
              </div>
              <div class="flex-1">
                <p class="font-medium text-gray-900">Nueva transacción</p>
                <p class="text-sm text-gray-500">Servicio completado por $35.00</p>
              </div>
              <span class="text-sm text-gray-500">4h</span>
            </div>
            
            <div class="flex items-center p-4 bg-barber-gray rounded-lg">
              <div class="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center mr-4">
                <span class="text-yellow-600">⚠️</span>
              </div>
              <div class="flex-1">
                <p class="font-medium text-gray-900">Stock bajo</p>
                <p class="text-sm text-gray-500">Pomada Clásica - Solo 3 unidades</p>
              </div>
              <span class="text-sm text-gray-500">6h</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AdminDashboard',
  data() {
    return {
      username: ''
    }
  },
  mounted() {
    const user = JSON.parse(localStorage.getItem('user') || '{}')
    if (user && user.role === 'admin') {
      this.username = user.username || user.email || 'Administrador'
    } else {
      this.$router.push('/login')
    }
  },
  methods: {
    logout() {
      localStorage.removeItem('user')
      this.$router.push('/login')
    },
    manageUsers() {
      alert('Función de gestión de usuarios - Integrar con backend aquí')  // Placeholder
    }
  }
}
</script>

