# 📊 Vérificateur de Statut de Domaines

Une application web minimaliste pour surveiller l'état de vos domaines avec des indicateurs visuels colorés.

## 🎨 Fonctionnalités

- **Pastille verte** 🟢 : Site en ligne et rapide (< 500ms)
- **Pastille orange** 🟠 : Site lent (500ms - 2000ms)
- **Pastille rouge** 🔴 : Site hors ligne ou inaccessible

## 🚀 Utilisation

### 1. Démarrer le serveur

```bash
python3 server.py
```

Le serveur démarre sur `http://localhost:8000`

### 2. Ouvrir dans le navigateur

Ouvrez votre navigateur et allez sur :
```
http://localhost:8000
```

## 📝 Domaines surveillés

- `ohappyclub.fr`
- `google.com`
- `deathfight.fr`
- `fhdkzkzjfu.fr`

## 🔧 Personnalisation

Pour modifier les domaines surveillés, éditez le fichier `server.py` ligne 20-25 :

```python
domains = [
    'ohappyclub.fr',
    'google.com',
    'deathfight.fr',
    'fhdkzkzjfu.fr'
]
```

## 📦 Fichiers

- `server.py` - Serveur backend qui vérifie les domaines
- `domain-status.html` - Interface web minimaliste
- `README-domain-status.md` - Cette documentation

## ⚙️ Fonctionnement

1. Le serveur Python vérifie périodiquement chaque domaine
2. Il mesure le temps de réponse
3. Il détermine le statut basé sur le temps de réponse
4. La page web affiche les résultats avec des pastilles colorées
5. Rafraîchissement automatique toutes les 30 secondes

## 🛠️ Prérequis

- Python 3.x (déjà installé sur la plupart des systèmes)
- Aucune bibliothèque externe nécessaire

## 📱 Responsive

L'interface s'adapte automatiquement aux écrans mobiles et desktop.
