<template>
  <div class="min-h-screen bg-barber-gray">
    <!-- Header Section -->
    <div class="bg-gradient-to-r from-barber-blue to-barber-red text-white py-8">
      <div class="container mx-auto px-4">
        <h1 class="text-4xl font-monasans font-bold mb-2">📦 Gestión de Inventario</h1>
        <p class="text-lg opacity-90">Administra el stock de productos de tu barbería</p>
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
              <p class="text-2xl font-bold text-barber-blue">{{ totalProducts }}</p>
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
              <p class="text-2xl font-bold text-green-600">{{ inStockProducts }}</p>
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
              <p class="text-2xl font-bold text-yellow-600">{{ lowStockProducts }}</p>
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
              <p class="text-2xl font-bold text-red-600">{{ outOfStockProducts }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Add Product Button -->
      <div class="mb-6">
        <button @click="showAddModal = true" class="bg-gradient-to-r from-barber-blue to-barber-red text-white px-6 py-3 rounded-lg font-monasans font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105">
          + Agregar Nuevo Producto
        </button>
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
              <tr v-for="product in products" :key="product.id" class="hover:bg-gray-50 transition-colors">
                <td class="px-6 py-4">
                  <div class="flex items-center">
                    <div class="w-12 h-12 bg-gradient-to-br from-barber-blue to-barber-red rounded-lg flex items-center justify-center text-white font-bold">
                      {{ product.name.charAt(0).toUpperCase() }}
                    </div>
                    <div class="ml-4">
                      <div class="font-semibold text-gray-900">{{ product.name }}</div>
                      <div class="text-sm text-gray-500">Código: {{ product.code }}</div>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4 text-gray-900">{{ product.category }}</td>
                <td class="px-6 py-4">
                  <span class="text-lg font-semibold" :class="getStockColor(product.stock)">{{ product.stock }}</span>
                  <span class="text-sm text-gray-500 ml-1">unidades</span>
                </td>
                <td class="px-6 py-4 text-gray-900 font-semibold">${{ product.price }}</td>
                <td class="px-6 py-4">
                  <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium" :class="getStatusClass(product.stock)">
                    {{ getStatusText(product.stock) }}
                  </span>
                </td>
                <td class="px-6 py-4">
                  <div class="flex space-x-2">
                    <button @click="editProduct(product)" class="text-barber-blue hover:text-blue-700 font-medium">Editar</button>
                    <button @click="deleteProduct(product.id)" class="text-red-600 hover:text-red-700 font-medium">Eliminar</button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Add/Edit Product Modal -->
    <div v-if="showAddModal || showEditModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white rounded-xl shadow-2xl p-6 w-full max-w-md mx-4">
        <h3 class="text-2xl font-monasans font-bold text-gray-800 mb-6">
          {{ showAddModal ? 'Agregar Producto' : 'Editar Producto' }}
        </h3>
        
        <form @submit.prevent="saveProduct" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Nombre del Producto</label>
            <input 
              v-model="currentProduct.name" 
              type="text" 
              required 
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-barber-blue focus:border-transparent font-monasans"
              placeholder="Ej: Shampoo Profesional"
            />
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Código</label>
            <input 
              v-model="currentProduct.code" 
              type="text" 
              required 
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-barber-blue focus:border-transparent font-monasans"
              placeholder="Ej: SH001"
            />
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Categoría</label>
            <select 
              v-model="currentProduct.category" 
              required 
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-barber-blue focus:border-transparent font-monasans"
            >
              <option value="">Seleccionar categoría</option>
              <option value="Cuidado Capilar">Cuidado Capilar</option>
              <option value="Estilizado">Estilizado</option>
              <option value="Herramientas">Herramientas</option>
              <option value="Accesorios">Accesorios</option>
            </select>
          </div>
          
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Stock</label>
              <input 
                v-model.number="currentProduct.stock" 
                type="number" 
                min="0" 
                required 
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-barber-blue focus:border-transparent font-monasans"
              />
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Precio</label>
              <input 
                v-model.number="currentProduct.price" 
                type="number" 
                min="0" 
                step="0.01" 
                required 
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-barber-blue focus:border-transparent font-monasans"
              />
            </div>
          </div>
          
          <div class="flex gap-4 pt-4">
            <button 
              type="submit" 
              class="flex-1 bg-gradient-to-r from-barber-blue to-barber-red text-white px-6 py-3 rounded-lg font-monasans font-semibold hover:shadow-lg transition-all duration-300"
            >
              {{ showAddModal ? 'Agregar' : 'Guardar' }}
            </button>
            <button 
              type="button" 
              @click="closeModal" 
              class="flex-1 bg-gray-500 text-white px-6 py-3 rounded-lg font-monasans font-semibold hover:bg-gray-600 transition-colors"
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';

// Estado reactivo
const products = ref([]);
const showAddModal = ref(false);
const showEditModal = ref(false);
const currentProduct = ref({
  id: null,
  name: '',
  code: '',
  category: '',
  stock: 0,
  price: 0
});

// Computed properties
const totalProducts = computed(() => products.value.length);
const inStockProducts = computed(() => products.value.filter(p => p.stock > 10).length);
const lowStockProducts = computed(() => products.value.filter(p => p.stock > 0 && p.stock <= 10).length);
const outOfStockProducts = computed(() => products.value.filter(p => p.stock === 0).length);

// Métodos
const getStockColor = (stock) => {
  if (stock === 0) return 'text-red-600';
  if (stock <= 10) return 'text-yellow-600';
  return 'text-green-600';
};

const getStatusClass = (stock) => {
  if (stock === 0) return 'bg-red-100 text-red-800';
  if (stock <= 10) return 'bg-yellow-100 text-yellow-800';
  return 'bg-green-100 text-green-800';
};

const getStatusText = (stock) => {
  if (stock === 0) return 'Agotado';
  if (stock <= 10) return 'Bajo Stock';
  return 'En Stock';
};

const editProduct = (product) => {
  currentProduct.value = { ...product };
  showEditModal.value = true;
};

const deleteProduct = (id) => {
  if (confirm('¿Estás seguro de que quieres eliminar este producto?')) {
    products.value = products.value.filter(p => p.id !== id);
    saveToLocalStorage();
  }
};

const saveProduct = () => {
  if (showAddModal.value) {
    const newProduct = {
      ...currentProduct.value,
      id: Date.now()
    };
    products.value.push(newProduct);
  } else {
    const index = products.value.findIndex(p => p.id === currentProduct.value.id);
    if (index !== -1) {
      products.value[index] = { ...currentProduct.value };
    }
  }
  
  saveToLocalStorage();
  closeModal();
};

const closeModal = () => {
  showAddModal.value = false;
  showEditModal.value = false;
  currentProduct.value = {
    id: null,
    name: '',
    code: '',
    category: '',
    stock: 0,
    price: 0
  };
};

const saveToLocalStorage = () => {
  localStorage.setItem('inventory', JSON.stringify(products.value));
};

const loadFromLocalStorage = () => {
  const saved = localStorage.getItem('inventory');
  if (saved) {
    products.value = JSON.parse(saved);
  } else {
    // Datos de ejemplo
    products.value = [
      {
        id: 1,
        name: 'Shampoo Profesional',
        code: 'SH001',
        category: 'Cuidado Capilar',
        stock: 45,
        price: 15.99
      },
      {
        id: 2,
        name: 'Pomada Clásica',
        code: 'PO002',
        category: 'Estilizado',
        stock: 3,
        price: 12.50
      },
      {
        id: 3,
        name: 'Tijeras Profesionales',
        code: 'TI003',
        category: 'Herramientas',
        stock: 0,
        price: 89.99
      }
    ];
    saveToLocalStorage();
  }
};

onMounted(() => {
  loadFromLocalStorage();
});
</script>
