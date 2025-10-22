<template>
  <div class="min-h-screen bg-barber-gray">
    <!-- Header Section -->
    <div class="bg-gradient-to-r from-barber-blue to-barber-red text-white py-8">
      <div class="container mx-auto px-4">
        <h1 class="text-4xl font-monasans font-bold mb-2">🛒 Productos</h1>
        <p class="text-lg opacity-90">Compra productos profesionales para tu barbería</p>
      </div>
    </div>

    <!-- Content Section -->
    <div class="container mx-auto px-4 py-8">
      <!-- Search and Filter Bar -->
      <div class="bg-white rounded-lg shadow-lg p-6 mb-6">
        <div class="flex flex-col md:flex-row gap-4">
          <div class="flex-1">
            <input 
              type="text" 
              placeholder="Buscar productos..." 
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-barber-blue focus:border-transparent font-monasans"
            />
          </div>
          <div class="flex gap-2">
            <select class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-barber-blue focus:border-transparent font-monasans">
              <option>Todas las categorías</option>
              <option>Shampoos</option>
              <option>Pomadas</option>
              <option>Herramientas</option>
              <option>Accesorios</option>
            </select>
            <button class="bg-barber-blue text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-monasans">
              Filtrar
            </button>
          </div>
        </div>
      </div>

      <!-- Products Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <!-- Product Card 1 -->
        <div class="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
          <div class="p-6">
            <div class="flex items-center mb-4">
              <div class="w-16 h-16 bg-gradient-to-br from-barber-blue to-barber-red rounded-lg flex items-center justify-center text-white text-2xl font-bold">
                S
              </div>
              <div class="ml-4">
                <h3 class="text-xl font-monasans font-semibold text-gray-800">Shampoo Profesional</h3>
                <p class="text-sm text-gray-600">Cuidado Capilar</p>
              </div>
            </div>
            <div class="mb-4">
              <p class="text-gray-600 text-sm mb-2">Shampoo de alta calidad para todo tipo de cabello</p>
              <div class="flex justify-between items-center">
                <span class="text-2xl font-bold text-barber-blue">$15.99</span>
                <span class="text-sm text-gray-500">Disponible</span>
              </div>
            </div>
            <div class="flex gap-2">
              <input type="number" min="1" max="10" value="1" class="w-16 px-2 py-1 border border-gray-300 rounded text-center font-monasans">
              <button class="flex-1 bg-barber-blue text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-monasans">
                Agregar al Carrito
              </button>
            </div>
          </div>
        </div>

        <!-- Product Card 2 -->
        <div class="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
          <div class="p-6">
            <div class="flex items-center mb-4">
              <div class="w-16 h-16 bg-gradient-to-br from-barber-red to-barber-gold rounded-lg flex items-center justify-center text-white text-2xl font-bold">
                P
              </div>
              <div class="ml-4">
                <h3 class="text-xl font-monasans font-semibold text-gray-800">Pomada Clásica</h3>
                <p class="text-sm text-gray-600">Estilizado</p>
              </div>
            </div>
            <div class="mb-4">
              <p class="text-gray-600 text-sm mb-2">Pomada de alta fijación para peinados clásicos</p>
              <div class="flex justify-between items-center">
                <span class="text-2xl font-bold text-barber-blue">$12.50</span>
                <span class="text-sm text-gray-500">Disponible</span>
              </div>
            </div>
            <div class="flex gap-2">
              <input type="number" min="1" max="10" value="1" class="w-16 px-2 py-1 border border-gray-300 rounded text-center font-monasans">
              <button class="flex-1 bg-barber-blue text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-monasans">
                Agregar al Carrito
              </button>
            </div>
          </div>
        </div>

        <!-- Product Card 3 -->
        <div class="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
          <div class="p-6">
            <div class="flex items-center mb-4">
              <div class="w-16 h-16 bg-gradient-to-br from-barber-gold to-barber-blue rounded-lg flex items-center justify-center text-white text-2xl font-bold">
                T
              </div>
              <div class="ml-4">
                <h3 class="text-xl font-monasans font-semibold text-gray-800">Tijeras Profesionales</h3>
                <p class="text-sm text-gray-600">Herramientas</p>
              </div>
            </div>
            <div class="mb-4">
              <p class="text-gray-600 text-sm mb-2">Tijeras de acero inoxidable para cortes precisos</p>
              <div class="flex justify-between items-center">
                <span class="text-2xl font-bold text-barber-blue">$89.99</span>
                <span class="text-sm text-gray-500">Disponible</span>
              </div>
            </div>
            <div class="flex gap-2">
              <input type="number" min="1" max="10" value="1" class="w-16 px-2 py-1 border border-gray-300 rounded text-center font-monasans">
              <button class="flex-1 bg-barber-blue text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-monasans">
                Agregar al Carrito
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Shopping Cart Summary -->
      <div class="mt-8 bg-white rounded-xl shadow-lg p-6">
        <h3 class="text-xl font-monasans font-bold text-gray-800 mb-4">🛒 Carrito de Compras</h3>
        <div class="space-y-3">
          <div class="flex justify-between items-center p-3 bg-barber-gray rounded-lg">
            <span class="font-monasans">Shampoo Profesional x2</span>
            <span class="font-bold text-barber-blue">$31.98</span>
          </div>
          <div class="flex justify-between items-center p-3 bg-barber-gray rounded-lg">
            <span class="font-monasans">Pomada Clásica x1</span>
            <span class="font-bold text-barber-blue">$12.50</span>
          </div>
          <div class="border-t pt-3">
            <div class="flex justify-between items-center">
              <span class="text-lg font-monasans font-bold">Total:</span>
              <span class="text-2xl font-bold text-barber-red">$44.48</span>
            </div>
          </div>
        </div>
        <div class="mt-6 flex gap-4">
          <button class="flex-1 bg-gradient-to-r from-barber-blue to-barber-red text-white px-6 py-3 rounded-lg font-monasans font-semibold hover:shadow-lg transition-all duration-300">
            💳 Proceder al Pago
          </button>
          <button class="flex-1 bg-gray-500 text-white px-6 py-3 rounded-lg font-monasans font-semibold hover:bg-gray-600 transition-colors">
            🗑️ Limpiar Carrito
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// Lógica para cargar productos y manejar carrito
</script>
