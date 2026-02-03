# 🚀 DÉPLOYER SUR RENDER

## ✅ Étape 1 : Préparer votre GitHub

1. **Initialiser Git** (si ce n'est pas déjà fait)
```bash
cd c:\Users\kraiz\Desktop\site gopostal
git init
git add .
git commit -m "Initial commit - GoPostal production ready"
```

2. **Créer un repository sur GitHub**
   - Allez sur https://github.com/new
   - Nommez-le `gopostal-site`
   - Cliquez sur "Create repository"

3. **Pousser votre code vers GitHub**
```bash
git branch -M main
git remote add origin https://github.com/VOTRE_USERNAME/gopostal-site.git
git push -u origin main
```

---

## ✅ Étape 2 : Créer un compte Render

1. **Allez sur** https://render.com
2. **Cliquez sur "Sign up"** ou connectez-vous avec GitHub
3. **Autorisez Render** à accéder à vos repositories GitHub

---

## ✅ Étape 3 : Créer un nouveau Web Service

1. **Dashboard Render** → Cliquez sur **"New +"** en haut à droite
2. **Sélectionnez "Web Service"**
3. **Connectez votre GitHub**
   - Sélectionnez `gopostal-site`
   - Cliquez sur **"Connect"**

---

## ✅ Étape 4 : Configurer le déploiement

### Settings du Web Service :

| Paramètre | Valeur |
|-----------|--------|
| **Name** | `gopostal-site` |
| **Runtime** | `Node` |
| **Region** | `Frankfurt (EU)` ou `Paris (EU)` |
| **Branch** | `main` |
| **Build Command** | `npm install` |
| **Start Command** | `node server.js` |

---

## ✅ Étape 5 : Variables d'environnement

1. **Dans les paramètres du Web Service**, allez à **"Environment"**
2. **Cliquez sur "Add Environment Variable"**
3. **Ajoutez ces variables** :

```
NODE_ENV = production
PORT = 3000
SESSION_SECRET = gopostal_secure_session_secret_render
DISCORD_WEBHOOK_ID = 1457358009511706654
DISCORD_WEBHOOK_TOKEN = your_webhook_token
```

---

## ✅ Étape 6 : Lancer le déploiement

1. **Cliquez sur "Deploy"**
2. **Attendez le déploiement** (environ 2-5 minutes)
3. **Votre site sera accessible à** : `https://gopostal-site.onrender.com`

---

## 🧪 Tester votre site déployé

Une fois déployé :

### 1. **Accès au Panel Admin**
```
https://gopostal-site.onrender.com/pages/admin.html
```
- Connectez-vous avec les identifiants admin
- Testez la création de compte client
- Testez la gestion du stock
- Testez le suivi des colis

### 2. **Accès à la Boutique Client**
```
https://gopostal-site.onrender.com/pages/shop-client.html
```

### 3. **Suivi de Colis**
```
https://gopostal-site.onrender.com/pages/tracking.html
```

---

## 🔧 Déploiements futurs

Chaque fois que vous poussez du code sur GitHub :
```bash
git add .
git commit -m "Votre message"
git push origin main
```

**Render redéploiera automatiquement** votre site ! ✅

---

## ⚠️ Problèmes courants

### "Build failed"
- Vérifiez que `npm install` fonctionne localement
- Vérifiez `package.json` pour les dépendances

### "Service is not responding"
- Vérifiez les **Logs** dans Render
- Vérifiez que `server.js` démarre bien
- Vérifiez que le PORT est bien `3000`

### Session/Cookie ne fonctionne pas
- Assurez-vous que `SESSION_SECRET` est défini
- Testez en mode incognito (supprimer les cookies locaux)

---

## 📝 Exemple : Port utilisé

Render assignera automatiquement un port. Assurez-vous que `server.js` utilise :
```javascript
const PORT = process.env.PORT || 3000;
```

✅ C'est déjà fait dans votre code !

---

## 🎉 Résumé rapide

```
GitHub → Render → Votre site en ligne ! 🚀
```

1. **Push sur GitHub** → 2. **Render redéploie automatiquement** → 3. **Testez en ligne** ✨
