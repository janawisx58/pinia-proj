<script setup>

</script>

<template> 

<div class="app">
   <nav>
        <RouterLink to="/">Home</RouterLink> |
        <RouterLink to="/about">About</RouterLink>
      </nav>

  <RouterView />
  <h3>Made by: Little coder Janawi </h3>
</div>
</template> 

<style scoped>
.app {
  text-align: center;
} 
/* الخلفية العامة والخطوط */
body {
  background-color: #fff5f7;
  color: #5a4b51;
  font-family: 'Poppins', sans-serif;
  margin: 0;
  padding: 20px;
}

/* الهيدر والتنقل RouterLink */
nav {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-bottom: 30px;
}

nav a {
  text-decoration: none;
  color: #d88099;
  font-weight: bold;
  font-size: 1.2rem;
  padding: 8px 16px;
  border-radius: 20px;
  transition: all 0.3s ease-in-out;
}

nav a:hover, nav a.router-link-active {
  background-color: #ffe4e9;
  color: #ff6b8b;
  transform: translateY(-3px);
  box-shadow: 0 4px 12px rgba(255, 182, 193, 0.4);
}

/* انيميشن التنقل بين الصفحات RouterView */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1), transform 0.4s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(15px) scale(0.98);
} 

</style>