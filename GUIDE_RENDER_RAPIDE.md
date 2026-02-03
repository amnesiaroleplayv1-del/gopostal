# 🚀 GUIDE RAPIDE - DÉPLOYER SUR RENDER EN 5 MINUTES

## ÉTAPE 1️⃣ : Préparer votre code (Windows)

Ouvrez **PowerShell** et exécutez :

```powershell
cd "c:\Users\kraiz\Desktop\site gopostal"
git init
git add .
git commit -m "GoPostal - Production ready"
```

---

## ÉTAPE 2️⃣ : Créer un compte GitHub

1. Allez sur https://github.com
2. Créez un compte (ou connectez-vous)
3. Créez un **New Repository**
   - Nom : `gopostal-site`
   - Public (pour Render)
   - **Créez le repository**

---

## ÉTAPE 3️⃣ : Pousser votre code vers GitHub

Dans PowerShell, exécutez :

```powershell
git branch -M main
git remote add origin https://github.com/VOTRE_USERNAME/gopostal-site.git
git push -u origin main
```

**Remplacez `VOTRE_USERNAME` par votre username GitHub !**

---

## ÉTAPE 4️⃣ : Créer un compte Render

1. Allez sur https://render.com
2. Cliquez sur **"Sign Up"**
3. Connectez-vous avec GitHub et autorisez Render

---

## ÉTAPE 5️⃣ : Déployer sur Render

### Dans le Dashboard Render :

1. Cliquez sur **"New +"** → **"Web Service"**
2. Sélectionnez `gopostal-site` et cliquez **"Connect"**

### Configuration :
| Champ | Valeur |
|-------|--------|
| Name | `gopostal-site` |
| Runtime | `Node` |
| Build Command | `npm install` |
| Start Command | `node server.js` |
| Region | `Frankfurt` ou `Paris` |

### Variables d'environnement :
Cliquez sur **"Add Environment Variable"** et ajoutez :

```
NODE_ENV = production
SESSION_SECRET = gopostal_secure_secret_123
```

---

## ÉTAPE 6️⃣ : Lancer le déploiement

Cliquez sur **"Deploy"** et attendez 3-5 minutes ! ⏳

Votre URL : `https://gopostal-site.onrender.com`

---

## 🧪 TESTER VOTRE SITE

Une fois déployé, testez les URLs :

### Panel Admin
```
https://gopostal-site.onrender.com/pages/admin.html
Username: admin
Password: password
```

### Créer un compte client
1. Connectez-vous en tant qu'admin
2. Allez à **"Compte Client"**
3. Cliquez **"➕ Ajouter un Client"**
4. Remplissez le formulaire et validez

### Tester la boutique
```
https://gopostal-site.onrender.com/pages/shop-client.html
```
Utilisez les identifiants du client créé

### Tester le suivi
```
https://gopostal-site.onrender.com/pages/tracking.html
```
Entrez : `GOPOSTAL2026001`

---

## 🔄 Déploiements futurs

À chaque modification, un redéploiement automatique :

```powershell
git add .
git commit -m "Votre message"
git push origin main
```

Render redéploiera automatiquement ! ✨

---

## ⚠️ Problèmes ?

### "Build Failed"
- Vérifiez que `npm install` fonctionne localement
- Vérifiez les logs Render

### "Service not responding"
- Vérifiez les logs Render (Dashboard → Logs)
- Vérifiez que `server.js` démarre bien

### Les données ne persisten pas
C'est normal ! Render redémarre le serveur régulièrement.
**Solution** : Utiliser une base de données (voir section suivante)

---

## 📚 Prochaines étapes (optionnel)

Pour rendre les données persistantes, ajoutez une **Base de Données** :

1. **MongoDB Atlas** (gratuit)
   - Allez sur https://www.mongodb.com/cloud/atlas
   - Créez un cluster gratuit
   - Obtenez la chaîne de connexion

2. **Dans Render**, ajoutez la variable :
   ```
   MONGODB_URI = votre_chaine_de_connexion
   ```

3. **Modifiez** `server.js` pour utiliser MongoDB au lieu de la mémoire

---

## 🎉 Résumé

```
Code local → GitHub → Render → En ligne ! 🚀
```

Besoin d'aide ? Consultez les docs Render : https://render.com/docs
