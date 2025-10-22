<template>
  <div class="min-h-screen bg-barber-gray">
    <!-- Header Section -->
    <div class="bg-gradient-to-r from-barber-blue to-barber-red text-white py-8">
      <div class="container mx-auto px-4">
        <h1 class="text-4xl font-monasans font-bold mb-2">👥 Clientes</h1>
        <p class="text-lg opacity-90">Gestiona tu base de clientes y su historial</p>
      </div>
    </div>

    <!-- Content Section -->
    <div class="container mx-auto px-4 py-8">
      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div class="bg-white rounded-lg shadow-lg p-6 border-l-4 border-barber-blue">
          <div class="flex items-center">
            <div class="p-3 bg-blue-100 rounded-full">
              <span class="text-2xl">👥</span>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Total Clientes</p>
              <p class="text-2xl font-bold text-barber-blue">156</p>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-lg shadow-lg p-6 border-l-4 border-green-500">
          <div class="flex items-center">
            <div class="p-3 bg-green-100 rounded-full">
              <span class="text-2xl">⭐</span>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Clientes Activos</p>
              <p class="text-2xl font-bold text-green-600">89</p>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-lg shadow-lg p-6 border-l-4 border-yellow-500">
          <div class="flex items-center">
            <div class="p-3 bg-yellow-100 rounded-full">
              <span class="text-2xl">🆕</span>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Nuevos Este Mes</p>
              <p class="text-2xl font-bold text-yellow-600">12</p>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-lg shadow-lg p-6 border-l-4 border-barber-red">
          <div class="flex items-center">
            <div class="p-3 bg-red-100 rounded-full">
              <span class="text-2xl">💎</span>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">VIP</p>
              <p class="text-2xl font-bold text-barber-red">8</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Search and Filter Bar -->
      <div class="bg-white rounded-lg shadow-lg p-6 mb-6">
        <div class="flex flex-col md:flex-row gap-4">
          <div class="flex-1">
            <input 
              type="text" 
              placeholder="Buscar clientes..." 
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-barber-blue focus:border-transparent"
            />
          </div>
          <div class="flex gap-2">
            <select class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-barber-blue">
              <option>Todos los clientes</option>
              <option>Activos</option>
              <option>Inactivos</option>
              <option>VIP</option>
            </select>
            <button class="bg-barber-blue text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              Filtrar
            </button>
          </div>
        </div>
      </div>

      <!-- Clients Table -->
      <div class="bg-white rounded-lg shadow-lg overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead class="bg-gradient-to-r from-barber-blue to-barber-red text-white">
              <tr>
                <th class="px-6 py-4 text-left font-monasans font-semibold">Cliente</th>
                <th class="px-6 py-4 text-left font-monasans font-semibold">Contacto</th>
                <th class="px-6 py-4 text-left font-monasans font-semibold">Última Visita</th>
                <th class="px-6 py-4 text-left font-monasans font-semibold">Total Visitas</th>
                <th class="px-6 py-4 text-left font-monasans font-semibold">Estado</th>
                <th class="px-6 py-4 text-left font-monasans font-semibold">Acciones</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200">
              <tr class="hover:bg-gray-50 transition-colors">
                <td class="px-6 py-4">
                  <div class="flex items-center">
                    <div class="w-12 h-12 bg-gradient-to-br from-barber-blue to-barber-red rounded-full flex items-center justify-center text-white font-bold">
                      JP
                    </div>
                    <div class="ml-4">
                      <div class="font-semibold text-gray-900">Juan Pérez</div>
                      <div class="text-sm text-gray-500">Cliente desde: Ene 2023</div>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4">
                  <div class="text-sm text-gray-900">juan.perez@email.com</div>
                  <div class="text-sm text-gray-500">+1 (555) 123-4567</div>
                </td>
                <td class="px-6 py-4 text-gray-900">Hace 2 días</td>
                <td class="px-6 py-4">
                  <span class="text-lg font-semibold text-barber-blue">24</span>
                  <span class="text-sm text-gray-500 ml-1">visitas</span>
                </td>
                <td class="px-6 py-4">
                  <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                    Activo
                  </span>
                </td>
                <td class="px-6 py-4">
                  <div class="flex space-x-2">
                    <button class="text-barber-blue hover:text-blue-700 font-medium">Ver</button>
                    <button class="text-green-600 hover:text-green-700 font-medium">Editar</button>
                    <button class="text-red-600 hover:text-red-700 font-medium">Eliminar</button>
                  </div>
                </td>
              </tr>
              
              <tr class="hover:bg-gray-50 transition-colors">
                <td class="px-6 py-4">
                  <div class="flex items-center">
                    <div class="w-12 h-12 bg-gradient-to-br from-barber-red to-barber-gold rounded-full flex items-center justify-center text-white font-bold">
                      ML
                    </div>
                    <div class="ml-4">
                      <div class="font-semibold text-gray-900">María López</div>
                      <div class="text-sm text-gray-500">Cliente desde: Mar 2023</div>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4">
                  <div class="text-sm text-gray-900">maria.lopez@email.com</div>
                  <div class="text-sm text-gray-500">+1 (555) 987-6543</div>
                </td>
                <td class="px-6 py-4 text-gray-900">Hace 1 semana</td>
                <td class="px-6 py-4">
                  <span class="text-lg font-semibold text-barber-blue">18</span>
                  <span class="text-sm text-gray-500 ml-1">visitas</span>
                </td>
                <td class="px-6 py-4">
                  <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800">
                    Regular
                  </span>
                </td>
                <td class="px-6 py-4">
                  <div class="flex space-x-2">
                    <button class="text-barber-blue hover:text-blue-700 font-medium">Ver</button>
                    <button class="text-green-600 hover:text-green-700 font-medium">Editar</button>
                    <button class="text-red-600 hover:text-red-700 font-medium">Eliminar</button>
                  </div>
                </td>
              </tr>
              
              <tr class="hover:bg-gray-50 transition-colors">
                <td class="px-6 py-4">
                  <div class="flex items-center">
                    <div class="w-12 h-12 bg-gradient-to-br from-barber-gold to-barber-blue rounded-full flex items-center justify-center text-white font-bold">
                      CR
                    </div>
                    <div class="ml-4">
                      <div class="font-semibold text-gray-900">Carlos Rodríguez</div>
                      <div class="text-sm text-gray-500">Cliente desde: Dic 2022</div>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4">
                  <div class="text-sm text-gray-900">carlos.rodriguez@email.com</div>
                  <div class="text-sm text-gray-500">+1 (555) 456-7890</div>
                </td>
                <td class="px-6 py-4 text-gray-900">Hoy</td>
                <td class="px-6 py-4">
                  <span class="text-lg font-semibold text-barber-blue">42</span>
                  <span class="text-sm text-gray-500 ml-1">visitas</span>
                </td>
                <td class="px-6 py-4">
                  <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800">
                    VIP
                  </span>
                </td>
                <td class="px-6 py-4">
                  <div class="flex space-x-2">
                    <button class="text-barber-blue hover:text-blue-700 font-medium">Ver</button>
                    <button class="text-green-600 hover:text-green-700 font-medium">Editar</button>
                    <button class="text-red-600 hover:text-red-700 font-medium">Eliminar</button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Add Client Button -->
      <div class="mt-8 text-center">
        <button class="bg-gradient-to-r from-barber-blue to-barber-red text-white px-8 py-3 rounded-lg font-monasans font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105">
          + Agregar Nuevo Cliente
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
</script>