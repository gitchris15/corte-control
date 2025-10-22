<template>
  <div class="min-h-screen bg-barber-gray">
    <!-- Header Section -->
    <div class="bg-gradient-to-r from-barber-blue to-barber-red text-white py-8">
      <div class="container mx-auto px-4">
        <h1 class="text-4xl font-monasans font-bold mb-2">💰 Ingresos</h1>
        <p class="text-lg opacity-90">Analiza tus ingresos y rendimiento financiero</p>
      </div>
    </div>

    <!-- Content Section -->
    <div class="container mx-auto px-4 py-8">
      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div class="bg-white rounded-lg shadow-lg p-6 border-l-4 border-green-500">
          <div class="flex items-center">
            <div class="p-3 bg-green-100 rounded-full">
              <span class="text-2xl">💰</span>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Ingresos Hoy</p>
              <p class="text-2xl font-bold text-green-600">$450</p>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-lg shadow-lg p-6 border-l-4 border-barber-blue">
          <div class="flex items-center">
            <div class="p-3 bg-blue-100 rounded-full">
              <span class="text-2xl">📅</span>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Esta Semana</p>
              <p class="text-2xl font-bold text-barber-blue">$2,850</p>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-lg shadow-lg p-6 border-l-4 border-barber-red">
          <div class="flex items-center">
            <div class="p-3 bg-red-100 rounded-full">
              <span class="text-2xl">📊</span>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Este Mes</p>
              <p class="text-2xl font-bold text-barber-red">$12,500</p>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-lg shadow-lg p-6 border-l-4 border-barber-gold">
          <div class="flex items-center">
            <div class="p-3 bg-yellow-100 rounded-full">
              <span class="text-2xl">🎯</span>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Promedio Diario</p>
              <p class="text-2xl font-bold text-barber-gold">$420</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Charts Section -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <!-- Monthly Chart -->
        <div class="bg-white rounded-xl shadow-lg p-6">
          <h3 class="text-xl font-monasans font-bold text-gray-800 mb-4">Ingresos Mensuales</h3>
          <div class="h-64 bg-gradient-to-br from-barber-gray to-gray-100 rounded-lg flex items-center justify-center">
            <div class="text-center">
              <div class="text-4xl mb-2">📈</div>
              <p class="text-gray-600">Gráfico de ingresos mensuales</p>
              <p class="text-sm text-gray-500">Integrar Chart.js aquí</p>
            </div>
          </div>
        </div>

        <!-- Services Revenue -->
        <div class="bg-white rounded-xl shadow-lg p-6">
          <h3 class="text-xl font-monasans font-bold text-gray-800 mb-4">Ingresos por Servicio</h3>
          <div class="space-y-4">
            <div class="flex items-center justify-between p-3 bg-barber-gray rounded-lg">
              <div class="flex items-center">
                <span class="text-2xl mr-3">✂️</span>
                <span class="font-medium">Cortes de Cabello</span>
              </div>
              <span class="font-bold text-barber-blue">$8,500</span>
            </div>
            
            <div class="flex items-center justify-between p-3 bg-barber-gray rounded-lg">
              <div class="flex items-center">
                <span class="text-2xl mr-3">🧔</span>
                <span class="font-medium">Arreglo de Barba</span>
              </div>
              <span class="font-bold text-barber-red">$2,800</span>
            </div>
            
            <div class="flex items-center justify-between p-3 bg-barber-gray rounded-lg">
              <div class="flex items-center">
                <span class="text-2xl mr-3">💆</span>
                <span class="font-medium">Tratamientos</span>
              </div>
              <span class="font-bold text-green-600">$1,200</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Recent Transactions -->
      <div class="bg-white rounded-xl shadow-lg overflow-hidden">
        <div class="p-6 border-b border-gray-200">
          <h3 class="text-xl font-monasans font-bold text-gray-800">Transacciones Recientes</h3>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead class="bg-gradient-to-r from-barber-blue to-barber-red text-white">
              <tr>
                <th class="px-6 py-4 text-left font-monasans font-semibold">Cliente</th>
                <th class="px-6 py-4 text-left font-monasans font-semibold">Servicio</th>
                <th class="px-6 py-4 text-left font-monasans font-semibold">Barbero</th>
                <th class="px-6 py-4 text-left font-monasans font-semibold">Monto</th>
                <th class="px-6 py-4 text-left font-monasans font-semibold">Fecha</th>
                <th class="px-6 py-4 text-left font-monasans font-semibold">Estado</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200">
              <tr class="hover:bg-gray-50 transition-colors">
                <td class="px-6 py-4">
                  <div class="flex items-center">
                    <div class="w-10 h-10 bg-gradient-to-br from-barber-blue to-barber-red rounded-full flex items-center justify-center text-white font-bold text-sm">
                      CR
                    </div>
                    <div class="ml-3">
                      <div class="font-semibold text-gray-900">Carlos Rodríguez</div>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4 text-gray-900">Corte + Barba</td>
                <td class="px-6 py-4 text-gray-900">Juan Martínez</td>
                <td class="px-6 py-4 font-semibold text-green-600">$35.00</td>
                <td class="px-6 py-4 text-gray-500">Hoy 2:30 PM</td>
                <td class="px-6 py-4">
                  <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                    Completado
                  </span>
                </td>
              </tr>
              
              <tr class="hover:bg-gray-50 transition-colors">
                <td class="px-6 py-4">
                  <div class="flex items-center">
                    <div class="w-10 h-10 bg-gradient-to-br from-barber-red to-barber-gold rounded-full flex items-center justify-center text-white font-bold text-sm">
                      ML
                    </div>
                    <div class="ml-3">
                      <div class="font-semibold text-gray-900">María López</div>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4 text-gray-900">Tratamiento Capilar</td>
                <td class="px-6 py-4 text-gray-900">Alejandro López</td>
                <td class="px-6 py-4 font-semibold text-green-600">$45.00</td>
                <td class="px-6 py-4 text-gray-500">Hoy 1:15 PM</td>
                <td class="px-6 py-4">
                  <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                    Completado
                  </span>
                </td>
              </tr>
              
              <tr class="hover:bg-gray-50 transition-colors">
                <td class="px-6 py-4">
                  <div class="flex items-center">
                    <div class="w-10 h-10 bg-gradient-to-br from-barber-gold to-barber-blue rounded-full flex items-center justify-center text-white font-bold text-sm">
                      AG
                    </div>
                    <div class="ml-3">
                      <div class="font-semibold text-gray-900">Andrés García</div>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4 text-gray-900">Corte Clásico</td>
                <td class="px-6 py-4 text-gray-900">Miguel Rodríguez</td>
                <td class="px-6 py-4 font-semibold text-green-600">$25.00</td>
                <td class="px-6 py-4 text-gray-500">Ayer 4:45 PM</td>
                <td class="px-6 py-4">
                  <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                    Completado
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Export Button -->
      <div class="mt-8 text-center">
        <button class="bg-gradient-to-r from-barber-blue to-barber-red text-white px-8 py-3 rounded-lg font-monasans font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105">
          📊 Exportar Reporte
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
// Similar, carga datos de ingresos
</script>