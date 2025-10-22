<template>
  <div class="min-h-screen bg-barber-gray">
    <!-- Header Section -->
    <div class="bg-gradient-to-r from-barber-blue to-barber-red text-white py-8">
      <div class="container mx-auto px-4">
        <h1 class="text-4xl font-monasans font-bold mb-2">👤 Mi Perfil</h1>
        <p class="text-lg opacity-90">Gestiona tu información personal y preferencias</p>
      </div>
    </div>

    <!-- Content Section -->
    <div class="container mx-auto px-4 py-8">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Profile Card -->
        <div class="lg:col-span-1">
          <div class="bg-white rounded-xl shadow-lg p-6 text-center">
            <div class="w-32 h-32 bg-gradient-to-br from-barber-blue to-barber-red rounded-full flex items-center justify-center text-white text-4xl font-bold mx-auto mb-4">
              {{ profile.name.charAt(0).toUpperCase() }}
            </div>
            <h2 class="text-2xl font-monasans font-bold text-gray-800 mb-2">{{ profile.name || 'Usuario' }}</h2>
            <p class="text-gray-600 mb-4">{{ profile.email || 'usuario@email.com' }}</p>
            <div class="bg-barber-gray rounded-lg p-4">
              <div class="flex justify-between items-center mb-2">
                <span class="text-sm font-medium text-gray-600">Miembro desde</span>
                <span class="text-sm font-semibold text-barber-blue">Agosto 2025</span>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-sm font-medium text-gray-600">Rol</span>
                <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-barber-blue text-white">
                  Usuario
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Profile Form -->
        <div class="lg:col-span-2">
          <div class="bg-white rounded-xl shadow-lg p-6">
            <h3 class="text-2xl font-monasans font-bold text-gray-800 mb-6">Información Personal</h3>
            
            <form @submit.prevent="updateProfile" class="space-y-6">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Nombre Completo</label>
                  <input 
                    v-model="profile.name" 
                    type="text" 
                    required 
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-barber-blue focus:border-transparent font-monasans"
                    placeholder="Tu nombre completo"
                  />
                </div>
                
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input 
                    v-model="profile.email" 
                    type="email" 
                    required 
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-barber-blue focus:border-transparent font-monasans"
                    placeholder="tu@email.com"
                  />
                </div>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Teléfono</label>
                  <input 
                    v-model="profile.phone" 
                    type="tel" 
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-barber-blue focus:border-transparent font-monasans"
                    placeholder="+505 XXXXXXXX"
                  />
                </div>
                
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Dirección</label>
                  <input 
                    v-model="profile.address" 
                    type="text" 
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-barber-blue focus:border-transparent font-monasans"
                    placeholder="Tu dirección"
                  />
                </div>
              </div>

              <!-- Preferences Section -->
              <div class="border-t pt-6">
                <h4 class="text-lg font-monasans font-semibold text-gray-800 mb-4">Preferencias</h4>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Barbero Preferido</label>
                    <select class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-barber-blue focus:border-transparent font-monasans">
                      <option>Seleccionar barbero</option>
                      <option>Juan Martínez</option>
                      <option>Alejandro López</option>
                      <option>Miguel Rodríguez</option>
                    </select>
                  </div>
                  
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Horario Preferido</label>
                    <select class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-barber-blue focus:border-transparent font-monasans">
                      <option>Mañana (9:00 - 12:00)</option>
                      <option>Tarde (12:00 - 17:00)</option>
                      <option>Noche (17:00 - 20:00)</option>
                    </select>
                  </div>
                </div>
              </div>

              <!-- Action Buttons -->
              <div class="flex flex-col sm:flex-row gap-4 pt-6">
                <button 
                  type="submit" 
                  class="flex-1 bg-gradient-to-r from-barber-blue to-barber-red text-white px-6 py-3 rounded-lg font-monasans font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                >
                  💾 Guardar Cambios
                </button>
                <button 
                  type="button" 
                  class="flex-1 bg-gray-500 text-white px-6 py-3 rounded-lg font-monasans font-semibold hover:bg-gray-600 transition-colors"
                >
                  🔄 Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const profile = ref({
  name: '',
  email: '',
  phone: '',
  address: ''
});

onMounted(() => {
  // Carga datos del perfil desde localStorage o API
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  profile.value.name = user.username || user.name || '';
  profile.value.email = user.email || '';
  profile.value.phone = localStorage.getItem('userPhone') || '';
  profile.value.address = localStorage.getItem('userAddress') || '';
});

const updateProfile = () => {
  // Lógica para actualizar: guarda en localStorage o envía a API
  localStorage.setItem('userName', profile.value.name);
  localStorage.setItem('userEmail', profile.value.email);
  localStorage.setItem('userPhone', profile.value.phone);
  localStorage.setItem('userAddress', profile.value.address);
  
  // Mostrar notificación de éxito
  alert('✅ Perfil actualizado exitosamente');
};
</script>