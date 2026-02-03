# 🔧 TROUBLESHOOTING - ERREURS ET SOLUTIONS

## ❌ "Build Failed"

### Causes possibles:
1. `npm install` échoue
2. Dépendances manquantes dans `package.json`
3. Erreur de syntaxe

### Solutions:
```bash
# Testez localement
npm install

# Vérifiez package.json
cat package.json

# Si erreur, réinstallez
rm -rf node_modules
npm install
```

---

## ❌ "Service is not responding"

### Causes possibles:
1. Port incorrect
2. `server.js` ne démarre pas
3. Erreur dans le code

### Solutions:
1. Vérifiez les **Logs Render**
   - Dashboard → Sélectionnez votre service
   - Cliquez sur "Logs"
   - Cherchez les messages d'erreur

2. Vérifiez que `server.js` a cette ligne:
```javascript
const PORT = process.env.PORT || 3000;
```

3. Vérifiez que le serveur démarre:
```bash
node server.js
```

4. Vérifiez `Procfile`:
```
web: node server.js
```

---

## ❌ "Git Push Failed"

### Causes:
1. Pas de clé SSH
2. Token GitHub expiré
3. URL repository incorrecte

### Solutions:
```bash
# Vérifiez que vous êtes dans le bon dossier
cd "c:\Users\kraiz\Desktop\site gopostal"

# Vérifiez la remote
git remote -v

# Si URL incorrecte:
git remote remove origin
git remote add origin https://github.com/VOTRE_USERNAME/gopostal-site.git

# Réessayez
git push -u origin main
```

---

## ❌ "Permission Denied"

### Causes:
1. Pas d'accès au repository
2. Token expiré

### Solutions:
```bash
# Reconnectez-vous à GitHub
git credential reject
git push -u origin main

# Ou utilisez un token GitHub
# https://github.com/settings/tokens
```

---

## ❌ Sessions/Cookies ne persistent pas

### Cause:
C'est normal ! Render redémarre souvent.

### Solutions:
1. Testez en mode incognito (pas de cookies locaux)
2. Attendez 1 minute après déploiement
3. Videz le cache du navigateur

### Pour garder les données:
Utilisez MongoDB Atlas (gratuit):
1. Créez un compte: https://www.mongodb.com/cloud/atlas
2. Créez un cluster gratuit
3. Copiez la chaîne de connexion
4. Ajoutez dans Render:
   ```
   MONGODB_URI = votre_chaine_de_connexion
   ```

---

## ❌ "Cannot GET /pages/admin.html"

### Causes:
1. Chemin incorrect
2. Fichier n'existe pas
3. Serveur ne sert pas les fichiers statiques

### Solutions:
```javascript
// Vérifiez dans server.js:
app.use(express.static(path.join(__dirname)));
```

Essayez:
- https://gopostal-site.onrender.com/pages/admin.html
- https://gopostal-site.onrender.com/index.html

---

## ❌ "EADDRINUSE: address already in use :::3000"

### Cause:
Un autre processus utilise le port 3000

### Solutions (Windows):
```powershell
# Trouvez le processus
netstat -ano | findstr :3000

# Tuez-le (remplacez PID)
taskkill /PID 1234 /F
```

### Solutions (Mac/Linux):
```bash
lsof -i :3000
kill -9 <PID>
```

---

## ❌ "Cannot find module 'express'"

### Cause:
`node_modules` manquants

### Solution:
```bash
npm install
```

---

## ❌ "Deployment Failed - Buildpack errors"

### Cause:
Render ne reconnaît pas l'application Node.js

### Solutions:
1. Vérifiez que `package.json` existe
2. Vérifiez que `server.js` existe
3. Vérifiez `Procfile`
4. Vérifiez que le build command est : `npm install`

---

## ❌ Admin panel charge mais rien ne s'affiche

### Causes:
1. Erreur JavaScript
2. API endpoints ne répondent pas
3. CORS issue

### Solutions:
1. Ouvrez DevTools: `F12`
2. Allez à "Console"
3. Cherchez les erreurs rouges
4. Vérifiez que les endpoints API fonctionnent:
   ```
   https://gopostal-site.onrender.com/api/admin/dashboard
   ```

---

## ❌ Créer un client échoue silencieusement

### Cause:
L'API ne répond pas

### Solutions:
1. Vérifiez les logs Render
2. Vérifiez DevTools Console (F12)
3. Testez manuellement l'endpoint:
   ```bash
   curl https://gopostal-site.onrender.com/api/admin/clients
   ```

---

## ❌ "CORS policy: blocked"

### Cause:
L'API bloque les requêtes cross-origin

### Solution:
Vérifiez que `server.js` a:
```javascript
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));
```

---

## ✅ CHECKLIST DE DEBUG

- [ ] Vérifiés les Logs Render
- [ ] Testé `npm install` localement
- [ ] Testé `node server.js` localement
- [ ] Vérifiés tous les fichiers existent
- [ ] Vérifiés `Procfile` et `package.json`
- [ ] Vérifiés les variables d'environnement
- [ ] Vidé le cache du navigateur
- [ ] Testé en mode incognito
- [ ] Attendu 5 minutes après déploiement

---

## 📞 TOUJOURS UTILE

1. **Render Logs**: Dashboard → Service → Logs
2. **DevTools Console**: F12 → Console
3. **Network Tab**: F12 → Network → Vérifiez les requêtes
4. **Server Logs**: PowerShell quand vous testez localement

---

## 🚀 SI TOUT ÉCHOUE

1. Redéployez:
   ```bash
   git add .
   git commit -m "fix"
   git push origin main
   ```

2. Recréez le Web Service depuis zéro

3. Consultez https://render.com/docs

---

## ✨ Vous avez résolu le problème ?

Mettez à jour votre code et poussez:
```bash
git add .
git commit -m "Fixed issue"
git push origin main
```

Render redéploiera automatiquement ! 🎉
