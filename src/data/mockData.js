// src/data/mockData.js
// Fichier contenant toutes les données simulées pour l'application

export const mockProducts = [
  {
    id: 1,
    nom: "Riz local",
    prix: 500,
    categorie: "Céréales",
    quantite: 50,
    description: "Riz de qualité supérieure cultivé localement"
  },
  {
    id: 2,
    nom: "Maïs grains",
    prix: 300,
    categorie: "Céréales",
    quantite: 100,
    description: "Maïs frais en grains"
  },
  {
    id: 3,
    nom: "Mil",
    prix: 400,
    categorie: "Céréales",
    quantite: 75,
    description: "Mil de première qualité"
  },
  {
    id: 4,
    nom: "Sorgho",
    prix: 350,
    categorie: "Céréales",
    quantite: 60,
    description: "Sorgho cultivé localement"
  },
  {
    id: 5,
    nom: "Igname",
    prix: 800,
    categorie: "Tubercules",
    quantite: 30,
    description: "Igname fraîche du terroir"
  },
  {
    id: 6,
    nom: "Manioc",
    prix: 250,
    categorie: "Tubercules",
    quantite: 80,
    description: "Manioc frais"
  },
  {
    id: 7,
    nom: "Patate douce",
    prix: 400,
    categorie: "Tubercules",
    quantite: 45,
    description: "Patate douce sucrée"
  },
  {
    id: 8,
    nom: "Pomme de terre",
    prix: 600,
    categorie: "Tubercules",
    quantite: 5,
    description: "Pommes de terre de qualité"
  },
  {
    id: 9,
    nom: "Tomates",
    prix: 200,
    categorie: "Légumes",
    quantite: 120,
    description: "Tomates fraîches et juteuses"
  },
  {
    id: 10,
    nom: "Oignons",
    prix: 150,
    categorie: "Légumes",
    quantite: 90,
    description: "Oignons rouges locaux"
  },
  {
    id: 11,
    nom: "Piment",
    prix: 100,
    categorie: "Légumes",
    quantite: 150,
    description: "Piment frais et piquant"
  },
  {
    id: 12,
    nom: "Gombo",
    prix: 180,
    categorie: "Légumes",
    quantite: 70,
    description: "Gombo frais"
  },
  {
    id: 13,
    nom: "Aubergines",
    prix: 220,
    categorie: "Légumes",
    quantite: 0,
    description: "Aubergines africaines"
  },
  {
    id: 14,
    nom: "Mangues",
    prix: 300,
    categorie: "Fruits",
    quantite: 85,
    description: "Mangues douces et sucrées"
  },
  {
    id: 15,
    nom: "Papayes",
    prix: 350,
    categorie: "Fruits",
    quantite: 40,
    description: "Papayes mûres à point"
  },
  {
    id: 16,
    nom: "Ananas",
    prix: 400,
    categorie: "Fruits",
    quantite: 55,
    description: "Ananas juteux"
  },
  {
    id: 17,
    nom: "Bananes plantain",
    prix: 200,
    categorie: "Fruits",
    quantite: 110,
    description: "Bananes plantain fraîches"
  },
  {
    id: 18,
    nom: "Oranges",
    prix: 150,
    categorie: "Fruits",
    quantite: 8,
    description: "Oranges bien juteuses"
  }
]

// Fonction pour simuler un délai réseau
export const simulateNetworkDelay = (ms = 800) => {
  return new Promise(resolve => setTimeout(resolve, ms))
}

// Fonction pour obtenir tous les produits
export const fetchProducts = async () => {
  await simulateNetworkDelay()
  return [...mockProducts]
}

// Fonction pour obtenir un produit par ID
export const fetchProductById = async (id) => {
  await simulateNetworkDelay()
  return mockProducts.find(p => p.id === id)
}

// Fonction pour obtenir les produits par catégorie
export const fetchProductsByCategory = async (category) => {
  await simulateNetworkDelay()
  return mockProducts.filter(p => p.categorie === category)
}

// Fonction pour simuler l'envoi d'une commande
export const submitOrder = async (orderData) => {
  await simulateNetworkDelay(1500)
  
  // Simuler un succès avec un numéro de commande aléatoire
  return {
    success: true,
    orderId: `CMD${Date.now()}`,
    message: 'Commande enregistrée avec succès'
  }
}