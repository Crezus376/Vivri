<template>
  <!-- **PARTIE STATIQUE** : Section hero -->
  <section class="hero">
    <div class="hero-content">
      <div class="hero-text">
        <h1>Bienvenue chez VivriShop</h1>
        <p>Des produits locaux frais à portée de clic !</p>
        <p class="hero-subtitle">
          Découvrez notre sélection de céréales, tubercules, légumes et fruits 
          directement de nos producteurs locaux.
        </p>
        <router-link to="/produits" class="cta-button">
          Découvrir nos produits
        </router-link>
      </div>
      <div class="hero-image">
        <img src="/hero.jpg" alt="Produits vivriers locaux" />
      </div>
    </div>
  </section>

  <!-- **PARTIE STATIQUE** : Section caractéristiques -->
  <section class="features">
    <div class="container">
      <h2>Pourquoi choisir VivriShop ?</h2>
      <div class="features-grid">
        <div class="feature-card">
          <div class="feature-icon">🌱</div>
          <h3>Produits Locaux</h3>
          <p>Directement de nos producteurs locaux pour une fraîcheur garantie</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">🚚</div>
          <h3>Livraison Rapide</h3>
          <p>Commandez aujourd'hui, recevez demain à votre domicile</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">💰</div>
          <h3>Prix Équitables</h3>
          <p>Des prix justes pour vous et nos producteurs partenaires</p>
        </div>
      </div>
    </div>
  </section>

  <!-- **PARTIE DYNAMIQUE** : Produits populaires -->
  <section class="popular-products">
    <div class="container">
      <h2>Nos produits populaires</h2>
      <div v-if="loading" class="loading">
        <p>Chargement des produits...</p>
      </div>
      <div v-else-if="error" class="error">
        <p>{{ error }}</p>
      </div>
      <div v-else class="products-grid">
        <div 
          v-for="product in featuredProducts" 
          :key="product.id" 
          class="product-preview"
        >
          <h4>{{ product.nom }}</h4>
          <p class="product-price">{{ product.prix }} FCFA</p>
          <p class="product-category">{{ product.categorie }}</p>
        </div>
      </div>
      <router-link to="/produits" class="view-all-button">
        Voir tous les produits →
      </router-link>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
// ✨ CHANGEMENT : Import des données mockées au lieu de l'API
import { fetchProducts } from '../data/mockData'

// **PARTIE DYNAMIQUE** : État des données
const featuredProducts = ref([])
const loading = ref(true)
const error = ref(null)

// **PARTIE DYNAMIQUE** : Fonction pour récupérer les produits populaires
const fetchFeaturedProducts = async () => {
  try {
    loading.value = true
    // ✨ CHANGEMENT : Utilisation des données mockées
    const data = await fetchProducts()
    // Prendre seulement les 3 premiers produits pour l'aperçu
    featuredProducts.value = data.slice(0, 3)
  } catch (err) {
    error.value = err.message
    console.error('Erreur:', err)
  } finally {
    loading.value = false
  }
}

// **PARTIE DYNAMIQUE** : Charger les données au montage du composant
onMounted(() => {
  fetchFeaturedProducts()
})
</script>

<style scoped>
/* **PARTIE STATIQUE** : Styles de base */
.hero {
  background: linear-gradient(135deg, #97c93d 0%, #4a7c59 100%);
  color: white;
  padding: 4rem 2rem;
}

.hero-content {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: center;
}

.hero-text h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
  line-height: 1.2;
}

.hero-text p {
  font-size: 1.2rem;
  margin-bottom: 1rem;
  opacity: 0.9;
}

.hero-subtitle {
  font-size: 1rem !important;
  line-height: 1.6;
}

.cta-button {
  display: inline-block;
  background: white;
  color: #2c5f2d;
  padding: 1rem 2rem;
  text-decoration: none;
  border-radius: 8px;
  font-weight: bold;
  margin-top: 1rem;
  transition: transform 0.3s, box-shadow 0.3s;
}

.cta-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
}

.hero-image img {
  width: 100%;
  height: 300px;
  object-fit: cover;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(0,0,0,0.2);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.features {
  padding: 4rem 0;
  background: #f8f9fa;
}

.features h2 {
  text-align: center;
  color: #2c5f2d;
  margin-bottom: 3rem;
  font-size: 2.5rem;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.feature-card {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  transition: transform 0.3s;
}

.feature-card:hover {
  transform: translateY(-4px);
}

.feature-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.feature-card h3 {
  color: #2c5f2d;
  margin-bottom: 1rem;
}

.popular-products {
  padding: 4rem 0;
}

.popular-products h2 {
  text-align: center;
  color: #2c5f2d;
  margin-bottom: 3rem;
  font-size: 2.5rem;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
}

.product-preview {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  text-align: center;
  border: 2px solid #e9ecef;
  transition: border-color 0.3s;
}

.product-preview:hover {
  border-color: #97c93d;
}

.product-preview h4 {
  color: #2c5f2d;
  margin-bottom: 0.5rem;
}

.product-price {
  font-size: 1.2rem;
  font-weight: bold;
  color: #97c93d;
  margin-bottom: 0.5rem;
}

.product-category {
  color: #666;
  font-size: 0.9rem;
}

.view-all-button {
  display: block;
  text-align: center;
  background: #2c5f2d;
  color: white;
  padding: 1rem 2rem;
  text-decoration: none;
  border-radius: 8px;
  max-width: 300px;
  margin: 2rem auto 0;
  transition: background-color 0.3s;
}

.view-all-button:hover {
  background: #97c93d;
}

.loading, .error {
  text-align: center;
  padding: 2rem;
  color: #666;
}

.error {
  color: #dc3545;
}

/* Responsive */
@media (max-width: 768px) {
  .hero-content {
    grid-template-columns: 1fr;
    text-align: center;
  }
  
  .hero-text h1 {
    font-size: 2rem;
  }
  
  .features-grid {
    grid-template-columns: 1fr;
  }
}
</style>