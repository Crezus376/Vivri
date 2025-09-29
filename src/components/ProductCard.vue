<template>
  <!-- **PARTIE STATIQUE** : Structure de la carte produit -->
  <div class="product-card">
    <!-- Image statique générique pour tous les produits -->
    <div class="product-image">
      <img :src="getProductImage()" :alt="product.nom" />
      <div class="product-category-badge">{{ product.categorie }}</div>
    </div>
    
    <!-- **PARTIE DYNAMIQUE** : Informations du produit -->
    <div class="product-info">
      <h3 class="product-name">{{ product.nom }}</h3>
      <p class="product-price">{{ formatPrice(product.prix) }} FCFA</p>
      
      <!-- **PARTIE DYNAMIQUE** : Indicateur de stock -->
      <div class="stock-info">
        <span 
          class="stock-badge" 
          :class="getStockClass()"
        >
          {{ getStockText() }}
        </span>
        <span class="stock-quantity">{{ product.quantite }} disponible(s)</span>
      </div>
      
      <!-- **PARTIE DYNAMIQUE** : Actions -->
      <div class="product-actions">
        <button 
          @click="addToCart"
          :disabled="!isInStock"
          class="add-to-cart-btn"
          :class="{ disabled: !isInStock }"
        >
          {{ isInStock ? '🛒 Ajouter au panier' : '❌ Stock épuisé' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

// **PARTIE DYNAMIQUE** : Props reçues du composant parent
const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

// **PARTIE DYNAMIQUE** : Émission d'événements vers le parent
const emit = defineEmits(['add-to-cart'])

// **PARTIE DYNAMIQUE** : Calculs réactifs
const isInStock = computed(() => props.product.quantite > 0)

// **PARTIE DYNAMIQUE** : Fonction pour formater le prix
const formatPrice = (price) => {
  return new Intl.NumberFormat('fr-FR').format(price)
}

// **PARTIE STATIQUE** : Images génériques par catégorie
const getProductImage = () => {
  const categoryImages = {
    'Céréales': '/images/cereales.jpg',
    'Tubercules': '/images/tubercules.jpg',
    'Légumes': '/images/legumes.jpg',
    'Fruits': '/images/fruits.jpg'
  }
  
  // Retourne une image par défaut si la catégorie n'existe pas
  return categoryImages[props.product.categorie] || '/images/default-product.jpg'
}

// **PARTIE DYNAMIQUE** : Classe CSS selon le niveau de stock
const getStockClass = () => {
  if (props.product.quantite === 0) return 'out-of-stock'
  if (props.product.quantite <= 10) return 'low-stock'
  return 'in-stock'
}

// **PARTIE DYNAMIQUE** : Texte du statut de stock
const getStockText = () => {
  if (props.product.quantite === 0) return 'Rupture'
  if (props.product.quantite <= 10) return 'Stock faible'
  return 'En stock'
}

// **PARTIE DYNAMIQUE** : Gestionnaire d'ajout au panier
const addToCart = () => {
  if (isInStock.value) {
    emit('add-to-cart', props.product)
  }
}
</script>

<style scoped>
/* **PARTIE STATIQUE** : Styles de base de la carte */
.product-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  transition: all 0.3s ease;
  overflow: hidden;
  border: 2px solid transparent;
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0,0,0,0.15);
  border-color: #97c93d;
}

.product-image {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.product-card:hover .product-image img {
  transform: scale(1.05);
}

.product-category-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  background: rgba(44, 95, 45, 0.9);
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
}

.product-info {
  padding: 1.5rem;
}

.product-name {
  font-size: 1.3rem;
  font-weight: bold;
  color: #2c5f2d;
  margin-bottom: 0.75rem;
  line-height: 1.3;
}

.product-price {
  font-size: 1.4rem;
  font-weight: bold;
  color: #97c93d;
  margin-bottom: 1rem;
}

.stock-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  padding: 0.75rem;
  background: #f8f9fa;
  border-radius: 8px;
}

.stock-badge {
  padding: 0.25rem 0.75rem;
  border-radius: 15px;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
}

.stock-badge.in-stock {
  background: #d4edda;
  color: #155724;
}

.stock-badge.low-stock {
  background: #fff3cd;
  color: #856404;
}

.stock-badge.out-of-stock {
  background: #f8d7da;
  color: #721c24;
}

.stock-quantity {
  font-size: 0.9rem;
  color: #666;
}

.product-actions {
  text-align: center;
}

.add-to-cart-btn {
  width: 100%;
  padding: 1rem;
  background: linear-gradient(135deg, #97c93d 0%, #4a7c59 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.add-to-cart-btn:hover:not(.disabled) {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(151, 201, 61, 0.4);
}

.add-to-cart-btn.disabled {
  background: #6c757d;
  cursor: not-allowed;
  opacity: 0.6;
}

.add-to-cart-btn:active:not(.disabled) {
  transform: translateY(0);
}

/* Responsive */
@media (max-width: 768px) {
  .product-info {
    padding: 1rem;
  }
  
  .product-name {
    font-size: 1.1rem;
  }
  
  .product-price {
    font-size: 1.2rem;
  }
  
  .stock-info {
    flex-direction: column;
    gap: 0.5rem;
    align-items: flex-start;
  }
}
</style>