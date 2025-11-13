const express = require('express');
const cors = require('cors');
const Anthropic = require('@anthropic-ai/sdk');
const axios = require('axios');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Configuration de l'API Claude
const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
});

// Fonction pour extraire les données du reel Instagram
async function extractInstagramReelData(reelUrl) {
    try {
        // Note : Instagram nécessite une authentification pour accéder aux données
        // Pour une vraie implémentation, utilisez une API tierce ou un scraper
        // Ici, on simule avec une API publique ou on utilise des outils comme yt-dlp

        // Option 1 : Utiliser une API tierce comme RapidAPI Instagram API
        // Option 2 : Utiliser yt-dlp pour extraire la vidéo
        // Pour cet exemple, on va faire une approche simplifiée

        const response = await axios.get(reelUrl, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            }
        });

        // Extraire la description du HTML
        const html = response.data;
        let description = '';

        // Chercher la balise meta description
        const metaDescMatch = html.match(/<meta property="og:description" content="([^"]*)">/);
        if (metaDescMatch) {
            description = metaDescMatch[1];
        }

        // Extraire l'URL de la vidéo
        const videoUrlMatch = html.match(/"video_url":"([^"]*)"/);
        let videoUrl = '';
        if (videoUrlMatch) {
            videoUrl = videoUrlMatch[1].replace(/\\u0026/g, '&');
        }

        return {
            description,
            videoUrl,
            success: true
        };
    } catch (error) {
        console.error('Erreur lors de l\'extraction des données Instagram:', error.message);
        return {
            success: false,
            error: 'Impossible d\'extraire les données du reel. Vérifiez l\'URL ou les permissions.'
        };
    }
}

// Fonction pour analyser la recette avec Claude
async function analyzeRecipeWithClaude(description, videoUrl) {
    try {
        const prompt = `Tu es un expert en cuisine et en analyse de recettes. Je te fournis une description d'un reel Instagram de recette.

Description : ${description}

Ta tâche est d'analyser cette description et d'extraire les informations suivantes :

1. **Titre de la recette** : Un titre court et accrocheur
2. **Ingrédients** : Liste complète des ingrédients avec des emojis appropriés (🥕 pour carotte, 🧄 pour ail, etc.)
3. **Étapes** : Les étapes de préparation détaillées, une par une
4. **Temps de cuisson** : Le temps total de cuisson (ex: "25 minutes", "1 heure")
5. **Type de cuisson** : Le type d'appareil utilisé parmi : airfryer, four, friteuse, micro-onde, plaque de cuisson, casserole, poêle, autocuiseur, ou autre

Réponds UNIQUEMENT avec un objet JSON valide dans ce format exact :
{
  "titre": "Nom de la recette",
  "ingredients": [
    "🥕 2 carottes",
    "🧄 3 gousses d'ail"
  ],
  "etapes": [
    "Préchauffer le four à 180°C",
    "Éplucher et couper les légumes"
  ],
  "temps_cuisson": "25 minutes",
  "type_cuisson": "four"
}

Si certaines informations ne sont pas disponibles dans la description, fais de ton mieux pour les déduire ou utilise des valeurs raisonnables.`;

        const message = await anthropic.messages.create({
            model: 'claude-3-5-sonnet-20241022',
            max_tokens: 2000,
            messages: [{
                role: 'user',
                content: prompt
            }]
        });

        // Extraire le contenu de la réponse
        const responseText = message.content[0].text;

        // Nettoyer la réponse pour extraire le JSON
        let jsonMatch = responseText.match(/\{[\s\S]*\}/);
        if (!jsonMatch) {
            throw new Error('Impossible de parser la réponse de Claude');
        }

        const recipeData = JSON.parse(jsonMatch[0]);

        return {
            success: true,
            data: recipeData
        };
    } catch (error) {
        console.error('Erreur lors de l\'analyse avec Claude:', error.message);
        return {
            success: false,
            error: 'Erreur lors de l\'analyse de la recette avec l\'IA'
        };
    }
}

// Route principale pour analyser un reel
app.post('/api/analyze', async (req, res) => {
    try {
        const { reelUrl } = req.body;

        if (!reelUrl) {
            return res.status(400).json({
                success: false,
                error: 'URL du reel manquante'
            });
        }

        // Valider l'URL Instagram
        if (!reelUrl.includes('instagram.com')) {
            return res.status(400).json({
                success: false,
                error: 'URL Instagram invalide'
            });
        }

        // Extraire les données du reel
        const reelData = await extractInstagramReelData(reelUrl);

        if (!reelData.success) {
            return res.status(500).json(reelData);
        }

        // Analyser avec Claude
        const analysis = await analyzeRecipeWithClaude(reelData.description, reelData.videoUrl);

        if (!analysis.success) {
            return res.status(500).json(analysis);
        }

        // Retourner les résultats
        res.json({
            success: true,
            recipe: analysis.data
        });

    } catch (error) {
        console.error('Erreur serveur:', error);
        res.status(500).json({
            success: false,
            error: 'Erreur interne du serveur'
        });
    }
});

// Route de santé
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Serveur en ligne' });
});

// Servir l'application
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Démarrer le serveur
app.listen(PORT, () => {
    console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
    console.log(`📝 API disponible sur http://localhost:${PORT}/api/analyze`);
});
