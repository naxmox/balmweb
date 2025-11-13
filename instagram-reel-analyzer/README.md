# 🍳 Analyseur de Recettes Instagram

Une application web moderne qui analyse automatiquement les reels Instagram de recettes et extrait les informations importantes grâce à l'API Claude d'Anthropic.

## ✨ Fonctionnalités

- 📹 Analyse automatique des reels Instagram
- 🤖 Extraction intelligente des informations via l'API Claude
- 📝 Liste détaillée des ingrédients avec emojis
- 👨‍🍳 Étapes de préparation numérotées et claires
- ⏱️ Temps de cuisson
- 🔥 Détection du type de cuisson (airfryer, four, friteuse, etc.)
- 🎨 Interface moderne et responsive
- 📱 Compatible mobile et desktop

## 🚀 Installation

### Prérequis

- Node.js (version 14 ou supérieure)
- npm ou yarn
- Une clé API Anthropic (Claude)

### Étapes d'installation

1. **Cloner ou télécharger le projet**

2. **Installer les dépendances**

```bash
cd instagram-reel-analyzer
npm install
```

3. **Configurer les variables d'environnement**

Créez un fichier `.env` à la racine du projet :

```bash
cp .env.example .env
```

Éditez le fichier `.env` et ajoutez votre clé API Anthropic :

```
ANTHROPIC_API_KEY=votre_clé_api_ici
PORT=3000
```

Pour obtenir une clé API Anthropic :
- Rendez-vous sur https://console.anthropic.com/
- Créez un compte ou connectez-vous
- Générez une nouvelle clé API dans les paramètres

4. **Démarrer le serveur**

```bash
npm start
```

Ou pour le mode développement avec rechargement automatique :

```bash
npm run dev
```

5. **Accéder à l'application**

Ouvrez votre navigateur et allez sur : http://localhost:3000

## 📖 Utilisation

1. Copiez l'URL d'un reel Instagram de recette
   - Exemple : `https://www.instagram.com/reel/XxXxXxXxXxX/`

2. Collez l'URL dans le champ de saisie

3. Cliquez sur "Analyser" ou appuyez sur Entrée

4. Attendez quelques secondes pendant que l'IA analyse la vidéo

5. Consultez les résultats :
   - Titre de la recette
   - Temps de cuisson
   - Type de cuisson utilisé
   - Liste des ingrédients
   - Étapes détaillées

## 🛠️ Technologies utilisées

### Frontend
- HTML5
- CSS3 (avec animations et gradients modernes)
- JavaScript (ES6+)
- Design responsive

### Backend
- Node.js
- Express.js
- Anthropic Claude API
- Axios pour les requêtes HTTP
- CORS pour la sécurité

## 📁 Structure du projet

```
instagram-reel-analyzer/
├── index.html          # Page principale
├── style.css           # Styles CSS
├── app.js              # Logique côté client
├── server.js           # Serveur Node.js et API
├── package.json        # Dépendances npm
├── .env.example        # Exemple de configuration
├── .env               # Configuration (à créer)
└── README.md          # Documentation
```

## ⚠️ Limitations et notes

### Extraction Instagram
- Instagram limite l'accès aux données sans authentification
- La méthode d'extraction actuelle peut nécessiter des ajustements
- Pour une production robuste, considérez :
  - Utiliser une API tierce (RapidAPI, etc.)
  - Implémenter un scraper avec Puppeteer
  - Utiliser yt-dlp pour télécharger les vidéos

### API Claude
- Nécessite des crédits API Anthropic
- Coût approximatif : ~$0.003 par analyse
- Rate limits selon votre plan Anthropic

## 🔧 Améliorations futures

- [ ] Support de la vision multimodale pour analyser directement les images de la vidéo
- [ ] Extraction plus robuste des données Instagram
- [ ] Support de YouTube Shorts et TikTok
- [ ] Sauvegarde des recettes en PDF
- [ ] Système de favoris
- [ ] Partage sur les réseaux sociaux
- [ ] Support multilingue
- [ ] Mode hors ligne avec cache

## 🐛 Dépannage

### Le serveur ne démarre pas
- Vérifiez que Node.js est installé : `node --version`
- Vérifiez que les dépendances sont installées : `npm install`
- Vérifiez que le port 3000 n'est pas déjà utilisé

### L'analyse échoue
- Vérifiez votre clé API Anthropic dans `.env`
- Vérifiez que l'URL Instagram est valide
- Consultez les logs du serveur dans la console

### Erreur CORS
- Assurez-vous que le frontend et le backend sont sur le même domaine
- Vérifiez la configuration CORS dans `server.js`

## 📝 Licence

Ce projet est fourni à des fins éducatives et de démonstration.

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :
- Signaler des bugs
- Proposer de nouvelles fonctionnalités
- Améliorer la documentation
- Soumettre des pull requests

## 💬 Support

Pour toute question ou problème, veuillez ouvrir une issue sur le dépôt GitHub.

---

Fait avec ❤️ et l'API Claude AI 🤖
