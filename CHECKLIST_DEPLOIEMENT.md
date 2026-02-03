# ✅ CHECKLIST PRÉ-DÉPLOIEMENT RENDER

## Avant de déployer, vérifiez que tout fonctionne localement

### 1. **Vérifications de base**
- [ ] Le serveur démarre sans erreur : `node server.js`
- [ ] Pas d'erreurs dans la console
- [ ] http://localhost:3000 est accessible
- [ ] http://localhost:3000/pages/admin.html charge correctement

### 2. **Authentification & Sécurité**
- [ ] Login admin fonctionne
- [ ] Session persiste correctement
- [ ] Les routes protégées rejettent les accès non authentifiés
- [ ] Les cookies sont sécurisés

### 3. **Panel Administrateur**
- [ ] Dashboard affiche les statistiques
- [ ] Suivi des colis : les statuts se mettent à jour
- [ ] Compte Client : création fonctionne
- [ ] Compte Client : suppression fonctionne
- [ ] Stock : ajout d'articles fonctionne
- [ ] Stock : suppression fonctionne
- [ ] Employés : création fonctionne
- [ ] Employés : suppression fonctionne

### 4. **Système Client**
- [ ] Les clients créés peuvent se connecter
- [ ] La boutique affiche les articles
- [ ] Les clients ne voient que leur catégorie

### 5. **Suivi de Colis**
- [ ] Le formulaire de suivi fonctionne
- [ ] Les numéros de suivi retournent les bonnes informations
- [ ] Les statuts s'affichent correctement

### 6. **Configuration Render**
- [ ] `Procfile` existe et contient : `web: node server.js`
- [ ] `package.json` a les bonnes dépendances
- [ ] `.env.production` est créé
- [ ] `SESSION_SECRET` est défini
- [ ] PORT est défini à 3000 ou process.env.PORT

### 7. **GitHub**
- [ ] Compte GitHub créé et connecté
- [ ] Repository créé sur GitHub
- [ ] Tous les fichiers sont pushés
- [ ] Pas de fichiers sensibles (mots de passe, tokens)

### 8. **Render**
- [ ] Compte Render créé
- [ ] Web Service connecté au bon repository
- [ ] Build command : `npm install`
- [ ] Start command : `node server.js`
- [ ] Variables d'environnement définies
- [ ] Region : Européenne (Frankfurt ou Paris)

---

## Déploiement

```bash
# 1. Préparer le code
git add .
git commit -m "Pre-deployment checklist complete"
git push origin main

# 2. Render redéploiera automatiquement
# Attendez 2-5 minutes

# 3. Testez votre site en ligne
# https://gopostal-site.onrender.com
```

---

## Tests post-déploiement

### Admin Panel
```
https://gopostal-site.onrender.com/pages/admin.html
```
- Créez un client de test
- Vérifiez le dashboard
- Testez la création d'articles de stock

### Client Panel
```
https://gopostal-site.onrender.com/pages/shop-client.html
```
- Connectez-vous avec le compte créé
- Vérifiez que la boutique fonctionne

### Tracking
```
https://gopostal-site.onrender.com/pages/tracking.html
```
- Entrez un numéro de suivi (ex: GOPOSTAL2026001)
- Vérifiez que les informations s'affichent

---

## 🎉 Si tout fonctionne

Félicitations ! Votre site GoPostal est maintenant en ligne ! 🚀

## ⚠️ Problèmes ?

Consultez les logs Render :
1. Dashboard Render
2. Sélectionnez votre service
3. Cliquez sur "Logs"
4. Cherchez les messages d'erreur
