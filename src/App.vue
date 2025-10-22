<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  background: linear-gradient(135deg, #C62828 0%, #0D47A1 100%);
  min-height: 100vh;
  font-family: 'Oswald', sans-serif;
}


#app {
  min-height: 100vh;
}
</style>