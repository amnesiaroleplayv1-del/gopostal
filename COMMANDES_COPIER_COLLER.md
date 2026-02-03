# 💻 COMMANDES PRÊTES À COPIER-COLLER

## ⚠️ AVANT DE COMMENCER
Remplacez `VOTRE_USERNAME` par votre vrai username GitHub !

---

## 📝 ÉTAPE 1 : INITIALISER GIT

```powershell
cd "c:\Users\kraiz\Desktop\site gopostal"
git init
git add .
git commit -m "GoPostal - Production ready"
```

### Attendu:
```
main created with X files
```

---

## 🌐 ÉTAPE 2 : GITHUB

1. Allez sur https://github.com/new
2. Remplissez :
   - **Repository name** : `gopostal-site`
   - Cochez **Public**
3. Cliquez **Create repository**

---

## 🔗 ÉTAPE 3 : POUSSER LE CODE

**IMPORTANT**: Remplacez `VOTRE_USERNAME` ci-dessous !

```powershell
git branch -M main
git remote add origin https://github.com/VOTRE_USERNAME/gopostal-site.git
git push -u origin main
```

### Attendu:
```
✓ Creating remote
✓ Everything up-to-date
```

---

## 🎯 ÉTAPE 4 : RENDER

1. Allez sur https://render.com
2. Cliquez **Sign Up** (ou Sign In)
3. Autorisez l'accès GitHub

---

## ⚙️ ÉTAPE 5 : DÉPLOYER

1. Dashboard Render → **New +** → **Web Service**
2. Sélectionnez **gopostal-site**
3. Cliquez **Connect**

### Configurez:
```
Name: gopostal-site
Runtime: Node
Region: Frankfurt (EU) [ou Paris]
Branch: main
Build Command: npm install
Start Command: node server.js
```

### Cliquez Advanced et ajoutez les variables:
```
NODE_ENV = production
SESSION_SECRET = gopostal_secure_secret_production
```

Cliquez **Deploy**

---

## ⏳ ATTENDEZ 5 MINUTES

Render affichera:
```
✓ Deploy successful
🔗 https://gopostal-site.onrender.com
```

---

## 🧪 ÉTAPE 6 : TESTER

### Admin Panel
```
https://gopostal-site.onrender.com/pages/admin.html
```

Identifiants:
```
Username: admin
Password: password
```

### Créer un client
1. Allez à **"Compte Client"**
2. Cliquez **"➕ Ajouter un Client"**
3. Remplissez:
   ```
   Username: testclient
   Email: test@example.com
   Password: Test123!
   Entreprise: Test Company
   Catégorie: electronique
   ```
4. Cliquez **Créer**

### Tester la boutique
```
https://gopostal-site.onrender.com/pages/shop-client.html
```

Identifiants du client créé:
```
Username: testclient
Password: Test123!
```

### Tester le suivi
```
https://gopostal-site.onrender.com/pages/tracking.html
```

Entrez:
```
GOPOSTAL2026001
```

---

## 🔄 MISES À JOUR FUTURES

Chaque fois que vous modifiez votre code:

```powershell
cd "c:\Users\kraiz\Desktop\site gopostal"
git add .
git commit -m "Votre message"
git push origin main
```

**Render redéploiera automatiquement !** ✨

---

## ❌ PROBLÈMES ?

### Erreur Git
```powershell
# Vérifiez que vous êtes au bon endroit
cd "c:\Users\kraiz\Desktop\site gopostal"

# Vérifiez la remote
git remote -v

# Devrait afficher:
# origin  https://github.com/VOTRE_USERNAME/gopostal-site.git (fetch)
# origin  https://github.com/VOTRE_USERNAME/gopostal-site.git (push)
```

### Erreur Render
1. Allez à votre Dashboard Render
2. Sélectionnez votre service
3. Cliquez **Logs**
4. Cherchez les erreurs rouges

### Besoin d'aide ?
Consultez `GUIDE_RENDER_RAPIDE.md` ou `TROUBLESHOOTING.md`

---

## ✅ CHECKLIST FINALE

- [ ] Git initialisé
- [ ] Code pushé sur GitHub
- [ ] Repository visible sur GitHub
- [ ] Render account créé
- [ ] Web Service créé
- [ ] Build réussi
- [ ] Accès à l'URL
- [ ] Admin panel fonctionne
- [ ] Client créé
- [ ] Boutique fonctionne
- [ ] Suivi fonctionne

🎉 **SI TOUT EST COCHÉ, C'EST BON !**

---

## 💡 ASTUCES

### Voir votre URL Render
```
Dashboard → Service → Settings → Domains
```

### Voir les logs en direct
```
Dashboard → Service → Logs
```

### Redéployer manuellement
```
Dashboard → Service → Manual Deploys → Deploy latest
```

### Changer les variables
```
Dashboard → Service → Environment
```

---

## 🎉 FÉLICITATIONS !

Votre site GoPostal est maintenant en ligne ! 🚀

```
Local → GitHub → Render → LIVE ✨
```

Partagez votre URL:
```
https://gopostal-site.onrender.com
```

---

## 📞 SUPPORT

- **Problème ?** → Consultez `TROUBLESHOOTING.md`
- **Besoin d'explications ?** → Lisez `GUIDE_RENDER_RAPIDE.md`
- **Vous avez des questions ?** → Relisez ce fichier

**Tout est documenté ! 📚**
