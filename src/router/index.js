// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router';

import LoginVist from '@/views/Login.vue';
import SignUp from '@/views/SingUp.vue';
// VISTAS PARA USUARIOS
import UserVista from '@/views/user/UserVista.vue';
import ProductosVist from '@/views/user/productosVist.vue';
import ServiciosVist from '@/views/user/serviciosVist.vue';
import BarberosVist from '@/views/user/barberosVist.vue';
import PerfilVist from '@/views/user/perfilVist.vue';
// VISTAS PARA ADMINISTRADORES
import AdminVista from '@/views/admin/AdminVista.vue';
import InventarioAdmin from '@/views/admin/inventarioAdmin.vue';
import InventarioCompleto from '@/views/admin/inventarioCompleto.vue';
import ClientesAdmin from '@/views/admin/clientesAdmin.vue';

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: LoginVist },
  { path: '/signup', component: SignUp },

  {
    path: '/user',
    component: UserVista,
    children: [
      { path: '', redirect: 'servicios' },  // Redirección por defecto
      { path: 'servicios', component: ServiciosVist },
      { path: 'productos', component: ProductosVist },
      { path: 'barberos', component: BarberosVist },
      { path: 'perfil', component: PerfilVist },
    ]
  },

  {
    path: '/admin',
    component: AdminVista,
    children: [
      { path: '', redirect: 'dashboard' },  // Redirección por defecto
      { path: 'dashboard', component: AdminVista },  // Dashboard de admin
      { path: 'inventario', component: InventarioAdmin },
      { path: 'inventario-completo', component: InventarioCompleto },
      { path: 'clientes', component: ClientesAdmin },
    ]
  },

  // Ruta 404
  { path: '/:pathMatch(.*)*', redirect: '/login' }
];

const router = createRouter({
  history: createWebHistory(),  
  routes
});

//proteccion de rutas
router.beforeEach((to, from, next) => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const userRole = user.role;
  
  // Permitir acceso a login y signup siempre
  if (to.path === '/login' || to.path === '/signup') {
    next();
    return;
  }
  
  // Si está intentando acceder a rutas de usuario
  if (to.path.startsWith('/user')) {
    if (!userRole || userRole !== 'user') {
      next('/login');
      return;
    }
    // Si no hay ruta específica, redirigir a servicios
    if (to.path === '/user') {
      next('/user/servicios');
      return;
    }
  }
  
  // Si está intentando acceder a rutas de admin
  if (to.path.startsWith('/admin')) {
    if (!userRole || userRole !== 'admin') {
      next('/login');
      return;
    }
    // Si no hay ruta específica, redirigir al dashboard de admin
    if (to.path === '/admin') {
      next('/admin/dashboard');
      return;
    }
  }
  
  next();
});

export default router;
