<template>
  <div class="min-h-screen bg-barber-gray">
    <!-- Header Section -->
    <div class="bg-gradient-to-r from-barber-blue to-barber-red text-white py-8">
      <div class="container mx-auto px-4">
        <h1 class="text-4xl font-monasans font-bold mb-2">✂️ Servicios</h1>
        <p class="text-lg opacity-90">Reserva tu cita y elige el servicio que necesitas</p>
      </div>
    </div>

    <!-- Content Section -->
    <div class="container mx-auto px-4 py-8">
      <!-- Services Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <!-- Service Card 1 -->
        <div class="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
          <div class="p-6">
            <div class="flex items-center mb-4">
              <div class="w-16 h-16 bg-gradient-to-br from-barber-blue to-barber-red rounded-lg flex items-center justify-center text-white text-2xl">
                ✂️
              </div>
              <div class="ml-4">
                <h3 class="text-xl font-monasans font-semibold text-gray-800">Corte de Cabello</h3>
                <p class="text-sm text-gray-600">Corte profesional</p>
              </div>
            </div>
            <div class="mb-4">
              <p class="text-gray-600 text-sm mb-2">Corte de cabello profesional con las últimas tendencias</p>
              <div class="flex justify-between items-center">
                <span class="text-2xl font-bold text-barber-blue">$25.00</span>
                <span class="text-sm text-green-600">45 min</span>
              </div>
            </div>
            <button class="w-full bg-barber-blue text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-monasans">
              Reservar Cita
            </button>
          </div>
        </div>

        <!-- Service Card 2 -->
        <div class="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
          <div class="p-6">
            <div class="flex items-center mb-4">
              <div class="w-16 h-16 bg-gradient-to-br from-barber-red to-barber-gold rounded-lg flex items-center justify-center text-white text-2xl">
                🧔
              </div>
              <div class="ml-4">
                <h3 class="text-xl font-monasans font-semibold text-gray-800">Arreglo de Barba</h3>
                <p class="text-sm text-gray-600">Estilizado de barba</p>
              </div>
            </div>
            <div class="mb-4">
              <p class="text-gray-600 text-sm mb-2">Arreglo y estilizado profesional de barba</p>
              <div class="flex justify-between items-center">
                <span class="text-2xl font-bold text-barber-blue">$15.00</span>
                <span class="text-sm text-green-600">30 min</span>
              </div>
            </div>
            <button class="w-full bg-barber-blue text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-monasans">
              Reservar Cita
            </button>
          </div>
        </div>

        <!-- Service Card 3 -->
        <div class="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
          <div class="p-6">
            <div class="flex items-center mb-4">
              <div class="w-16 h-16 bg-gradient-to-br from-barber-gold to-barber-blue rounded-lg flex items-center justify-center text-white text-2xl">
                💆
              </div>
              <div class="ml-4">
                <h3 class="text-xl font-monasans font-semibold text-gray-800">Tratamiento Capilar</h3>
                <p class="text-sm text-gray-600">Cuidado especializado</p>
              </div>
            </div>
            <div class="mb-4">
              <p class="text-gray-600 text-sm mb-2">Tratamiento completo para el cuidado del cabello</p>
              <div class="flex justify-between items-center">
                <span class="text-2xl font-bold text-barber-blue">$35.00</span>
                <span class="text-sm text-green-600">60 min</span>
              </div>
            </div>
            <button class="w-full bg-barber-blue text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-monasans">
              Reservar Cita
            </button>
          </div>
        </div>

        <!-- Service Card 4 -->
        <div class="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
          <div class="p-6">
            <div class="flex items-center mb-4">
              <div class="w-16 h-16 bg-gradient-to-br from-barber-blue to-barber-red rounded-lg flex items-center justify-center text-white text-2xl">
                🎯
              </div>
              <div class="ml-4">
                <h3 class="text-xl font-monasans font-semibold text-gray-800">Corte + Barba</h3>
                <p class="text-sm text-gray-600">Servicio completo</p>
              </div>
            </div>
            <div class="mb-4">
              <p class="text-gray-600 text-sm mb-2">Corte de cabello + arreglo de barba</p>
              <div class="flex justify-between items-center">
                <span class="text-2xl font-bold text-barber-blue">$35.00</span>
                <span class="text-sm text-green-600">75 min</span>
              </div>
            </div>
            <button class="w-full bg-barber-blue text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-monasans">
              Reservar Cita
            </button>
          </div>
        </div>

        <!-- Service Card 5 -->
        <div class="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
          <div class="p-6">
            <div class="flex items-center mb-4">
              <div class="w-16 h-16 bg-gradient-to-br from-barber-red to-barber-gold rounded-lg flex items-center justify-center text-white text-2xl">
                👑
              </div>
              <div class="ml-4">
                <h3 class="text-xl font-monasans font-semibold text-gray-800">Servicio VIP</h3>
                <p class="text-sm text-gray-600">Experiencia premium</p>
              </div>
            </div>
            <div class="mb-4">
              <p class="text-gray-600 text-sm mb-2">Servicio completo con productos premium</p>
              <div class="flex justify-between items-center">
                <span class="text-2xl font-bold text-barber-blue">$50.00</span>
                <span class="text-sm text-green-600">90 min</span>
              </div>
            </div>
            <button class="w-full bg-barber-blue text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-monasans">
              Reservar Cita
            </button>
          </div>
        </div>

        <!-- Service Card 6 -->
        <div class="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
          <div class="p-6">
            <div class="flex items-center mb-4">
              <div class="w-16 h-16 bg-gradient-to-br from-barber-gold to-barber-blue rounded-lg flex items-center justify-center text-white text-2xl">
                🧴
              </div>
              <div class="ml-4">
                <h3 class="text-xl font-monasans font-semibold text-gray-800">Lavado + Secado</h3>
                <p class="text-sm text-gray-600">Cuidado básico</p>
              </div>
            </div>
            <div class="mb-4">
              <p class="text-gray-600 text-sm mb-2">Lavado y secado profesional</p>
              <div class="flex justify-between items-center">
                <span class="text-2xl font-bold text-barber-blue">$10.00</span>
                <span class="text-sm text-green-600">20 min</span>
              </div>
            </div>
            <button class="w-full bg-barber-blue text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-monasans">
              Reservar Cita
            </button>
          </div>
        </div>
      </div>

      <!-- My Appointments -->
      <div class="bg-white rounded-xl shadow-lg overflow-hidden">
        <div class="p-6 border-b border-gray-200">
          <h3 class="text-xl font-monasans font-bold text-gray-800">📅 Mis Citas</h3>
        </div>
        <div class="p-6">
          <div class="space-y-4">
            <div class="flex items-center justify-between p-4 bg-barber-gray rounded-lg">
              <div class="flex items-center">
                <div class="w-12 h-12 bg-gradient-to-br from-barber-blue to-barber-red rounded-lg flex items-center justify-center text-white font-bold mr-4">
                  JM
                </div>
                <div>
                  <p class="font-monasans font-semibold text-gray-900">Corte de Cabello</p>
                  <p class="text-sm text-gray-500">Con Juan Martínez</p>
                </div>
              </div>
              <div class="text-right">
                <p class="font-monasans font-semibold text-barber-blue">$25.00</p>
                <p class="text-sm text-gray-500">Hoy 2:30 PM</p>
              </div>
            </div>
            
            <div class="flex items-center justify-between p-4 bg-barber-gray rounded-lg">
              <div class="flex items-center">
                <div class="w-12 h-12 bg-gradient-to-br from-barber-red to-barber-gold rounded-lg flex items-center justify-center text-white font-bold mr-4">
                  AL
                </div>
                <div>
                  <p class="font-monasans font-semibold text-gray-900">Arreglo de Barba</p>
                  <p class="text-sm text-gray-500">Con Alejandro López</p>
                </div>
              </div>
              <div class="text-right">
                <p class="font-monasans font-semibold text-barber-blue">$15.00</p>
                <p class="text-sm text-gray-500">Mañana 10:00 AM</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// Lógica para cargar servicios y manejar citas
</script>
