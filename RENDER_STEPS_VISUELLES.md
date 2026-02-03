# 🎯 DÉPLOIEMENT RENDER - ÉTAPES VISUELLES

## ÉTAPE 1 : Ouvrir PowerShell

Appuyez sur : `⊞ Windows + R`

Tapez : `powershell`

Appuyez sur : `Enter`

```
Vous devriez voir : PS C:\Users\kraiz\Desktop\site gopostal>
```

---

## ÉTAPE 2 : Initialiser Git

Copiez-collez dans PowerShell :

```powershell
cd "c:\Users\kraiz\Desktop\site gopostal"
git init
git add .
git commit -m "GoPostal - Production ready"
```

---

## ÉTAPE 3 : Créer GitHub

1. Allez sur https://github.com
2. Inscrivez-vous (ou connectez-vous)
3. Cliquez en haut à droite sur **"+"** → **"New repository"**

```
┌─────────────────────────┐
│ Repository name         │
│ gopostal-site           │
│                         │
│ ☐ Public               │ ← COCHEZ
│ ☐ Private              │
│                         │
│ [Create repository]     │
└─────────────────────────┘
```

4. GitHub affichera les instructions. Copiez cette URL :
   ```
   https://github.com/VOTRE_USERNAME/gopostal-site.git
   ```

---

## ÉTAPE 4 : Pousser votre code

Dans PowerShell, copiez-collez (remplacez VOTRE_USERNAME) :

```powershell
git branch -M main
git remote add origin https://github.com/VOTRE_USERNAME/gopostal-site.git
git push -u origin main
```

```
Vous verrez :
✓ Creating remote
✓ Uploading files
✓ Done!
```

---

## ÉTAPE 5 : Créer un compte Render

1. Allez sur https://render.com
2. Cliquez sur **"Sign Up"**
3. Connectez-vous avec GitHub
4. Autorisez Render à accéder à GitHub

---

## ÉTAPE 6 : Créer un Web Service

```
┌─ Dashboard Render ─────────────────────┐
│                                        │
│ [New +] ← Cliquez ici                 │
│                                        │
│ ↓                                      │
│                                        │
│ [Web Service] ← Sélectionnez          │
└────────────────────────────────────────┘
```

---

## ÉTAPE 7 : Connecter votre repository

```
┌─ Select a repository ──────────────────┐
│                                        │
│ 🔍 Recherchez : gopostal-site          │
│                                        │
│ ✓ gopostal-site                        │
│   [Connect] ← Cliquez                 │
└────────────────────────────────────────┘
```

---

## ÉTAPE 8 : Configurer

```
┌─ Create a New Web Service ─────────────┐
│                                        │
│ Name*                                  │
│ [gopostal-site_______________]        │
│                                        │
│ Runtime*                               │
│ [Node v ▼]                            │
│                                        │
│ Region                                 │
│ [Frankfurt (EU) v] ← Sélectionnez     │
│                                        │
│ Branch                                 │
│ [main]                                │
│                                        │
│ Build Command                          │
│ [npm install                ]         │
│                                        │
│ Start Command                          │
│ [node server.js             ]         │
│                                        │
└────────────────────────────────────────┘
```

---

## ÉTAPE 9 : Variables d'environnement

Cliquez sur : **"Advanced"** → **"Add Environment Variable"**

```
NODE_ENV : production
SESSION_SECRET : gopostal_secure_secret_123
```

Répétez pour les deux.

---

## ÉTAPE 10 : Déployer

```
┌──────────────────────────────┐
│    [Deploy Web Service]      │ ← Cliquez
└──────────────────────────────┘
```

**Attendez 3-5 minutes**...

```
🎉 Deployment successful!
Your URL: https://gopostal-site.onrender.com
```

---

## 🧪 Testez votre site

### 1️⃣ Admin Panel
```
URL: https://gopostal-site.onrender.com/pages/admin.html
Username: admin
Password: password
```

Cliquez sur :
- **"Dashboard"** → Vérifiez les statistiques ✓
- **"Suivi des Colis"** → Changez un statut ✓
- **"Compte Client"** → Créez un client ✓
- **"Stock"** → Ajoutez un article ✓
- **"Employés"** → Créez un employé ✓

### 2️⃣ Client Shop (après création d'un client)
```
URL: https://gopostal-site.onrender.com/pages/shop-client.html
Username: (votre client)
Password: (votre mot de passe)
```

Vérifiez que la boutique affiche les articles ✓

### 3️⃣ Tracking
```
URL: https://gopostal-site.onrender.com/pages/tracking.html
```

Entrez : `GOPOSTAL2026001`

Vérifiez que les infos s'affichent ✓

---

## ✨ Mises à jour futures

À chaque modification locale :

```powershell
git add .
git commit -m "Votre message"
git push origin main
```

**Render redéploiera automatiquement !** ⚡

---

## 🎉 Bravo !

Votre site GoPostal est maintenant **EN LIGNE** ! 🚀

```
Local → GitHub → Render → LIVE ✨
```

---

## 📝 Conseils importants

⚠️ **Les données en mémoire sont perdues au redémarrage**

Si vous voulez garder les données :
1. Créez un compte MongoDB Atlas (gratuit)
2. Connectez-le à votre app
3. Modifiez `server.js` pour utiliser la base de données

Voir le fichier : `GUIDE_RENDER_RAPIDE.md` pour plus d'infos.

---

## 🆘 Problèmes ?

1. **Allez sur votre Dashboard Render**
2. **Cliquez sur votre service**
3. **Cliquez sur "Logs"**
4. **Cherchez les messages d'erreur**

Consultez aussi : `GUIDE_RENDER_RAPIDE.md`

---

## ✅ Checklist finale

- [ ] Git initialisé
- [ ] Code pushé sur GitHub
- [ ] Repository visible sur GitHub
- [ ] Compte Render créé
- [ ] Web Service créé et connecté
- [ ] Build command : `npm install`
- [ ] Start command : `node server.js`
- [ ] Variables d'environnement ajoutées
- [ ] Déploiement réussi
- [ ] Accès à votre URL
- [ ] Admin panel accessible
- [ ] Client créé avec succès
- [ ] Boutique affiche les articles
- [ ] Suivi de colis fonctionne

🎉 **SI TOUT EST COCHÉ, VOUS AVEZ RÉUSSI !**
