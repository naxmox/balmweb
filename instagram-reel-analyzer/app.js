// Configuration de l'API
const API_URL = window.location.origin + '/api/analyze';

// Éléments du DOM
const reelUrlInput = document.getElementById('reelUrl');
const analyzeBtn = document.getElementById('analyzeBtn');
const loadingSection = document.getElementById('loadingSection');
const errorSection = document.getElementById('errorSection');
const errorMessage = document.getElementById('errorMessage');
const resultSection = document.getElementById('resultSection');
const newAnalysisBtn = document.getElementById('newAnalysisBtn');

// Éléments de résultat
const recipeTitle = document.getElementById('recipeTitle');
const cookingTime = document.getElementById('cookingTime');
const cookingMethod = document.getElementById('cookingMethod');
const ingredientsList = document.getElementById('ingredientsList');
const stepsList = document.getElementById('stepsList');

// État de l'application
let isAnalyzing = false;

// Validation de l'URL Instagram
function isValidInstagramUrl(url) {
    const instagramRegex = /^https?:\/\/(www\.)?instagram\.com\/(reel|p)\/[A-Za-z0-9_-]+\/?/;
    return instagramRegex.test(url);
}

// Afficher l'erreur
function showError(message) {
    hideAllSections();
    errorMessage.textContent = message;
    errorSection.style.display = 'block';

    // Auto-masquer l'erreur après 5 secondes
    setTimeout(() => {
        errorSection.style.display = 'none';
    }, 5000);
}

// Cacher toutes les sections
function hideAllSections() {
    loadingSection.style.display = 'none';
    errorSection.style.display = 'none';
    resultSection.style.display = 'none';
}

// Afficher le loader
function showLoading() {
    hideAllSections();
    loadingSection.style.display = 'block';
}

// Afficher les résultats
function showResults(recipe) {
    hideAllSections();

    // Titre de la recette
    recipeTitle.textContent = recipe.titre || 'Recette Délicieuse';

    // Temps de cuisson
    cookingTime.textContent = recipe.temps_cuisson || 'Non spécifié';

    // Type de cuisson avec emoji approprié
    const cookingMethodEmojis = {
        'airfryer': '🔥 Airfryer',
        'four': '🔥 Four',
        'friteuse': '🍟 Friteuse',
        'micro-onde': '📡 Micro-onde',
        'micro onde': '📡 Micro-onde',
        'plaque': '🔥 Plaque de cuisson',
        'casserole': '🍲 Casserole',
        'poêle': '🍳 Poêle',
        'poele': '🍳 Poêle',
        'autocuiseur': '⏱️ Autocuiseur',
        'autre': '👨‍🍳 Autre'
    };

    const methodKey = (recipe.type_cuisson || 'autre').toLowerCase();
    cookingMethod.textContent = cookingMethodEmojis[methodKey] || cookingMethodEmojis['autre'];

    // Ingrédients
    ingredientsList.innerHTML = '';
    if (recipe.ingredients && recipe.ingredients.length > 0) {
        recipe.ingredients.forEach(ingredient => {
            const li = document.createElement('li');
            li.textContent = ingredient;
            ingredientsList.appendChild(li);
        });
    } else {
        const li = document.createElement('li');
        li.textContent = '❓ Aucun ingrédient trouvé';
        ingredientsList.appendChild(li);
    }

    // Étapes
    stepsList.innerHTML = '';
    if (recipe.etapes && recipe.etapes.length > 0) {
        recipe.etapes.forEach(step => {
            const li = document.createElement('li');
            li.textContent = step;
            stepsList.appendChild(li);
        });
    } else {
        const li = document.createElement('li');
        li.textContent = '❓ Aucune étape trouvée';
        stepsList.appendChild(li);
    }

    // Afficher la section des résultats avec animation
    resultSection.style.display = 'block';

    // Scroll vers les résultats
    setTimeout(() => {
        resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
}

// Analyser le reel
async function analyzeReel() {
    if (isAnalyzing) return;

    const url = reelUrlInput.value.trim();

    // Validation
    if (!url) {
        showError('⚠️ Veuillez entrer une URL de reel Instagram');
        return;
    }

    if (!isValidInstagramUrl(url)) {
        showError('⚠️ URL Instagram invalide. Assurez-vous que l\'URL commence par https://instagram.com/reel/');
        return;
    }

    // Démarrer l'analyse
    isAnalyzing = true;
    analyzeBtn.disabled = true;
    analyzeBtn.querySelector('.btn-text').style.display = 'none';
    analyzeBtn.querySelector('.btn-loader').style.display = 'inline';

    showLoading();

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ reelUrl: url })
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error(data.error || 'Erreur lors de l\'analyse');
        }

        // Afficher les résultats
        showResults(data.recipe);

    } catch (error) {
        console.error('Erreur:', error);
        showError(`❌ ${error.message}`);
    } finally {
        isAnalyzing = false;
        analyzeBtn.disabled = false;
        analyzeBtn.querySelector('.btn-text').style.display = 'inline';
        analyzeBtn.querySelector('.btn-loader').style.display = 'none';
    }
}

// Nouvelle analyse
function newAnalysis() {
    reelUrlInput.value = '';
    hideAllSections();
    reelUrlInput.focus();
}

// Événements
analyzeBtn.addEventListener('click', analyzeReel);

reelUrlInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        analyzeReel();
    }
});

newAnalysisBtn.addEventListener('click', newAnalysis);

// Effacer l'erreur quand on tape dans l'input
reelUrlInput.addEventListener('input', () => {
    if (errorSection.style.display === 'block') {
        errorSection.style.display = 'none';
    }
});

// Focus sur l'input au chargement
window.addEventListener('load', () => {
    reelUrlInput.focus();
});

// Message de bienvenue dans la console
console.log('%c🍳 Analyseur de Recettes Instagram', 'color: #e4405f; font-size: 20px; font-weight: bold;');
console.log('%cPropulsé par l\'API Claude AI 🤖', 'color: #667eea; font-size: 14px;');
