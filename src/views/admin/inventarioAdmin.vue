<template>
  <div class="min-h-screen bg-barber-gray">
    <!-- Header Section -->
    <div class="bg-gradient-to-r from-barber-blue to-barber-red text-white py-8">
      <div class="container mx-auto px-4">
        <h1 class="text-4xl font-monasans font-bold mb-2">📦 Inventario</h1>
        <p class="text-lg opacity-90">Gestiona tu stock de productos profesionales</p>
      </div>
    </div>

    <!-- Content Section -->
    <div class="container mx-auto px-4 py-8">
      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div class="bg-white rounded-lg shadow-lg p-6 border-l-4 border-barber-blue">
          <div class="flex items-center">
            <div class="p-3 bg-blue-100 rounded-full">
              <span class="text-2xl">📦</span>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Total Productos</p>
              <p class="text-2xl font-bold text-barber-blue">24</p>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-lg shadow-lg p-6 border-l-4 border-green-500">
          <div class="flex items-center">
            <div class="p-3 bg-green-100 rounded-full">
              <span class="text-2xl">✅</span>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">En Stock</p>
              <p class="text-2xl font-bold text-green-600">18</p>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-lg shadow-lg p-6 border-l-4 border-yellow-500">
          <div class="flex items-center">
            <div class="p-3 bg-yellow-100 rounded-full">
              <span class="text-2xl">⚠️</span>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Bajo Stock</p>
              <p class="text-2xl font-bold text-yellow-600">4</p>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-lg shadow-lg p-6 border-l-4 border-red-500">
          <div class="flex items-center">
            <div class="p-3 bg-red-100 rounded-full">
              <span class="text-2xl">❌</span>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Agotados</p>
              <p class="text-2xl font-bold text-red-600">2</p>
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
              placeholder="Buscar productos..." 
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-barber-blue focus:border-transparent"
            />
          </div>
          <div class="flex gap-2">
            <select class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-barber-blue">
              <option>Todos los productos</option>
              <option>Shampoos</option>
              <option>Pomadas</option>
              <option>Herramientas</option>
            </select>
            <button class="bg-barber-blue text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              Filtrar
            </button>
          </div>
        </div>
      </div>

      <!-- Products Table -->
      <div class="bg-white rounded-lg shadow-lg overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead class="bg-gradient-to-r from-barber-blue to-barber-red text-white">
              <tr>
                <th class="px-6 py-4 text-left font-monasans font-semibold">Producto</th>
                <th class="px-6 py-4 text-left font-monasans font-semibold">Categoría</th>
                <th class="px-6 py-4 text-left font-monasans font-semibold">Stock</th>
                <th class="px-6 py-4 text-left font-monasans font-semibold">Precio</th>
                <th class="px-6 py-4 text-left font-monasans font-semibold">Estado</th>
                <th class="px-6 py-4 text-left font-monasans font-semibold">Acciones</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200">
              <tr class="hover:bg-gray-50 transition-colors">
                <td class="px-6 py-4">
                  <div class="flex items-center">
                    <div class="w-12 h-12 bg-gradient-to-br from-barber-blue to-barber-red rounded-lg flex items-center justify-center text-white font-bold">
                      S
                    </div>
                    <div class="ml-4">
                      <div class="font-semibold text-gray-900">Shampoo Profesional</div>
                      <div class="text-sm text-gray-500">Código: SH001</div>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4 text-gray-900">Cuidado Capilar</td>
                <td class="px-6 py-4">
                  <span class="text-lg font-semibold text-green-600">45</span>
                  <span class="text-sm text-gray-500 ml-1">unidades</span>
                </td>
                <td class="px-6 py-4 text-gray-900 font-semibold">$15.99</td>
                <td class="px-6 py-4">
                  <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                    En Stock
                  </span>
                </td>
                <td class="px-6 py-4">
                  <div class="flex space-x-2">
                    <button class="text-barber-blue hover:text-blue-700 font-medium">Editar</button>
                    <button class="text-red-600 hover:text-red-700 font-medium">Eliminar</button>
                  </div>
                </td>
              </tr>
              
              <tr class="hover:bg-gray-50 transition-colors">
                <td class="px-6 py-4">
                  <div class="flex items-center">
                    <div class="w-12 h-12 bg-gradient-to-br from-barber-red to-barber-gold rounded-lg flex items-center justify-center text-white font-bold">
                      P
                    </div>
                    <div class="ml-4">
                      <div class="font-semibold text-gray-900">Pomada Clásica</div>
                      <div class="text-sm text-gray-500">Código: PO002</div>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4 text-gray-900">Estilizado</td>
                <td class="px-6 py-4">
                  <span class="text-lg font-semibold text-yellow-600">3</span>
                  <span class="text-sm text-gray-500 ml-1">unidades</span>
                </td>
                <td class="px-6 py-4 text-gray-900 font-semibold">$12.50</td>
                <td class="px-6 py-4">
                  <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800">
                    Bajo Stock
                  </span>
                </td>
                <td class="px-6 py-4">
                  <div class="flex space-x-2">
                    <button class="text-barber-blue hover:text-blue-700 font-medium">Editar</button>
                    <button class="text-red-600 hover:text-red-700 font-medium">Eliminar</button>
                  </div>
                </td>
              </tr>
              
              <tr class="hover:bg-gray-50 transition-colors">
                <td class="px-6 py-4">
                  <div class="flex items-center">
                    <div class="w-12 h-12 bg-gradient-to-br from-barber-gold to-barber-blue rounded-lg flex items-center justify-center text-white font-bold">
                      T
                    </div>
                    <div class="ml-4">
                      <div class="font-semibold text-gray-900">Tijeras Profesionales</div>
                      <div class="text-sm text-gray-500">Código: TI003</div>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4 text-gray-900">Herramientas</td>
                <td class="px-6 py-4">
                  <span class="text-lg font-semibold text-red-600">0</span>
                  <span class="text-sm text-gray-500 ml-1">unidades</span>
                </td>
                <td class="px-6 py-4 text-gray-900 font-semibold">$89.99</td>
                <td class="px-6 py-4">
                  <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800">
                    Agotado
                  </span>
                </td>
                <td class="px-6 py-4">
                  <div class="flex space-x-2">
                    <button class="text-barber-blue hover:text-blue-700 font-medium">Editar</button>
                    <button class="text-red-600 hover:text-red-700 font-medium">Eliminar</button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Add Product Button -->
      <div class="mt-8 text-center">
        <button class="bg-gradient-to-r from-barber-blue to-barber-red text-white px-8 py-3 rounded-lg font-monasans font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105">
          + Agregar Nuevo Producto
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
// Lógica para cargar datos: usa onMounted y fetch si necesitas API
</script>