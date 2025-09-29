<template>
  <div class="checkout-page">
    <div class="container">
      <!-- **PARTIE STATIQUE** : En-tête -->
      <header class="page-header">
        <h1>🛒 Mon Panier</h1>
        <p>Vérifiez vos articles et finalisez votre commande</p>
      </header>

      <!-- **PARTIE DYNAMIQUE** : Contenu conditionnel selon l'état du panier -->
      <div v-if="cart.length === 0" class="empty-cart">
        <div class="empty-cart-content">
          <div class="empty-cart-icon">🛒</div>
          <h2>Votre panier est vide</h2>
          <p>Découvrez nos produits frais et locaux</p>
          <router-link to="/produits" class="shop-now-btn">
            🌾 Commencer mes achats
          </router-link>
        </div>
      </div>

      <div v-else class="checkout-content">
        <!-- **PARTIE DYNAMIQUE** : Liste des articles du panier -->
        <div class="cart-section">
          <h2>Articles dans votre panier ({{ cart.length }})</h2>
          
          <div class="cart-items">
            <div 
              v-for="item in cart" 
              :key="item.id" 
              class="cart-item"
            >
              <!-- **PARTIE STATIQUE** : Structure de l'article -->
              <div class="item-image">
                <img :src="getProductImage(item.categorie)" :alt="item.nom" />
              </div>
              
              <!-- **PARTIE DYNAMIQUE** : Informations de l'article -->
              <div class="item-details">
                <h4>{{ item.nom }}</h4>
                <p class="item-category">{{ item.categorie }}</p>
                <p class="item-price">{{ formatPrice(item.prix) }} FCFA</p>
              </div>
              
              <!-- **PARTIE DYNAMIQUE** : Contrôles de quantité -->
              <div class="item-controls">
                <div class="quantity-controls">
                  <button 
                    @click="decreaseQuantity(item.id)"
                    class="qty-btn"
                    :disabled="item.quantity <= 1"
                  >
                    -
                  </button>
                  <span class="quantity">{{ item.quantity }}</span>
                  <button 
                    @click="increaseQuantity(item.id)"
                    class="qty-btn"
                  >
                    +
                  </button>
                </div>
                
                <p class="item-total">
                  Total: {{ formatPrice(item.prix * item.quantity) }} FCFA
                </p>
                
                <button 
                  @click="removeFromCart(item.id)"
                  class="remove-btn"
                >
                  🗑️ Supprimer
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- **PARTIE DYNAMIQUE** : Résumé de la commande -->
        <div class="order-summary">
          <h2>Résumé de la commande</h2>
          
          <div class="summary-details">
            <div class="summary-line">
              <span>Sous-total:</span>
              <span>{{ formatPrice(cartTotal) }} FCFA</span>
            </div>
            <div class="summary-line">
              <span>Frais de livraison:</span>
              <span>{{ formatPrice(deliveryFee) }} FCFA</span>
            </div>
            <div class="summary-line total-line">
              <span>Total à payer:</span>
              <span>{{ formatPrice(finalTotal) }} FCFA</span>
            </div>
          </div>

          <!-- **PARTIE DYNAMIQUE** : Formulaire de livraison -->
          <form @submit.prevent="processOrder" class="delivery-form">
            <h3>Informations de livraison</h3>
            
            <div class="form-group">
              <label for="name">Nom complet *</label>
              <input 
                type="text" 
                id="name"
                v-model="orderForm.name"
                required
                placeholder="Votre adresse complète de livraison"
                rows="3"
              >
            </div>
            
            <div class="form-group">
              <label for="notes">Notes particulières</label>
              <textarea 
                id="notes"
                v-model="orderForm.notes"
                placeholder="Instructions spéciales pour la livraison"
                rows="2"
              ></textarea>
            </div>

            <!-- **PARTIE STATIQUE** : Méthodes de paiement -->
            <div class="payment-methods">
              <h3>Mode de paiement</h3>
              <div class="payment-options">
                <label class="payment-option">
                  <input 
                    type="radio" 
                    name="payment" 
                    value="cash"
                    v-model="orderForm.paymentMethod"
                  />
                  <span>💰 Paiement à la livraison</span>
                </label>
                <label class="payment-option">
                  <input 
                    type="radio" 
                    name="payment" 
                    value="mobile"
                    v-model="orderForm.paymentMethod"
                  />
                  <span>📱 Mobile Money</span>
                </label>
              </div>
            </div>

            <!-- **PARTIE DYNAMIQUE** : Bouton de commande -->
            <button 
              type="submit" 
              class="place-order-btn"
              :disabled="isProcessing"
            >
              {{ isProcessing ? '⏳ Traitement...' : '✅ Finaliser la commande' }}
            </button>
          </form>
        </div>
      </div>
    </div>

    <!-- **PARTIE DYNAMIQUE** : Modal de confirmation -->
    <div v-if="showConfirmation" class="modal-overlay" @click="closeModal">
      <div class="confirmation-modal" @click.stop>
        <div class="modal-header">
          <h2>✅ Commande confirmée !</h2>
        </div>
        <div class="modal-body">
          <p>Merci {{ orderForm.name }} !</p>
          <p>Votre commande N° <strong>{{ orderId }}</strong> d'un montant de <strong>{{ formatPrice(finalTotal) }} FCFA</strong> a été enregistrée.</p>
          <p>Vous serez contacté(e) au {{ orderForm.phone }} pour confirmer la livraison.</p>
        </div>
        <div class="modal-footer">
          <button @click="closeModal" class="modal-btn">
            Fermer
          </button>
          <router-link to="/produits" class="modal-btn primary">
            Continuer mes achats
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, inject } from 'vue'
// ✨ CHANGEMENT : Import de la fonction de simulation d'envoi de commande
import { submitOrder } from '../data/mockData'

// **PARTIE DYNAMIQUE** : Injection des données du panier depuis App.vue
const cart = inject('cart')
const removeFromCart = inject('removeFromCart')
const cartTotal = inject('cartTotal')

// **PARTIE DYNAMIQUE** : États réactifs
const isProcessing = ref(false)
const showConfirmation = ref(false)
const orderId = ref('')

// **PARTIE STATIQUE** : Configuration des frais de livraison
const deliveryFee = ref(1000) // 1000 FCFA de frais de livraison

// **PARTIE DYNAMIQUE** : Formulaire de commande
const orderForm = ref({
  name: '',
  phone: '',
  address: '',
  notes: '',
  paymentMethod: 'cash'
})

// **PARTIE DYNAMIQUE** : Calculs réactifs
const finalTotal = computed(() => cartTotal.value + deliveryFee.value)

// **PARTIE DYNAMIQUE** : Fonction pour formater les prix
const formatPrice = (price) => {
  return new Intl.NumberFormat('fr-FR').format(price)
}

// **PARTIE STATIQUE** : Images par catégorie
const getProductImage = (category) => {
  const categoryImages = {
    'Céréales': '/images/cereales.webp',
    'Tubercules': '/images/tubercules.jpg',
    'Légumes': '/images/legumes.jpg',
    'Fruits': '/images/fruits.jpg'
  }
  return categoryImages[category] || '/images/default-product.jpg'
}

// **PARTIE DYNAMIQUE** : Gestion des quantités
const increaseQuantity = (productId) => {
  const item = cart.value.find(item => item.id === productId)
  if (item) {
    item.quantity += 1
  }
}

const decreaseQuantity = (productId) => {
  const item = cart.value.find(item => item.id === productId)
  if (item && item.quantity > 1) {
    item.quantity -= 1
  }
}

// **PARTIE DYNAMIQUE** : Traitement de la commande
const processOrder = async () => {
  isProcessing.value = true
  
  try {
    // Préparation des données de commande
    const orderData = {
      items: cart.value,
      customer: orderForm.value,
      total: finalTotal.value,
      date: new Date().toISOString()
    }
    
    // ✨ CHANGEMENT : Utilisation de la fonction mockée pour simuler l'envoi
    const response = await submitOrder(orderData)
    
    if (response.success) {
      orderId.value = response.orderId
      console.log('✅ Commande simulée avec succès:', orderData)
      
      // Afficher la confirmation
      showConfirmation.value = true
      
      // Vider le panier après confirmation
      cart.value.splice(0, cart.value.length)
    }
    
  } catch (error) {
    console.error('Erreur lors du traitement de la commande:', error)
    alert('Une erreur est survenue. Veuillez réessayer.')
  } finally {
    isProcessing.value = false
  }
}

// **PARTIE DYNAMIQUE** : Fermeture du modal
const closeModal = () => {
  showConfirmation.value = false
  // Réinitialiser le formulaire
  orderForm.value = {
    name: '',
    phone: '',
    address: '',
    notes: '',
    paymentMethod: 'cash'
  }
}
</script>

<style scoped>
/* **PARTIE STATIQUE** : Styles de base */
.checkout-page {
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

.empty-cart {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 400px;
}

.empty-cart-content {
  text-align: center;
  background: white;
  padding: 3rem;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.empty-cart-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.empty-cart-content h2 {
  color: #2c5f2d;
  margin-bottom: 1rem;
}

.shop-now-btn {
  display: inline-block;
  background: #97c93d;
  color: white;
  padding: 1rem 2rem;
  text-decoration: none;
  border-radius: 8px;
  font-weight: bold;
  margin-top: 1rem;
  transition: background-color 0.3s;
}

.shop-now-btn:hover {
  background: #2c5f2d;
}

.checkout-content {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;
}

.cart-section,
.order-summary {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.cart-section h2,
.order-summary h2 {
  color: #2c5f2d;
  margin-bottom: 1.5rem;
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.cart-item {
  display: grid;
  grid-template-columns: 80px 1fr auto;
  gap: 1rem;
  padding: 1rem;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  transition: border-color 0.3s;
}

.cart-item:hover {
  border-color: #97c93d;
}

.item-image img {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 8px;
}

.item-details h4 {
  color: #2c5f2d;
  margin-bottom: 0.5rem;
}

.item-category {
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
}

.item-price {
  color: #97c93d;
  font-weight: bold;
}

.item-controls {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.5rem;
}

.quantity-controls {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.qty-btn {
  width: 30px;
  height: 30px;
  border: 1px solid #ddd;
  background: white;
  border-radius: 4px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.qty-btn:hover:not(:disabled) {
  background: #f8f9fa;
}

.qty-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.quantity {
  padding: 0 1rem;
  font-weight: bold;
}

.item-total {
  font-weight: bold;
  color: #2c5f2d;
}

.remove-btn {
  background: #dc3545;
  color: white;
  border: none;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.8rem;
}

.remove-btn:hover {
  background: #c82333;
}

.summary-details {
  margin-bottom: 2rem;
}

.summary-line {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
  padding: 0.5rem 0;
}

.total-line {
  border-top: 2px solid #97c93d;
  font-weight: bold;
  font-size: 1.1rem;
  color: #2c5f2d;
}

.delivery-form h3 {
  color: #2c5f2d;
  margin-bottom: 1rem;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: #2c5f2d;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #97c93d;
}

.payment-methods {
  margin-bottom: 2rem;
}

.payment-options {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.payment-option {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  cursor: pointer;
  transition: border-color 0.3s;
}

.payment-option:hover {
  border-color: #97c93d;
}

.place-order-btn {
  width: 100%;
  background: #2c5f2d;
  color: white;
  border: none;
  padding: 1rem;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.3s;
}

.place-order-btn:hover:not(:disabled) {
  background: #97c93d;
}

.place-order-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.confirmation-modal {
  background: white;
  border-radius: 12px;
  max-width: 500px;
  width: 90%;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-header {
  padding: 2rem 2rem 1rem;
  text-align: center;
}

.modal-header h2 {
  color: #2c5f2d;
  margin: 0;
}

.modal-body {
  padding: 0 2rem 1rem;
  text-align: center;
  line-height: 1.6;
}

.modal-footer {
  padding: 1rem 2rem 2rem;
  display: flex;
  gap: 1rem;
  justify-content: center;
}

.modal-btn {
  padding: 0.75rem 1.5rem;
  border: 1px solid #ddd;
  background: white;
  border-radius: 8px;
  cursor: pointer;
  text-decoration: none;
  color: #666;
  transition: all 0.3s;
}

.modal-btn.primary {
  background: #2c5f2d;
  color: white;
  border-color: #2c5f2d;
}

.modal-btn:hover {
  background: #f8f9fa;
}

.modal-btn.primary:hover {
  background: #97c93d;
}

/* Responsive */
@media (max-width: 768px) {
  .checkout-content {
    grid-template-columns: 1fr;
  }
  
  .cart-item {
    grid-template-columns: 1fr;
    text-align: center;
  }
  
  .item-controls {
    align-items: center;
  }
  
  .container {
    padding: 1rem;
  }
}
</style>