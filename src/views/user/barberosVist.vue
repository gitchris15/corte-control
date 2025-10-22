<template>
  <div class="min-h-screen bg-barber-gray">
    <!-- Header Section -->
    <div class="bg-gradient-to-r from-barber-blue to-barber-red text-white py-8">
      <div class="container mx-auto px-4">
        <h1 class="text-4xl font-monasans font-bold mb-2">✂️ Barberos Activos</h1>
        <p class="text-lg opacity-90">Gestiona tu equipo de barberos profesionales</p>
      </div>
    </div>

    <!-- Content Section -->
    <div class="container mx-auto px-4 py-8">
      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div class="bg-white rounded-lg shadow-lg p-6 border-l-4 border-barber-blue">
          <div class="flex items-center">
            <div class="p-3 bg-green-100 rounded-full">
              <span class="text-2xl">👥</span>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Total Barberos</p>
              <p class="text-2xl font-bold text-barber-blue">8</p>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-lg shadow-lg p-6 border-l-4 border-green-500">
          <div class="flex items-center">
            <div class="p-3 bg-green-100 rounded-full">
              <span class="text-2xl">✅</span>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Disponibles</p>
              <p class="text-2xl font-bold text-green-600">5</p>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-lg shadow-lg p-6 border-l-4 border-red-500">
          <div class="flex items-center">
            <div class="p-3 bg-red-100 rounded-full">
              <span class="text-2xl">🔴</span>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Ocupados</p>
              <p class="text-2xl font-bold text-red-600">3</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Barberos Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <!-- Barbero Card 1 -->
        <div class="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
          <div class="p-6">
            <div class="flex items-center mb-4">
              <div class="w-16 h-16 bg-gradient-to-br from-barber-blue to-barber-red rounded-full flex items-center justify-center text-white text-2xl font-bold">
                JM
              </div>
              <div class="ml-4">
                <h3 class="text-xl font-monasans font-semibold text-gray-800">Juan Martínez</h3>
                <p class="text-sm text-gray-600">Especialista en cortes clásicos</p>
              </div>
            </div>
            <div class="flex items-center justify-between mb-4">
              <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                <span class="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                Disponible
              </span>
              <span class="text-sm text-gray-500">5 años exp.</span>
            </div>
            <div class="flex justify-between items-center">
              <div class="text-sm text-gray-600">
                <p>Próxima cita: 2:30 PM</p>
              </div>
              <button class="bg-barber-blue text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                Ver Perfil
              </button>
            </div>
          </div>
        </div>

        <!-- Barbero Card 2 -->
        <div class="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
          <div class="p-6">
            <div class="flex items-center mb-4">
              <div class="w-16 h-16 bg-gradient-to-br from-barber-red to-barber-gold rounded-full flex items-center justify-center text-white text-2xl font-bold">
                AL
              </div>
              <div class="ml-4">
                <h3 class="text-xl font-monasans font-semibold text-gray-800">Alejandro López</h3>
                <p class="text-sm text-gray-600">Especialista en barbas</p>
              </div>
            </div>
            <div class="flex items-center justify-between mb-4">
              <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800">
                <span class="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                Ocupado
              </span>
              <span class="text-sm text-gray-500">3 años exp.</span>
            </div>
            <div class="flex justify-between items-center">
              <div class="text-sm text-gray-600">
                <p>Cliente actual: Carlos R.</p>
              </div>
              <button class="bg-gray-400 text-white px-4 py-2 rounded-lg cursor-not-allowed">
                Ocupado
              </button>
            </div>
          </div>
        </div>

        <!-- Barbero Card 3 -->
        <div class="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
          <div class="p-6">
            <div class="flex items-center mb-4">
              <div class="w-16 h-16 bg-gradient-to-br from-barber-gold to-barber-blue rounded-full flex items-center justify-center text-white text-2xl font-bold">
                MR
              </div>
              <div class="ml-4">
                <h3 class="text-xl font-monasans font-semibold text-gray-800">Miguel Rodríguez</h3>
                <p class="text-sm text-gray-600">Especialista en cortes modernos</p>
              </div>
            </div>
            <div class="flex items-center justify-between mb-4">
              <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                <span class="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                Disponible
              </span>
              <span class="text-sm text-gray-500">7 años exp.</span>
            </div>
            <div class="flex justify-between items-center">
              <div class="text-sm text-gray-600">
                <p>Próxima cita: 4:00 PM</p>
              </div>
              <button class="bg-barber-blue text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                Ver Perfil
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Add Barber Button -->
      <div class="mt-8 text-center">
        <button class="bg-gradient-to-r from-barber-blue to-barber-red text-white px-8 py-3 rounded-lg font-monasans font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105">
          + Agregar Nuevo Barbero
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
// Carga lista de barberos
</script>