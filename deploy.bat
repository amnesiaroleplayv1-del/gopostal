@echo off
REM 🚀 SCRIPT DE DEPLOIEMENT RAPIDE GOPOSTAL

echo.
echo ================================================
echo    GoPostal - Preparation pour le deploiement
echo ================================================
echo.

echo Initialisation du repository Git...
git init

echo Ajout de tous les fichiers...
git add .

echo Commit initial...
git commit -m "GoPostal - Production ready with admin panel, client system, stock management, and tracking"

echo.
echo ================================================
echo  ✅ Votre code est pret pour GitHub!
echo ================================================
echo.
echo 🔗 PROCHAINES ETAPES :
echo.
echo 1. Creez un repository sur GitHub :
echo    https://github.com/new
echo.
echo 2. Executez ces commandes :
echo    git branch -M main
echo    git remote add origin https://github.com/VOTRE_USERNAME/gopostal-site.git
echo    git push -u origin main
echo.
echo 3. Allez sur https://render.com et connectez-vous
echo.
echo 4. Creez un nouveau Web Service depuis votre repository
echo.
echo ================================================
echo.
pause
