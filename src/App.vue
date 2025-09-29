<template>
  <div id="app">
    <!-- Navigation statique -->
    <nav class="navbar">
      <div class="nav-container">
        <router-link to="/" class="nav-logo">
          🌾 VivriShop
        </router-link>
        
        <div class="nav-links">
          <router-link to="/" class="nav-link">Accueil</router-link>
          <router-link to="/produits" class="nav-link">Produits</router-link>
          <router-link to="/checkout" class="nav-link cart-link">
            <!-- Partie dynamique : compteur du panier -->
            Panier ({{ cartCount }})
          </router-link>
        </div>
      </div>
    </nav>

    <!-- Zone de contenu dynamique -->
    <main class="main-content">
      <router-view />
    </main>

    <!-- Footer statique -->
    <footer class="footer">
      <p>&copy; 2024 VivriShop - Produits vivriers locaux</p>
    </footer>
  </div>
</template>

<script setup>
import { ref, provide, computed } from 'vue'

// **PARTIE DYNAMIQUE** : Gestion du panier global
const cart = ref([])

// Fonction pour ajouter un produit au panier
const addToCart = (product) => {
  const existingItem = cart.value.find(item => item.id === product.id)
  if (existingItem) {
    existingItem.quantity += 1
  } else {
    cart.value.push({ ...product, quantity: 1 })
  }
}

// Fonction pour supprimer un produit du panier
const removeFromCart = (productId) => {
  const index = cart.value.findIndex(item => item.id === productId)
  if (index > -1) {
    cart.value.splice(index, 1)
  }
}

// Compteur total d'articles dans le panier
const cartCount = computed(() => {
  return cart.value.reduce((total, item) => total + item.quantity, 0)
})

// Total du panier
const cartTotal = computed(() => {
  return cart.value.reduce((total, item) => total + (item.prix * item.quantity), 0)
})

// Fournir les fonctions du panier à tous les composants enfants
provide('cart', cart)
provide('addToCart', addToCart)
provide('removeFromCart', removeFromCart)
provide('cartTotal', cartTotal)
</script>

<style scoped>
/* **PARTIE STATIQUE** : Styles de base */
.navbar {
  background: #2c5f2d;
  color: white;
  padding: 1rem 0;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 2rem;
}

.nav-logo {
  font-size: 1.5rem;
  font-weight: bold;
  text-decoration: none;
  color: white;
}

.nav-links {
  display: flex;
  gap: 2rem;
}

.nav-link {
  color: white;
  text-decoration: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  transition: background-color 0.3s;
}

.nav-link:hover,
.nav-link.router-link-active {
  background-color: rgba(255,255,255,0.2);
}

.cart-link {
  background-color: #4a7c59;
  font-weight: bold;
}

.main-content {
  min-height: calc(100vh - 120px);
  padding: 2rem 0;
}

.footer {
  background: #2c5f2d;
  color: white;
  text-align: center;
  padding: 1rem;
  margin-top: auto;
}
</style>