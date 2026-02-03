# 📝 README - Déploiement sur Render

## 🎯 Pour deployer sur Render en 5 minutes, suivez ce guide :

👉 **Ouvrez ce fichier** : `GUIDE_RENDER_RAPIDE.md`

---

## 📚 Fichiers importants

| Fichier | Description |
|---------|-------------|
| `GUIDE_RENDER_RAPIDE.md` | ⭐ Guide complet étape par étape |
| `CHECKLIST_DEPLOIEMENT.md` | ✅ Vérifications avant déploiement |
| `TEST_IDENTIFIANTS.md` | 🧪 Identifiants de test + scénarios |
| `Procfile` | Configuration Render |
| `.env.production` | Variables d'environnement |
| `package.json` | Dépendances Node.js |

---

## ⚡ Commandes rapides

### Initialiser Git
```bash
git init
git add .
git commit -m "GoPostal - Production ready"
```

### Pousser sur GitHub
```bash
git remote add origin https://github.com/VOTRE_USERNAME/gopostal-site.git
git branch -M main
git push -u origin main
```

### Mises à jour futures
```bash
git add .
git commit -m "Votre message"
git push origin main
# Render redéploiera automatiquement !
```

---

## 🚀 Processus de déploiement

1. **Préparer Git** (voir commandes ci-dessus)
2. **Créer un compte GitHub** → https://github.com
3. **Créer un compte Render** → https://render.com
4. **Connecter Render à GitHub** (Web Service)
5. **Configurer** (Build/Start commands)
6. **Déployer** (click sur "Deploy")
7. **Tester** (attendez 3-5 min, puis testez)

---

## 🧪 URLs de test après déploiement

```
Admin Panel : https://gopostal-site.onrender.com/pages/admin.html
Client Shop : https://gopostal-site.onrender.com/pages/shop-client.html
Tracking   : https://gopostal-site.onrender.com/pages/tracking.html
```

### Identifiants admin par défaut
- **Username** : `admin`
- **Password** : `password`

---

## ✨ Fonctionnalités testables

✅ Panel administrateur complet
✅ Création de comptes clients
✅ Gestion du stock
✅ Suivi de colis en temps réel
✅ Gestion d'employés
✅ Dashboard avec statistiques

---

## ⚠️ Points importants

- **Render redémarre** la app régulièrement → Les données en mémoire sont perdues
- **Solution** : Ajouter MongoDB Atlas pour la persistance (gratuit)
- **Logs** : Consultez les logs Render en cas d'erreur

---

## 📞 Support

- **Render Docs** : https://render.com/docs
- **Vérifiez le fichier** : `GUIDE_RENDER_RAPIDE.md`

---

## 🎉 Bonne chance ! 🚀
