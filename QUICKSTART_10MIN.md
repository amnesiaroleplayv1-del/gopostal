# ⚡ SUPER RAPIDE - 10 MINUTES

## 1️⃣ OUVRIR POWERSHELL
```
Appuyez sur : Windows + R
Tapez : powershell
Appuyez sur : Enter
```

## 2️⃣ GIT
```powershell
cd "c:\Users\kraiz\Desktop\site gopostal"
git init
git add .
git commit -m "GoPostal ready"
```

## 3️⃣ GITHUB
- Allez sur https://github.com
- Inscrivez-vous
- Créez un repository : `gopostal-site`

## 4️⃣ POUSSER LE CODE
```powershell
git branch -M main
git remote add origin https://github.com/VOTRE_USERNAME/gopostal-site.git
git push -u origin main
```
*(Remplacez VOTRE_USERNAME)*

## 5️⃣ RENDER
- Allez sur https://render.com
- Inscrivez-vous avec GitHub
- Créez un Web Service
- Sélectionnez `gopostal-site`

## 6️⃣ CONFIGURER
| Champ | Valeur |
|-------|--------|
| Name | gopostal-site |
| Build | npm install |
| Start | node server.js |

## 7️⃣ VARIABLES
- NODE_ENV = production
- SESSION_SECRET = gopostal_secret_123

## 8️⃣ DÉPLOYER
Cliquez sur "Deploy" et attendez 5 min

## 9️⃣ TESTER
```
https://gopostal-site.onrender.com/pages/admin.html
Username: admin
Password: password
```

## ✅ CRÉER UN CLIENT
1. Connectez-vous (admin/password)
2. Allez à "Compte Client"
3. Cliquez "Ajouter"
4. Remplissez le formulaire
5. Validez

## 🧪 TESTER LA BOUTIQUE
```
https://gopostal-site.onrender.com/pages/shop-client.html
```
Utilisez les identifiants du client créé

---

## 📚 BESOIN D'AIDE ?
Lisez `GUIDE_RENDER_RAPIDE.md` ou `RENDER_STEPS_VISUELLES.md`

---

## 🎉 FAIT !
Votre site est en ligne ! 🚀
