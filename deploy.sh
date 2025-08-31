#!/bin/bash

# 🚀 Script de déploiement automatique pour Merv Lant Apple

echo "🚀 Déploiement du site Merv Lant Apple..."

# Vérifier si Git est initialisé
if [ ! -d ".git" ]; then
    echo "📁 Initialisation du repository Git..."
    git init
    git add .
    git commit -m "🎉 Initial commit - Site web Merv Lant Apple"
    echo "✅ Repository Git initialisé"
else
    echo "📝 Ajout des modifications..."
    git add .
    
    # Demander le message de commit
    echo "💬 Entrez le message de commit (ou appuyez sur Entrée pour le message par défaut):"
    read commit_message
    
    if [ -z "$commit_message" ]; then
        commit_message="📝 Mise à jour du site web"
    fi
    
    git commit -m "$commit_message"
    echo "✅ Modifications committées"
fi

# Vérifier si l'origine remote existe
if git remote get-url origin > /dev/null 2>&1; then
    echo "🌐 Push vers GitHub..."
    git push origin main
    echo "✅ Site déployé avec succès!"
    
    # Afficher l'URL du site
    echo ""
    echo "🌍 Votre site est accessible à:"
    echo "https://YOUR_USERNAME.github.io/mervlant-website/"
    echo ""
else
    echo "⚠️  Origine remote non configurée."
    echo "📋 Suivez les instructions dans git-setup.md pour configurer GitHub"
fi

echo "🎉 Déploiement terminé!"
