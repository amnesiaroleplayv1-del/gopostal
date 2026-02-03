# 🧪 IDENTIFIANTS DE TEST - GOPOSTAL

## Comptes Admin (pour tester le panel admin)

### Admin 1
- **Username** : `admin`
- **Mot de passe** : `password`
- **Email** : admin@gopostal.com
- **Rôle** : Administrateur

### Admin 2
- **Username** : `demo`
- **Mot de passe** : `password`
- **Email** : demo@gopostal.com
- **Rôle** : Administrateur

---

## Comptes Clients Existants (pour tester la boutique)

### Client 1 - Tech Store
- **Username** : `client1`
- **Mot de passe** : `password`
- **Email** : client1@company.com
- **Entreprise** : Tech Store
- **Catégorie** : Électronique

### Client 2 - Fashion Co
- **Username** : `client2`
- **Mot de passe** : `password`
- **Email** : client2@company.com
- **Entreprise** : Fashion Co
- **Catégorie** : Vêtements

### Client 3 - FoodMarket
- **Username** : `client3`
- **Mot de passe** : `password`
- **Email** : client3@company.com
- **Entreprise** : FoodMarket
- **Catégorie** : Alimentaire

---

## Numéros de Suivi (pour tester le tracking)

Ces numéros fonctionnent pour le suivi de colis :

| Numéro | Client | Statut | Poids |
|--------|--------|--------|-------|
| `GOPOSTAL2026001` | Jean Dupont | Livré | 2.5 kg |
| `GOPOSTAL2026002` | Marie Curie | En transit | 1.2 kg |
| `GOPOSTAL2026003` | Stock | En attente | 5.0 kg |
| `GOPOSTAL2026004` | Arlon | Livré | 3.3 kg |

---

## 🚀 Processus de Test Complet

### 1. Test du Panel Admin
```
URL: https://gopostal-site.onrender.com/pages/admin.html
Username: admin
Password: password
```

**À tester** :
- [ ] Connectez-vous
- [ ] Allez au Dashboard (vérifiez les statistiques)
- [ ] Allez à "Suivi des Colis" (changez un statut)
- [ ] Allez à "Compte Client" (créez un nouveau client)
- [ ] Allez à "Stock" (ajoutez un article)
- [ ] Allez à "Employés" (créez un employé)

### 2. Test de Création de Compte Client
**Dans le panel admin** :
- Accédez à "Compte Client"
- Cliquez sur "➕ Ajouter un Client"
- Remplissez :
  - **Username** : `testclient2026`
  - **Email** : `test@example.com`
  - **Password** : `TestPass123!`
  - **Entreprise** : `Test Company`
  - **Catégorie** : `electronique`
- Cliquez sur "✅ Créer"

### 3. Test de Connexion Client
```
URL: https://gopostal-site.onrender.com/pages/shop-client.html
Username: testclient2026
Password: TestPass123!
```

**À vérifier** :
- [ ] Vous vous connectez avec succès
- [ ] Vous voyez la boutique Électronique
- [ ] Les articles de la catégorie s'affichent
- [ ] Les prix sont corrects

### 4. Test de Suivi de Colis
```
URL: https://gopostal-site.onrender.com/pages/tracking.html
```

**À tester** :
- [ ] Entrez `GOPOSTAL2026001`
- [ ] Vérifiez que le statut s'affiche
- [ ] Vérifiez que la localisation s'affiche
- [ ] Entrez un numéro invalide et vérifiez le message d'erreur

### 5. Test de Stock
**Dans le panel admin** :
- Accédez à "Stock"
- Cliquez sur "➕ Ajouter un Article"
- Remplissez :
  - **Nom** : `Nouveau Produit Test`
  - **Catégorie** : `vetements`
  - **Prix** : `99.99`
  - **Quantité** : `50`
- Cliquez sur "✅ Ajouter"

**À vérifier** :
- [ ] L'article apparaît dans la liste
- [ ] Vous pouvez le supprimer

### 6. Test d'Employés
**Dans le panel admin** :
- Accédez à "Employés"
- Cliquez sur "➕ Ajouter un Employé"
- Remplissez :
  - **Nom** : `Test Employé`
  - **Email** : `employe@test.com`
  - **Téléphone** : `0473123456`
  - **Commission** : `5`
- Cliquez sur "✅ Créer"

**À vérifier** :
- [ ] L'employé apparaît dans la liste
- [ ] Vous pouvez le supprimer

---

## 📊 Scénario de Test Complet (15 minutes)

1. **Connexion Admin** (1 min)
2. **Création de Client** (2 min)
3. **Ajout d'Article Stock** (2 min)
4. **Création d'Employé** (1 min)
5. **Connexion Client** (2 min)
6. **Vérification Boutique** (2 min)
7. **Test Suivi Colis** (2 min)
8. **Test Dashboard** (1 min)
9. **Modifications Admin** (1 min)
10. **Suppression Test** (1 min)

---

## ✅ Résultat attendu

✅ Tous les identifiants fonctionnent
✅ Les statuts de colis se mettent à jour
✅ Les clients créés peuvent se connecter
✅ La boutique affiche les articles
✅ Le suivi de colis fonctionne
✅ Le dashboard affiche les statistiques
✅ Les employés s'ajoutent/suppriment
✅ Les articles de stock s'ajoutent/suppriment

## 🎉 Si tout fonctionne, votre site est PRÊT ! 🚀
