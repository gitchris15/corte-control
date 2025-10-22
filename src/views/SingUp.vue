<template>
  <div class="barber-container">
    <h2 class="barber-title">Registrarse</h2>
    <form @submit.prevent="handleSignup">
      <input v-model="email" type="email" placeholder="Email" required class="barber-input"/>
      <input v-model="password" type="password" placeholder="Contraseña" required class="barber-input"/>
      <input v-model="username" type="text" placeholder="Nombre de usuario" required class="barber-input"/>
      <select v-model="role" class="barber-input" required>
        <option value="">Selecciona un rol</option>
        <option value="user">Usuario</option>
        <option value="admin">Administrador</option>
      </select>
      <button type="submit" class="barber-button">Crear Cuenta</button>
    </form>
    <p class="barber-link">
      ¿Ya tienes cuenta? <router-link to="/login">Inicia sesión aquí</router-link>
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
  name: 'AppSignup',
  data() {
    return {
      email: '',
      password: '',
      username: '',
      role: '',
      showAlert: false,
      alertType: '', // 'success' o 'error'
      alertMessage: '',
      alertIcon: ''
    }
  },
  methods: {
    handleSignup() {
      // Temporal: simular con localStorage (reemplazar con backend)
      const users = JSON.parse(localStorage.getItem('users')) || []
      const existingUser = users.find(u => u.email === this.email)

      if (existingUser) {
        this.showAlertMessage('error', 'Este email ya está registrado!')
      } else if (!this.role || (this.role !== 'user' && this.role !== 'admin')) {
        this.showAlertMessage('error', 'Selecciona un rol válido', '!')
      } else {
        const newUser = {
          email: this.email,
          password: this.password,
          username: this.username,
          role: this.role
        }
        users.push(newUser)
        localStorage.setItem('users', JSON.stringify(users))
        
        this.showAlertMessage('success', 'Cuenta creada exitosamente. ✓')
        
        setTimeout(() => {
          this.$router.push('/login')
        }, 2000)
      }
    },
    
    showAlertMessage(type, message, icon) {
      this.alertType = type
      this.alertMessage = message
      this.alertIcon = icon
      this.showAlert = true
      
      // Auto-ocultar después de 4 segundos (errores)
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
.barber-container {
  max-width: 400px;
  margin: 50px auto;
  padding: 20px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  position: relative;
}

.barber-title {
  color: #0D47A1;
  text-align: center;
  margin-bottom: 20px;
  font-size: 1.8rem;
}

.barber-input {
  width: 100%;
  padding: 12px;
  margin: 10px 0;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 16px;
  transition: border-color 0.3s;
}

.barber-input:focus {
  border-color: #0D47A1;
  outline: none;
}

.barber-button {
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
}

.barber-button:hover {
  background: #0D47A1;
}

.barber-link {
  margin-top: 20px;
  text-align: center;
  font-size: 14px;
}

.barber-link a {
  color: #0D47A1;
  text-decoration: none;
  font-weight: bold;
}

.barber-link a:hover {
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

/* Animaciones */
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