<template>
  <div class="auth-container">
    <h2>Corte Control</h2>
    <form @submit.prevent="handleLogin">
      <input
        v-model="email"
        type="email"
        placeholder="Email"
        required
        class="auth-input"
      />
      <input
        v-model="password"
        type="password"
        placeholder="Contraseña"
        required
        class="auth-input"
      />
      
      <!-- Selector de Rol -->
      <select v-model="selectedRole" class="auth-input" required>
        <option value="">Selecciona tu rol</option>
        <option value="user">Usuario</option>
        <option value="admin">Administrador</option>
      </select>
      
      <button type="submit" class="auth-button">Ingresar</button>
    </form>
    <p class="auth-link">
      ¿No tienes cuenta? <router-link to="/signup">Regístrate aquí</router-link>
    </p>
    
    <!-- Alertas -->
    <transition name="slide-fade">
      <div v-if="showAlert" :class="['alert', alertType]">
        <div class="alert-content">
          <span class="alert-icon">{{ alertIcon }}</span>
          <span class="alert-message">{{ alertMessage }}</span>
          <button @click="showAlert = false" class="alert-close">×</button>
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
export default {
  name: 'UserLogin',
  data() {
    return {
      email: '',
      password: '',
      selectedRole: '', // Sin rol por defecto
      showAlert: false,
      alertType: '', // 'success' o 'error'
      alertMessage: '',
      alertIcon: ''
    }
  },
  methods: {
    handleLogin() {
      // Temporal: simular con localStorage (reemplazar con backend)
      const users = JSON.parse(localStorage.getItem('users')) || []
      const user = users.find(u => u.email === this.email && u.password === this.password)

      if (!user) {
        this.showAlertMessage('error', 'Credenciales inválidas. Intente nuevamente!')
        return
      }

      // Validar que el rol seleccionado coincida con el rol del usuario
      if (user.role !== this.selectedRole) {
        const roleText = this.selectedRole === 'admin' ? 'Administrador' : 'Usuario'
        const userRoleText = user.role === 'admin' ? 'Administrador' : 'Usuario'
        this.showAlertMessage('error', `Rol incorrecto.Registraste como ${userRoleText}, pero seleccionaste ${roleText}.`)
        return
      }

      // Login exitoso
      this.showAlertMessage('success', '¡Inicio de sesión exitoso! ✓')
      localStorage.setItem('user', JSON.stringify(user))
      
        setTimeout(() => {
          if (user.role === 'admin') {
            this.$router.push('/admin/dashboard')
          } else {
            this.$router.push('/user/servicios')
          }
        }, 1500)
    },
    
    showAlertMessage(type, message, icon) {
      this.alertType = type
      this.alertMessage = message
      this.alertIcon = icon
      this.showAlert = true
      
      if (type === 'error') {
        setTimeout(() => {
          this.showAlert = false
        }, 4000)
      }
    }
  }
}
</script>

<style scoped>
.auth-container {
  max-width: 400px;
  margin: 100px auto;
  padding: 20px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  border-left: 8px solid #C62828; 
  border-right: 8px solid #0D47A1; 
  position: relative;
}

h2 {
  font-family: 'Oswald', sans-serif;
  color: #0D47A1;
  margin-bottom: 20px;
  text-align: center;
  font-size: 1.8rem;
}

.auth-input {
  width: 100%;
  padding: 12px;
  margin: 10px 0;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 16px;
  transition: border-color 0.3s;
}

.auth-input:focus {
  border-color: #0D47A1;
  outline: none;
}

.auth-button {
  width: 100%;
  padding: 12px;
  background: #C62828;
  color: #fff;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  cursor: pointer;
  margin-top: 10px;
  transition: background 0.3s;
  box-shadow: 0 3px 6px rgba(0,0,0,0.1);
}

.auth-button:hover {
  background: #0D47A1; 
}

.auth-link {
  margin-top: 20px;
  color: #666;
  text-align: center;
  font-size: 14px;
}

.auth-link a {
  color: #0D47A1;
  text-decoration: none;
  font-weight: bold;
}

.auth-link a:hover {
  text-decoration: underline;
}


.alert {
  position: fixed;
  top: 20px;
  right: 20px;
  min-width: 300px;
  padding: 16px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  z-index: 1000;
  border-left: 4px solid;
}

.alert.success {
  background: #d4edda;
  border-color: #28a745;
  color: #155724;
}

.alert.error {
  background: #f8d7da;
  border-color: #dc3545;
  color: #721c24;
}

.alert-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.alert-icon {
  font-weight: bold;
  margin-right: 12px;
  font-size: 18px;
}

.alert-message {
  flex: 1;
  font-weight: 500;
}

.alert-close {
  background: none;
  border: none;
  font-size: 20px;
  cursor: pointer;
  padding: 0;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: background-color 0.3s;
}

.alert-close:hover {
  background-color: rgba(0,0,0,0.1);
}

/*Animar*/
.slide-fade-enter-active {
  transition: all 0.3s ease-out;
}

.slide-fade-leave-active {
  transition: all 0.3s cubic-bezier(1, 0.5, 0.8, 1);
}

.slide-fade-enter-from {
  transform: translateX(100px);
  opacity: 0;
}

.slide-fade-leave-to {
  transform: translateX(100px);
  opacity: 0;
}
</style>