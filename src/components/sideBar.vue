<template>
  <div class="sidebar-container">
    <!-- Mini lateral de acceso -->
    <div 
      class="sidebar-handle" 
      @click="toggleSidebar" 
      :class="{ 'handle-active': isOpen }"
    >
      <div class="handle-line"></div>
      <div class="handle-line"></div>
      <div class="handle-line"></div>
    </div>

    <!-- Sidebar -->
    <nav class="sidebar" :class="{ 'sidebar-collapsed': !isOpen }">
      <div class="sidebar-header">
        <h2 class="sidebar-title">Corte Control</h2>
        <p class="sidebar-subtitle">Barbería</p>
      </div>
      
      <ul class="sidebar-menu">
        <li>
          <router-link to="/user/servicios" title="Servicios" class="sidebar-link">
            <i class="icon">✂️</i> 
            <span class="link-text">Servicios</span>
          </router-link>
        </li>
        <li>
          <router-link to="/user/productos" title="Productos" class="sidebar-link">
            <i class="icon">🛒</i> 
            <span class="link-text">Productos</span>
          </router-link>
        </li>
        <li>
          <router-link to="/user/barberos" title="Barberos Activos" class="sidebar-link">
            <i class="icon">👥</i> 
            <span class="link-text">Barberos</span>
          </router-link>
        </li>
        <li>
          <router-link to="/user/perfil" title="Perfil" class="sidebar-link">
            <i class="icon">👤</i> 
            <span class="link-text">Mi Perfil</span>
          </router-link>
        </li>
      </ul>
    </nav>

    <!-- Overlay para móvil -->
    <div 
      v-if="isOpen" 
      @click="closeSidebar" 
      class="sidebar-overlay"
    ></div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const isOpen = ref(true);

const toggleSidebar = () => {
  isOpen.value = !isOpen.value;
};

const closeSidebar = () => {
  isOpen.value = false;
};

const handleEscape = (e) => {
  if (e.key === 'Escape') closeSidebar();
};

const handleResize = () => {
  if (window.innerWidth < 768) isOpen.value = false;
};

onMounted(() => {
  document.addEventListener('keydown', handleEscape);
  window.addEventListener('resize', handleResize);
  if (window.innerWidth < 768) isOpen.value = false;
});

onUnmounted(() => {
  document.removeEventListener('keydown', handleEscape);
  window.removeEventListener('resize', handleResize);
});
</script>

<style scoped>
.sidebar-container {
  position: relative;
}

/* 🔹 Mini barra lateral (handle) */
.sidebar-handle {
  position: fixed;
  top: 50%;
  left: 0;
  transform: translateY(-50%);
  width: 14px;
  height: 80px;
  background: rgba(13, 71, 161, 0.85);
  border-radius: 0 6px 6px 0;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  z-index: 1002;
  transition: all 0.3s ease;
}

.sidebar-handle:hover {
  background: rgba(13, 71, 161, 1);
  width: 18px;
}

.handle-line {
  width: 6px;
  height: 2px;
  background: white;
  margin: 3px 0;
  border-radius: 1px;
  transition: all 0.3s ease;
}

.handle-active .handle-line:nth-child(1) {
  transform: rotate(45deg) translate(3px, 3px);
}
.handle-active .handle-line:nth-child(2) {
  opacity: 0;
}
.handle-active .handle-line:nth-child(3) {
  transform: rotate(-45deg) translate(4px, -4px);
}

/* Sidebar */
.sidebar {
  position: fixed;
  top: 0;
  left: 0;
  height: 100vh;
  width: 280px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-right: 1px solid rgba(13, 71, 161, 0.1);
  box-shadow: 4px 0 20px rgba(0, 0, 0, 0.1);
  z-index: 1000;
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  overflow-y: auto;
}

.sidebar-collapsed {
  transform: translateX(-100%);
}

/* Resto de estilos (idénticos a los tuyos) */
.sidebar-header {
  padding: 2rem 1.5rem 1rem;
  border-bottom: 1px solid rgba(13, 71, 161, 0.1);
  background: linear-gradient(135deg, rgba(13, 71, 161, 0.1), rgba(198, 40, 40, 0.1));
}

.sidebar-title {
  font-family: 'JetBrains Mono', monospace;
  font-size: 1.5rem;
  font-weight: 700;
  color: #0D47A1;
  margin: 0 0 0.25rem 0;
}

.sidebar-subtitle {
  font-size: 0.875rem;
  color: #666;
  margin: 0;
  font-weight: 500;
}

.sidebar-menu {
  list-style: none;
  padding: 1rem 0;
  margin: 0;
}

.sidebar-link {
  display: flex;
  align-items: center;
  padding: 1rem 1.5rem;
  color: #374151;
  text-decoration: none;
  font-family: 'JetBrains Mono', monospace;
  font-weight: 500;
  transition: all 0.3s ease;
  border-left: 3px solid transparent;
}

.sidebar-link:hover {
  background: rgba(13, 71, 161, 0.08);
  color: #0D47A1;
  border-left-color: rgba(13, 71, 161, 0.3);
}

.sidebar-link.router-link-active {
  background: linear-gradient(135deg, rgba(13, 71, 161, 0.1), rgba(198, 40, 40, 0.1));
  color: #0D47A1;
  border-left-color: #0D47A1;
}

.icon {
  margin-right: 1rem;
  font-size: 1.25rem;
}

.sidebar-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  z-index: 999;
}

@media (max-width: 768px) {
  .sidebar {
    width: 100vw;
    max-width: 320px;
  }
}
</style>
