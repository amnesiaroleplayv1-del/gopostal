const express = require('express');
const bcrypt = require('bcrypt');
const session = require('express-session');
const bodyParser = require('body-parser');
const axios = require('axios');
const path = require('path');
const fs = require('fs');
const http = require('http');
const { Server } = require('socket.io');
const { Client, GatewayIntentBits } = require('discord.js');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Discord bot setup
const discordClient = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent] });
const DISCORD_TOKEN = 'YOUR_DISCORD_BOT_TOKEN';
const DISCORD_CHANNEL_ID = 'YOUR_DISCORD_CHANNEL_ID';

discordClient.once('ready', () => {
    console.log(`Logged in as ${discordClient.user.tag}!`);
});

discordClient.login(DISCORD_TOKEN);

// ===== DATABASE EN MÉMOIRE =====
// Packages de suivi
const trackedPackages = {
    'GOPOSTAL2026001': { status: 'Livré', location: 'Liège, Belgique', date: new Date(), weight: '2.5 kg' },
    'GOPOSTAL2026002': { status: 'En transit', location: 'Bruxelles', date: new Date(Date.now() - 86400000), weight: '1.2 kg' },
    'GOPOSTAL2026003': { status: 'En attente de collecte', location: 'Entrepôt GoPostal', date: new Date(Date.now() - 172800000), weight: '5.0 kg' },
    'GOPOSTAL2026004': { status: 'Livré', location: 'Arlon', date: new Date(Date.now() - 259200000), weight: '3.3 kg' }
};

// Utilisateurs (client + admin)
const users = [
    { id: 1, username: 'admin', password: '$2b$10$examplehashedpassword', email: 'admin@gopostal.com', role: 'admin' },
    { id: 2, username: 'demo', password: '$2b$10$demopassword', email: 'demo@gopostal.com', role: 'admin' }
];

// Comptes clients avec leurs boutiques
const clientAccounts = [
    { id: 101, username: 'client1', password: '$2b$10$client1hash', email: 'client1@company.com', category: 'electronique', companyName: 'Tech Store' },
    { id: 102, username: 'client2', password: '$2b$10$client2hash', email: 'client2@company.com', category: 'vetements', companyName: 'Fashion Co' },
    { id: 103, username: 'client3', password: '$2b$10$client3hash', email: 'client3@company.com', category: 'alimentaire', companyName: 'FoodMarket' }
];

// Catégories et articles de boutique
const shopCategories = {
    electronique: {
        name: 'Électronique',
        items: [
            { id: 1, name: 'Ordinateur Portable', price: 899.99, description: 'Portable haute performance' },
            { id: 2, name: 'Souris Wireless', price: 29.99, description: 'Souris sans fil confortable' },
            { id: 3, name: 'Clavier Mécanique', price: 149.99, description: 'Clavier gamer RGB' }
        ]
    },
    vetements: {
        name: 'Vêtements',
        items: [
            { id: 1, name: 'T-Shirt Premium', price: 39.99, description: 'T-shirt 100% coton' },
            { id: 2, name: 'Jeans Classique', price: 79.99, description: 'Jeans coupe confortable' },
            { id: 3, name: 'Veste Hiver', price: 159.99, description: 'Veste imperméable' }
        ]
    },
    alimentaire: {
        name: 'Alimentaire',
        items: [
            { id: 1, name: 'Café Premium', price: 12.99, description: 'Café moulu arabica' },
            { id: 2, name: 'Chocolat Noir', price: 8.99, description: 'Chocolat 70% cacao' },
            { id: 3, name: 'Miel Biologique', price: 15.99, description: 'Miel pur brut' }
        ]
    }
};

// ===== MIDDLEWARE =====
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname)));

app.use(session({
    secret: process.env.SESSION_SECRET || 'secure_gopostal_secret',
    resave: false,
    saveUninitialized: true,
    cookie: { 
        secure: process.env.NODE_ENV === 'production',
        httpOnly: true,
        maxAge: 1000 * 60 * 60 * 24
    }
}));

// Set view engine
app.set('views', path.join(__dirname, 'pages'));
app.set('view engine', 'html');
app.engine('html', (filepath, options, callback) => {
    fs.readFile(filepath, 'utf8', callback);
});

// ===== DISCORD WEBHOOK =====
const DISCORD_WEBHOOK_ID = process.env.DISCORD_WEBHOOK_ID || '1457358009511706654';
const DISCORD_WEBHOOK_URL = `https://discord.com/api/webhooks/${DISCORD_WEBHOOK_ID}/${process.env.DISCORD_WEBHOOK_TOKEN || 'YOUR_TOKEN'}`;

async function sendToDiscord(data) {
    try {
        const embed = {
            title: '📋 New Client Registration',
            color: 12550272,
            fields: [
                { name: 'Full Name', value: data.fullName, inline: true },
                { name: 'Company', value: data.companyName, inline: true },
                { name: 'Grade', value: data.grade, inline: true },
                { name: 'Specialties', value: data.specialties, inline: false },
                { name: 'Description', value: data.description, inline: false },
                { name: 'Order Volume', value: data.orderVolume, inline: true },
                { name: 'Order Count', value: String(data.orderCount), inline: true }
            ],
            footer: { text: 'GoPostal Client Registration' },
            timestamp: new Date().toISOString()
        };

        await axios.post(DISCORD_WEBHOOK_URL, { embeds: [embed] });
        return true;
    } catch (error) {
        console.error('Discord error:', error.message);
        return false;
    }
}

// ===== ROUTE HANDLERS =====

// HOME PAGE
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// PAGE: TRACKING
app.get('/tracking', (req, res) => {
    res.sendFile(path.join(__dirname, 'pages/tracking.html'));
});

// PAGE: LOGIN
app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, 'pages/login.html'));
});

// PAGE: BECOME CLIENT
app.get('/become-client', (req, res) => {
    res.sendFile(path.join(__dirname, 'pages/become-client.html'));
});

// PAGE: CAREERS
app.get('/careers', (req, res) => {
    res.sendFile(path.join(__dirname, 'pages/careers.html'));
});

// PAGE: ABOUT
app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, 'pages/about.html'));
});

// PAGE: FAQ
app.get('/faq', (req, res) => {
    res.sendFile(path.join(__dirname, 'pages/faq.html'));
});

// PAGE: CART
app.get('/cart', (req, res) => {
    if (!req.session.userId) {
        return res.redirect('/login');
    }
    res.sendFile(path.join(__dirname, 'pages/cart.html'));
});

// PAGE: BOUTIQUE (Protégée - nécessite authentification)
app.get('/shop', (req, res) => {
    if (!req.session.userId) {
        return res.redirect('/login');
    }
    // Affiche la boutique personnalisée du client
    res.sendFile(path.join(__dirname, 'pages/shop-client.html'));
});

// PAGE: ADMIN (Protégée - admin uniquement)
app.get('/admin', (req, res) => {
    if (!req.session.userId || req.session.userType !== 'admin') {
        return res.redirect('/');
    }
    res.sendFile(path.join(__dirname, 'pages/admin.html'));
});

// ===== API ENDPOINTS =====

// TRACK PACKAGE
function generateTrackingNumber() {
    const randomDigits = Math.floor(1000000 + Math.random() * 9000000);
    return `GP${randomDigits}`;
}

app.post('/api/track', (req, res) => {
    const { trackingNumber } = req.body;

    if (!trackingNumber || !/^GP\d{7}$/.test(trackingNumber)) {
        return res.status(400).json({ success: false, message: 'Numéro de suivi invalide. Format attendu: GP suivi de 7 chiffres.' });
    }

    const packageData = trackedPackages[trackingNumber];
    if (!packageData) {
        return res.status(404).json({ success: false, message: 'Aucun colis trouvé pour ce numéro de suivi.' });
    }

    res.json({ success: true, trackingNumber, ...packageData });
});

// LOGIN - Supports both admin and clients
app.post('/api/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ success: false, message: 'Identifiant et mot de passe requis' });
        }

        // Vérification des comptes admin (GoPostal)
        let user = users.find(u => u.username === username);
        let userType = 'admin';

        // Vérification des comptes clients (entreprises)
        if (!user) {
            user = clientAccounts.find(u => u.username === username);
            userType = 'client';
        }

        if (!user || user.password !== password) {
            return res.status(401).json({ success: false, message: 'Identifiants invalides' });
        }

        req.session.userId = user.id;
        req.session.username = user.username;
        req.session.userType = userType;
        req.session.category = user.category || null;
        req.session.companyName = user.companyName || null;

        res.json({ 
            success: true, 
            message: 'Connexion réussie',
            username: user.username,
            userType: userType,
            companyName: user.companyName || 'GoPostal'
        });
    } catch (error) {
        console.error('Erreur login:', error);
        res.status(500).json({ success: false, message: 'Erreur serveur' });
    }
});

// LOGOUT
app.post('/api/logout', (req, res) => {
    req.session.destroy(err => {
        if (err) {
            return res.status(500).json({ success: false, message: 'Déconnexion échouée' });
        }
        res.json({ success: true, message: 'Déconnexion réussie' });
    });
});

app.get('/api/auth-status', (req, res) => {
    res.json({
        loggedIn: !!req.session.userId,
        username: req.session.username || null,
        userType: req.session.userType || null,
        category: req.session.category || null,
        companyName: req.session.companyName || null
    });
});

// CLIENT REGISTRATION
app.post('/api/register-client', async (req, res) => {
    try {
        const { fullName, companyName, grade, specialties, description, orderVolume, orderCount } = req.body;

        // Validation
        if (!fullName || !companyName || !grade || !specialties || !description || !orderVolume || !orderCount) {
            return res.status(400).json({ success: false, message: 'Tous les champs sont requis' });
        }

        const discordSuccess = await sendToDiscord({
            fullName, companyName, grade, specialties, description, orderVolume, orderCount
        });

        if (discordSuccess) {
            res.json({ success: true, message: 'Inscription réussie!' });
        } else {
            res.status(500).json({ success: false, message: 'Inscription échouée' });
        }
    } catch (error) {
        console.error('Erreur enregistrement:', error);
        res.status(500).json({ success: false, message: 'Erreur serveur' });
    }
});

// ===== ENDPOINTS BOUTIQUE =====

// GET - Articles de la boutique personnalisée du client connecté
app.get('/api/shop/items', (req, res) => {
    if (!req.session.userId || !req.session.category) {
        return res.status(401).json({ success: false, message: 'Non autorisé' });
    }

    const category = req.session.category;
    const categoryData = shopCategories[category];

    if (!categoryData) {
        return res.status(404).json({ success: false, message: 'Catégorie non trouvée' });
    }

    res.json({
        success: true,
        category: category,
        categoryName: categoryData.name,
        companyName: req.session.companyName,
        items: categoryData.items
    });
});

// GET - Catégories (pour admin uniquement)
app.get('/api/shop/categories', (req, res) => {
    if (!req.session.userId || req.session.userType !== 'admin') {
        return res.status(401).json({ success: false, message: 'Accès administrateur requis' });
    }

    const categories = Object.keys(shopCategories).map(key => ({
        id: key,
        name: shopCategories[key].name,
        itemCount: shopCategories[key].items.length
    }));

    res.json({ success: true, categories });
});

// GET - Tous les comptes clients (pour admin uniquement)
app.get('/api/admin/clients', (req, res) => {
    if (!req.session.userId || req.session.userType !== 'admin') {
        return res.status(401).json({ success: false, message: 'Accès administrateur requis' });
    }

    const clients = clientAccounts.map(c => ({
        id: c.id,
        username: c.username,
        email: c.email,
        companyName: c.companyName,
        category: c.category
    }));

    res.json({ success: true, clients });
});

// POST - Créer un nouveau compte client (admin uniquement)
app.post('/api/admin/create-client', async (req, res) => {
    if (!req.session.userId || req.session.userType !== 'admin') {
        return res.status(401).json({ success: false, message: 'Accès administrateur requis' });
    }

    const { username, password, email, companyName, category } = req.body;

    if (!username || !password || !email || !companyName || !category) {
        console.error('Données manquantes pour la création du client');
        return res.status(400).json({ success: false, message: 'Tous les champs sont requis' });
    }

    if (!shopCategories[category]) {
        console.error(`Catégorie invalide : ${category}`);
        return res.status(400).json({ success: false, message: 'Catégorie invalide' });
    }

    if (clientAccounts.find(c => c.username === username)) {
        console.error(`Identifiant déjà utilisé : ${username}`);
        return res.status(400).json({ success: false, message: 'Cet identifiant existe déjà' });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        const newClient = {
            id: Math.max(...clientAccounts.map(c => c.id), 100) + 1,
            username,
            password: hashedPassword,
            email,
            companyName,
            category
        };

        clientAccounts.push(newClient);

        console.log(`✅ Client créé : ${username}`);
        res.json({
            success: true,
            message: 'Compte client créé avec succès',
            client: {
                id: newClient.id,
                username: newClient.username,
                email: newClient.email,
                companyName: newClient.companyName,
                category: newClient.category
            }
        });
    } catch (error) {
        console.error('Erreur lors de la création du client:', error);
        res.status(500).json({ success: false, message: 'Erreur serveur' });
    }
});

// DELETE - Supprimer un compte client (admin uniquement)
app.delete('/api/admin/clients/:id', (req, res) => {
    if (!req.session.userId || req.session.userType !== 'admin') {
        return res.status(401).json({ success: false, message: 'Accès administrateur requis' });
    }

    const clientId = parseInt(req.params.id);
    const index = clientAccounts.findIndex(c => c.id === clientId);

    if (index === -1) {
        return res.status(404).json({ success: false, message: 'Client non trouvé' });
    }

    clientAccounts.splice(index, 1);
    res.json({ success: true, message: 'Client supprimé' });
});

// SEARCH
app.post('/api/search', (req, res) => {
    try {
        const { query } = req.body;

        if (!query) {
            return res.json({ success: false, results: [] });
        }

        const results = {
            packages: Object.keys(trackedPackages).filter(key => key.includes(query.toUpperCase())),
            pages: ['suivi', 'faq', 'carriere', 'a-propos', 'boutique'].filter(page => page.includes(query.toLowerCase()))
        };

        res.json({ success: true, results });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Erreur recherche' });
    }
});

// DASHBOARD ADMIN
app.get('/api/admin/dashboard', (req, res) => {
    if (!req.session || req.session.role !== 'admin') {
        return res.status(403).json({ error: 'Accès refusé' });
    }

    const pendingPackages = Object.values(trackedPackages).filter(pkg => pkg.status === 'En attente').length;
    const inProgressPackages = Object.values(trackedPackages).filter(pkg => pkg.status === 'En cours').length;
    const deliveredPackages = Object.values(trackedPackages).filter(pkg => pkg.status === 'Livré').length;

    const dashboardData = {
        pendingPackages,
        inProgressPackages,
        deliveredPackages,
        totalOrders: pendingPackages + inProgressPackages + deliveredPackages,
        revenueDay: 150.75, // Exemple statique
        revenueTotal: 15000.00,
        recentActivity: [
            { time: '10:00', type: 'Livraison', details: 'Colis GP1234567 livré' },
            { time: '11:30', type: 'Commande', details: 'Nouvelle commande créée' },
            { time: '14:15', type: 'Mise à jour', details: 'Colis GP7654321 en cours de livraison' }
        ]
    };

    res.json({ success: true, dashboard: dashboardData });
});

// ===== TRACKING ENDPOINTS =====

// ===== ADMIN ENDPOINTS =====

// 1. DASHBOARD
app.get('/api/admin/dashboard', (req, res) => {
    if (!req.session || req.session.role !== 'admin') {
        return res.status(403).json({ error: 'Accès refusé' });
    }

    const packageData = Object.values(trackedPackages);
    const pendingPackages = packageData.filter(p => p.status === 'En attente de collecte').length;
    const inTransitPackages = packageData.filter(p => p.status === 'En transit').length;
    const deliveredPackages = packageData.filter(p => p.status === 'Livré').length;
    
    const totalOrders = Object.keys(trackedPackages).length;
    const revenueDay = Math.random() * 500 + 200;
    const revenueTotal = totalOrders * 45;

    const recentActivity = [
        { time: '09:30', type: 'Livraison', details: 'Colis GP12345 livré à Jean Dupont' },
        { time: '08:15', type: 'Création', details: 'Nouveau client "Fashion Co" enregistré' },
        { time: '07:45', type: 'Stock', details: '5 articles Électronique ajoutés' },
        { time: '06:30', type: 'Employé', details: 'Pierre Durand a livré 12 colis' }
    ];

    res.json({
        pendingPackages,
        inTransitPackages,
        deliveredPackages,
        totalOrders,
        revenueDay,
        revenueTotal,
        recentActivity
    });
});

// 2. SUIVI DES COLIS
const packagesData = [];

app.get('/api/admin/tracking', (req, res) => {
    if (!req.session || req.session.role !== 'admin') {
        return res.status(403).json({ error: 'Accès refusé' });
    }

    const packages = [
        { trackingNumber: 'GP2026001', clientName: 'Jean Dupont', status: 'livre', date: new Date() },
        { trackingNumber: 'GP2026002', clientName: 'Marie Curie', status: 'livraison', date: new Date(Date.now() - 86400000) },
        { trackingNumber: 'GP2026003', clientName: 'Tech Store', status: 'pris', date: new Date(Date.now() - 172800000) },
        { trackingNumber: 'GP2026004', clientName: 'Fashion Co', status: 'retarde', date: new Date(Date.now() - 259200000) }
    ];

    res.json({ packages });
});

app.put('/api/admin/tracking/:trackingNumber', (req, res) => {
    if (!req.session || req.session.role !== 'admin') {
        return res.status(403).json({ error: 'Accès refusé' });
    }

    const { trackingNumber } = req.params;
    const { status } = req.body;

    console.log(`✅ Mise à jour du statut pour ${trackingNumber} à ${status}`);
    res.json({ success: true, message: 'Statut mis à jour' });
});

app.post('/api/admin/tracking/:trackingNumber/notify', (req, res) => {
    if (!req.session || req.session.role !== 'admin') {
        return res.status(403).json({ error: 'Accès refusé' });
    }

    const { trackingNumber } = req.params;
    console.log(`📧 Notification envoyée pour le colis ${trackingNumber}`);
    res.json({ success: true, message: 'Client notifié' });
});

// 3. COMPTES CLIENTS
let clientIdCounter = 104;

app.get('/api/admin/clients', (req, res) => {
    if (!req.session || req.session.role !== 'admin') {
        return res.status(403).json({ error: 'Accès refusé' });
    }

    res.json({ clients: clientAccounts });
});

app.post('/api/admin/clients', (req, res) => {
    if (!req.session || req.session.role !== 'admin') {
        return res.status(403).json({ error: 'Accès refusé' });
    }

    const { username, email, password, companyName, category } = req.body;

    if (!username || !email || !password || !companyName || !category) {
        return res.status(400).json({ error: 'Données manquantes' });
    }

    const newClient = {
        id: clientIdCounter++,
        username,
        password,
        email,
        companyName,
        category
    };

    clientAccounts.push(newClient);
    console.log(`✅ Nouveau client créé: ${username}`);
    res.json({ success: true, client: newClient });
});

app.delete('/api/admin/clients/:id', (req, res) => {
    if (!req.session || req.session.role !== 'admin') {
        return res.status(403).json({ error: 'Accès refusé' });
    }

    const id = parseInt(req.params.id);
    const index = clientAccounts.findIndex(c => c.id === id);

    if (index !== -1) {
        const deleted = clientAccounts.splice(index, 1);
        console.log(`🗑️ Client supprimé: ${deleted[0].username}`);
        res.json({ success: true });
    } else {
        res.status(404).json({ error: 'Client non trouvé' });
    }
});

// 4. STOCK
let stockIdCounter = 10;
const stockItems = [
    { id: 1, name: 'Ordinateur Portable', category: 'electronique', price: 899.99, quantity: 15, image: '' },
    { id: 2, name: 'Souris Wireless', category: 'electronique', price: 29.99, quantity: 50, image: '' },
    { id: 3, name: 'T-Shirt Premium', category: 'vetements', price: 39.99, quantity: 120, image: '' },
    { id: 4, name: 'Jeans Classique', category: 'vetements', price: 79.99, quantity: 85, image: '' },
    { id: 5, name: 'Café Premium', category: 'alimentaire', price: 12.99, quantity: 200, image: '' },
];

app.get('/api/admin/stock', (req, res) => {
    if (!req.session || req.session.userType !== 'admin') {
        return res.status(403).json({ error: 'Accès refusé' });
    }

    res.json({ success: true, items: stockItems });
});

app.post('/api/admin/stock', (req, res) => {
    if (!req.session || req.session.userType !== 'admin') {
        return res.status(403).json({ error: 'Accès refusé' });
    }

    const { name, category, price, quantity } = req.body;

    if (!name || !category || !price || !quantity) {
        return res.status(400).json({ error: 'Données manquantes' });
    }

    const newItem = {
        id: stockIdCounter++,
        name,
        category,
        price: parseFloat(price),
        quantity: parseInt(quantity),
        image: ''
    };

    stockItems.push(newItem);
    console.log(`✅ Article ajouté: ${name}`);
    res.json({ success: true, item: newItem });
});

// 5. EMPLOYÉS
let employeeIdCounter = 5;
const employees = [
    { id: 1, name: 'Pierre Durand', email: 'pierre@gopostal.com', phone: '0473123456', commission: 5, packagesWeek: 45, packagesTotal: 320, revenueWeek: 225, revenueTotal: 1600 },
    { id: 2, name: 'Sophie Moreau', email: 'sophie@gopostal.com', phone: '0473654321', commission: 5, packagesWeek: 38, packagesTotal: 280, revenueWeek: 190, revenueTotal: 1400 },
    { id: 3, name: 'Marc Lefevre', email: 'marc@gopostal.com', phone: '0473987654', commission: 5, packagesWeek: 52, packagesTotal: 410, revenueWeek: 260, revenueTotal: 2050 },
    { id: 4, name: 'Luc Dubois', email: 'luc@gopostal.com', phone: '0473111111', commission: 5, packagesWeek: 41, packagesTotal: 295, revenueWeek: 205, revenueTotal: 1475 }
];

app.get('/api/admin/employees', (req, res) => {
    if (!req.session || req.session.userType !== 'admin') {
        return res.status(403).json({ error: 'Accès refusé' });
    }

    res.json({ success: true, employees });
});

app.post('/api/admin/employees', (req, res) => {
    if (!req.session || req.session.userType !== 'admin') {
        return res.status(403).json({ error: 'Accès refusé' });
    }

    const { name, email, phone, commission } = req.body;

    if (!name || !email || !phone || !commission) {
        return res.status(400).json({ error: 'Données manquantes' });
    }

    const newEmployee = {
        id: employeeIdCounter++,
        name,
        email,
        phone,
        commission,
        packagesWeek: 0,
        packagesTotal: 0,
        revenueWeek: 0,
        revenueTotal: 0
    };

    employees.push(newEmployee);
    console.log(`✅ Employé créé: ${name}`);
    res.json({ success: true, employee: newEmployee });
});

// UPDATE PACKAGE STATUS
app.post('/api/admin/update-package', (req, res) => {
    if (!req.session || req.session.userType !== 'admin') {
        return res.status(403).json({ error: 'Accès refusé' });
    }

    const { trackingNumber, status } = req.body;

    if (!trackingNumber || !status) {
        return res.status(400).json({ error: 'Numéro de suivi et statut requis' });
    }

    const packageData = trackedPackages[trackingNumber];

    if (!packageData) {
        return res.status(404).json({ error: 'Colis non trouvé' });
    }

    packageData.status = status;

    console.log(`✅ Statut mis à jour pour le colis ${trackingNumber}: ${status}`);
    res.json({ success: true, package: packageData });
});

// ===== ERROR HANDLING =====
app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, '404.html'));
});

app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(500).json({ error: 'Internal server error' });
});

// ===== START SERVER =====
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`\n🚀 GoPostal Server running on http://localhost:${PORT}`);
    console.log(`📬 Ready to receive requests...\n`);
});

// WebSocket setup
io.on('connection', (socket) => {
    console.log('A user connected');

    socket.on('chatMessage', (message) => {
        console.log('Message received:', message);

        // Broadcast message to all clients
        io.emit('chatMessage', message);

        // Send message to Discord
        const channel = discordClient.channels.cache.get(DISCORD_CHANNEL_ID);
        if (channel) {
            channel.send(message);
        }
    });

    socket.on('disconnect', () => {
        console.log('A user disconnected');
    });
});