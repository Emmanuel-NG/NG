# EduQuest - Application Éducative 🎓

Une application web progressive (PWA) interactive pour tester vos connaissances à travers des quiz amusants et éducatifs.

## 🌟 Fonctionnalités

- ✅ **4 Catégories de Quiz**: Sciences, Histoire, Géographie, Mathématiques
- ✅ **10 Questions par Quiz**: Chaque catégorie propose 10 questions variées
- ✅ **Interface Moderne**: Design épuré et responsive
- ✅ **Progressive Web App**: Fonctionne hors ligne et peut être installée
- ✅ **Suivi de Progression**: Barre de progression en temps réel
- ✅ **Résultats Détaillés**: Voir vos réponses et les corrections
- ✅ **Accessibilité**: Interface adaptée à tous les appareils

## 📱 Installation

### Sur le Web
1. Ouvrez `index.html` dans votre navigateur
2. Cliquez sur "Installer" (ou ajoutez à l'écran d'accueil)

### En Local
```bash
# Clonez le repository
git clone https://github.com/Emmanuel-NG/NG.git

# Ouvrez index.html avec un serveur local
python -m http.server 8000
# Ou avec Node.js
npx http-server
```

## 🎮 Comment Jouer

1. **Accueil**: Sélectionnez une catégorie de quiz
2. **Quiz**: Répondez aux 10 questions en cliquant sur votre réponse
3. **Navigation**: Utilisez les boutons Précédent/Suivant pour naviguer
4. **Résultats**: Consultez votre score et vos erreurs

## 📚 Catégories

### 🔬 Sciences
Questions sur la physique, la chimie, la biologie et l'astronomie.

### 📚 Histoire
Questions sur les événements historiques importants et les personnages.

### 🌍 Géographie
Questions sur les pays, capitales, fleuves et continents.

### 🔢 Mathématiques
Questions sur les opérations arithmétiques et les concepts mathématiques.

## 🛠️ Technologies Utilisées

- **HTML5**: Structure et sémantique
- **CSS3**: Styles modernes avec gradients et animations
- **JavaScript Vanilla**: Logique et interactivité
- **Service Workers**: Support offline et PWA
- **Manifest.json**: Installation comme application

## 📊 Scoring

- 🎉 **100%**: Parfait! Vous maîtrisez le sujet!
- 😊 **80-99%**: Excellent! Très bonne performance!
- 👍 **60-79%**: Bien! Vous avez de bonnes connaissances.
- 📚 **40-59%**: À améliorer. Continuez à réviser!
- 💪 **< 40%**: Gardez courage! Réessayez après révision.

## 🌐 Accès Offline

Une fois l'application installée et les contenus cachés, EduQuest fonctionne complètement hors ligne grâce au Service Worker.

## 🔄 Mise à Jour

Pour ajouter de nouvelles questions:
1. Modifiez l'objet `quizzes` dans `script.js`
2. Ajoutez vos questions en suivant le format existant
3. Sauvegardez et rechargez l'application

## 📝 Format des Questions

```javascript
{
    question: 'Votre question ici?',
    answers: ['Réponse 1', 'Réponse 2', 'Réponse 3', 'Réponse 4'],
    correct: 0  // Index de la bonne réponse (0-3)
}
```

## 🚀 Déploiement

### GitHub Pages
1. Activez GitHub Pages dans les paramètres du repository
2. Sélectionnez la branche `main` comme source
3. Accédez à `https://Emmanuel-NG.github.io/NG/`

### Autres Plateformes
- Netlify
- Vercel
- Firebase Hosting

## 📄 Licence

Ce projet est libre d'utilisation et de modification.

## 👤 Auteur

Emmanuel-NG - 2024

---

**Amusez-vous en apprenant!** 🎓✨
