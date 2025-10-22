<template>
  <div class="dashboard-layout">
    <Sidebar />
    <div class="main-content">
      <header class="header">
        <h1>Bienvenido, Usuario</h1>
        <button @click="logout">Cerrar Sesión</button>
      </header>
      <main>
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
import Sidebar from '@/components/sideBar.vue'; // Ajusta la ruta

const router = useRouter();

const logout = () => {
  localStorage.removeItem('userRole'); 
  router.push('/login');
};
</script>

<style scoped>
.dashboard-layout {
  display: flex;
  height: 100vh;
}

button.hover {
  cursor: pointer;
  background-color: #999;
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.header {
  background: #f0f0f0;
  padding: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

main {
  padding: 2rem;
  overflow-y: auto;
}
</style>