# 🚀 Guide de mise en ligne sur Git

## 📋 Étapes pour publier le projet sur GitHub

### 1. Initialiser le repository Git local

```bash
# Se placer dans le dossier du projet
cd mervLant

# Initialiser Git
git init

# Ajouter tous les fichiers
git add .

# Premier commit
git commit -m "🎉 Initial commit - Site web Merv Lant Apple"
```

### 2. Créer un repository sur GitHub

1. Aller sur [GitHub.com](https://github.com)
2. Cliquer sur "New repository"
3. Nom du repository : `mervlant-website`
4. Description : `Site web officiel de Merv Lant Apple - Vente de produits Apple au Bénin`
5. Choisir "Public" ou "Private"
6. **NE PAS** cocher "Initialize with README" (on a déjà le nôtre)
7. Cliquer "Create repository"

### 3. Connecter le repository local à GitHub

```bash
# Ajouter l'origine remote (remplacer YOUR_USERNAME par votre nom d'utilisateur GitHub)
git remote add origin https://github.com/YOUR_USERNAME/mervlant-website.git

# Renommer la branche principale en main (si nécessaire)
git branch -M main

# Pousser le code vers GitHub
git push -u origin main
```

### 4. Commandes Git utiles pour la suite

#### Ajouter des modifications

```bash
# Voir le statut des fichiers
git status

# Ajouter des fichiers spécifiques
git add index.html styles.css

# Ou ajouter tous les fichiers modifiés
git add .

# Committer avec un message descriptif
git commit -m "✨ Ajout nouvelle fonctionnalité"

# Pousser vers GitHub
git push
```

#### Messages de commit recommandés

```bash
# Nouvelles fonctionnalités
git commit -m "✨ Ajout section témoignages clients"

# Corrections de bugs
git commit -m "🐛 Correction problème responsive mobile"

# Améliorations design
git commit -m "💄 Amélioration design section produits"

# Mise à jour contenu
git commit -m "📝 Mise à jour prix et descriptions produits"

# Optimisations performance
git commit -m "⚡ Optimisation chargement images"

# Ajout documentation
git commit -m "📚 Ajout documentation README"
```

## 🌐 Hébergement gratuit avec GitHub Pages

### Activer GitHub Pages

1. Aller dans les Settings du repository
2. Scroll jusqu'à "Pages" dans le menu gauche
3. Source : "Deploy from a branch"
4. Branch : "main" / "(root)"
5. Cliquer "Save"

Votre site sera accessible à : `https://YOUR_USERNAME.github.io/mervlant-website/`

## 🔧 Configuration avancée

### Nom de domaine personnalisé (optionnel)

1. Acheter un domaine (ex: mervlantapple.com)
2. Dans les settings GitHub Pages, ajouter le domaine custom
3. Créer un fichier `CNAME` avec votre domaine :

```bash
echo "mervlantapple.com" > CNAME
git add CNAME
git commit -m "🌐 Ajout domaine personnalisé"
git push
```

### Variables d'environnement

Si vous avez des clés API ou informations sensibles :

1. Créer un fichier `.env` (déjà dans .gitignore)
2. Utiliser les GitHub Secrets pour les variables sensibles

## 📊 Suivi et analytics

### Ajouter Google Analytics (optionnel)

Ajouter dans `<head>` de index.html :

```html
<!-- Google Analytics -->
<script
  async
  src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    dataLayer.push(arguments);
  }
  gtag("js", new Date());
  gtag("config", "GA_MEASUREMENT_ID");
</script>
```

## 🚀 Workflow de développement recommandé

```bash
# 1. Créer une nouvelle branche pour une fonctionnalité
git checkout -b feature/nouvelle-section

# 2. Développer et tester

# 3. Committer les changements
git add .
git commit -m "✨ Ajout nouvelle section"

# 4. Pousser la branche
git push origin feature/nouvelle-section

# 5. Créer une Pull Request sur GitHub

# 6. Après validation, merger dans main
git checkout main
git pull origin main
git merge feature/nouvelle-section
git push origin main

# 7. Supprimer la branche feature
git branch -d feature/nouvelle-section
git push origin --delete feature/nouvelle-section
```

## 📞 Support

En cas de problème avec Git :

- [Documentation Git officielle](https://git-scm.com/doc)
- [Guide GitHub](https://docs.github.com)
- [Tutoriel Git interactif](https://learngitbranching.js.org/)

---

**Bon développement ! 🚀**
