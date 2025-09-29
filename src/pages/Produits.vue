<template>
  <div class="produits-page">
    <div class="container">
      <!-- **PARTIE STATIQUE** : En-tête de la page -->
      <header class="page-header">
        <h1>Nos Produits Vivriers</h1>
        <p>Découvrez notre sélection de produits frais et locaux</p>
      </header>

      <!-- **PARTIE DYNAMIQUE** : Filtres par catégorie -->
      <div class="filters-section">
        <h3>Filtrer par catégorie :</h3>
        <div class="category-filters">
          <button 
            @click="selectedCategory = ''" 
            :class="{ active: selectedCategory === '' }"
            class="filter-btn"
          >
            Tous les produits
          </button>
          <button 
            v-for="category in categories" 
            :key="category"
            @click="selectedCategory = category"
            :class="{ active: selectedCategory === category }"
            class="filter-btn"
          >
            {{ category }}
          </button>
        </div>
      </div>

      <!-- **PARTIE DYNAMIQUE** : État de chargement et erreurs -->
      <div v-if="loading" class="loading">
        <p>🔄 Chargement des produits...</p>
      </div>
 
      <div v-else-if="error" class="error">
        <p>❌ {{ error }}</p>
        <button @click="fetchProductsData" class="retry-btn">Réessayer</button>
      </div>

      <!-- **PARTIE DYNAMIQUE** : Liste des produits filtrés -->
      <div v-else class="products-section">
        <div class="products-info">
          <p>{{ filteredProducts.length }} produit(s) trouvé(s)</p>
        </div>
        
        <div class="products-grid">
          <ProductCard 
            v-for="product in filteredProducts" 
            :key="product.id"
            :product="product"
            @add-to-cart="handleAddToCart"
          />
        </div>

        <!-- Message si aucun produit trouvé -->
        <div v-if="filteredProducts.length === 0" class="no-products">
          <p>Aucun produit trouvé dans cette catégorie.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, inject } from 'vue'
import ProductCard from '../components/ProductCard.vue'
// ✨ CHANGEMENT : Import des données mockées
import { fetchProducts } from '../data/mockData'

// **PARTIE DYNAMIQUE** : Injection des fonctions du panier depuis App.vue
const addToCart = inject('addToCart')

// **PARTIE DYNAMIQUE** : États réactifs
const products = ref([])
const loading = ref(true)
const error = ref(null)
const selectedCategory = ref('')

// **PARTIE DYNAMIQUE** : Calcul des catégories uniques
const categories = computed(() => {
  const uniqueCategories = [...new Set(products.value.map(p => p.categorie))]
  return uniqueCategories.sort()
})

// **PARTIE DYNAMIQUE** : Filtrage des produits par catégorie
const filteredProducts = computed(() => {
  if (!selectedCategory.value) {
    return products.value
  }
  return products.value.filter(product => product.categorie === selectedCategory.value)
})

// **PARTIE DYNAMIQUE** : Fonction pour récupérer les produits depuis les données mockées
const fetchProductsData = async () => {
  try {
    loading.value = true
    error.value = null
    
    // ✨ CHANGEMENT : Utilisation des données mockées au lieu de l'API
    const data = await fetchProducts()
    products.value = data
    
  } catch (err) {
    error.value = `Erreur lors du chargement: ${err.message}`
    console.error('Erreur fetch:', err)
  } finally {
    loading.value = false
  }
}

// **PARTIE DYNAMIQUE** : Gestionnaire d'ajout au panier
const handleAddToCart = (product) => {
  addToCart(product)
  // Optionnel: afficher une notification
  console.log(`${product.nom} ajouté au panier`)
}

// **PARTIE DYNAMIQUE** : Charger les produits au montage
onMounted(() => {
  fetchProductsData()
})
</script>

<style scoped>
/* **PARTIE STATIQUE** : Styles de base */
.produits-page {
  min-height: 100vh;
  background: #f8f9fa;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.page-header {
  text-align: center;
  margin-bottom: 3rem;
}

.page-header h1 {
  color: #2c5f2d;
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.page-header p {
  color: #666;
  font-size: 1.1rem;
}

.filters-section {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  margin-bottom: 2rem;
}

.filters-section h3 {
  color: #2c5f2d;
  margin-bottom: 1rem;
}

.category-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.filter-btn {
  padding: 0.75rem 1.5rem;
  border: 2px solid #e9ecef;
  background: white;
  color: #495057;
  border-radius: 25px;
  cursor: pointer;
  transition: all 0.3s;
  font-weight: 500;
}

.filter-btn:hover {
  border-color: #97c93d;
  color: #2c5f2d;
}

.filter-btn.active {
  background: #97c93d;
  border-color: #97c93d;
  color: white;
}

.products-section {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.products-info {
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #e9ecef;
}

.products-info p {
  color: #666;
  font-size: 1rem;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
}

.loading, .error {
  text-align: center;
  padding: 3rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.loading p {
  color: #2c5f2d;
  font-size: 1.2rem;
}

.error p {
  color: #dc3545;
  font-size: 1.1rem;
  margin-bottom: 1rem;
}

.retry-btn {
  background: #2c5f2d;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.3s;
}

.retry-btn:hover {
  background: #97c93d;
}

.no-products {
  text-align: center;
  padding: 3rem;
  color: #666;
}

.no-products p {
  font-size: 1.1rem;
}

/* Responsive */
@media (max-width: 768px) {
  .container {
    padding: 1rem;
  }
  
  .page-header h1 {
    font-size: 2rem;
  }
  
  .category-filters {
    justify-content: center;
  }
  
  .filter-btn {
    padding: 0.5rem 1rem;
    font-size: 0.9rem;
  }
  
  .products-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
}
</style>