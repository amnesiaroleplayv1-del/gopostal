// ===== NAVIGATION & SEARCH =====

// Navigation
function navigate(path) {
    window.location.href = path;
}

// Search bar
const searchBar = document.getElementById('searchBar');
const searchResults = document.getElementById('searchResults');

if (searchBar) {
    searchBar.addEventListener('keyup', async function(e) {
        const query = e.target.value.trim();
        
        if (query.length < 2) {
            searchResults.classList.remove('active');
            return;
        }

        try {
            const response = await fetch('/api/search', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ query })
            });

            const data = await response.json();
            
            if (data.success && data.results) {
                displaySearchResults(data.results, query);
                searchResults.classList.add('active');
            }
        } catch (error) {
            console.error('Erreur recherche:', error);
        }
    });
}

function displaySearchResults(results, query) {
    const resultsDiv = document.getElementById('searchResults');
    let html = '';

    if (results.packages && results.packages.length > 0) {
        html += '<div style="padding: 10px; font-weight: bold; color: #c41e3a;">📦 Colis</div>';
        results.packages.forEach(pkg => {
            html += `<div class="search-result-item"><a href="/tracking?id=${pkg}">${pkg}</a></div>`;
        });
    }

    if (results.pages && results.pages.length > 0) {
        html += '<div style="padding: 10px; font-weight: bold; color: #1a3a7a;">📄 Pages</div>';
        results.pages.forEach(page => {
            const pageNames = {
                'tracking': 'Suivi Colis',
                'faq': 'FAQ',
                'carriere': 'Carrières',
                'a-propos': 'À Propos',
                'boutique': 'Boutique'
            };
            html += `<div class="search-result-item"><a href="/${page}">${pageNames[page]}</a></div>`;
        });
    }

    if (!html) {
        html = '<div style="padding: 10px; color: #999;">Aucun résultat</div>';
    }

    resultsDiv.innerHTML = html;
}

// ===== AUTHENTICATION =====

async function checkAuthStatus() {
    try {
        const response = await fetch('/api/auth-status');
        const data = await response.json();

        const userBtn = document.querySelector('.user-btn');
        const headerRight = document.querySelector('.header-right');

        if (userBtn) {
            if (data.loggedIn) {
                if (data.userType === 'admin') {
                    userBtn.innerHTML = `👤 ${data.username} (GoPostal)`;
                    const adminPanelBtn = document.createElement('button');
                    adminPanelBtn.innerHTML = '📊 Panel Admin';
                    adminPanelBtn.className = 'admin-btn';
                    adminPanelBtn.onclick = () => window.location.href = '/admin';
                    headerRight.appendChild(adminPanelBtn);
                } else {
                    userBtn.innerHTML = `👤 ${data.username}`;

                    // Ajouter l'icône panier
                    const cartIcon = document.createElement('button');
                    cartIcon.innerHTML = '🛒 Panier';
                    cartIcon.className = 'cart-btn';
                    cartIcon.onclick = () => window.location.href = '/cart';
                    headerRight.appendChild(cartIcon);
                }
            } else {
                userBtn.innerHTML = '👤 Connexion';
                userBtn.onclick = function() { openLoginModal(); };
            }
        }
    } catch (error) {
        console.error('Erreur vérification auth:', error);
    }
}

function openLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.style.display = 'block';
    }
}

function closeLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

async function submitLogin(e) {
    e.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorMsg = document.getElementById('loginError');

    errorMsg.textContent = '';

    try {
        const response = await fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (data.success) {
            alert('✅ Connexion réussie!');
            closeLoginModal();
            checkAuthStatus();
            document.getElementById('loginForm').reset();
            
            // Redirect based on user type
            if (data.userType === 'admin') {
                setTimeout(() => window.location.href = '/admin', 1000);
            } else if (data.userType === 'client') {
                setTimeout(() => window.location.href = '/shop', 1000);
            }
        } else {
            errorMsg.textContent = data.message || 'Connexion échouée';
            errorMsg.style.color = 'red';
        }
    } catch (error) {
        console.error('Erreur login:', error);
        errorMsg.textContent = 'Erreur réseau';
        errorMsg.style.color = 'red';
    }
}

async function logout(e) {
    if (e) e.preventDefault();
    
    try {
        await fetch('/api/logout', { method: 'POST' });
        alert('✅ Déconnexion réussie');
        window.location.href = '/';
    } catch (error) {
        console.error('Erreur logout:', error);
    }
}

// ===== ON PAGE LOAD =====
document.addEventListener('DOMContentLoaded', function() {
    checkAuthStatus();

    // Close modal when clicking outside
    const loginModal = document.getElementById('loginModal');
    if (loginModal) {
        window.addEventListener('click', function(e) {
            if (e.target === loginModal) {
                closeLoginModal();
            }
        });
    }

    // Close search results when clicking outside
    document.addEventListener('click', function(e) {
        const searchBar = document.getElementById('searchBar');
        const searchResults = document.getElementById('searchResults');
        if (searchBar && searchResults && 
            e.target !== searchBar && 
            !searchResults.contains(e.target)) {
            searchResults.classList.remove('active');
        }
    });
});

// Add a chat bubble to the site
function createChatBubble() {
    const chatBubble = document.createElement('div');
    chatBubble.id = 'chatBubble';
    chatBubble.style.position = 'fixed';
    chatBubble.style.bottom = '20px';
    chatBubble.style.right = '20px';
    chatBubble.style.width = '60px';
    chatBubble.style.height = '60px';
    chatBubble.style.backgroundColor = '#007bff';
    chatBubble.style.borderRadius = '50%';
    chatBubble.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.2)';
    chatBubble.style.cursor = 'pointer';
    chatBubble.style.display = 'flex';
    chatBubble.style.alignItems = 'center';
    chatBubble.style.justifyContent = 'center';
    chatBubble.style.color = 'white';
    chatBubble.style.fontSize = '24px';
    chatBubble.innerHTML = '💬';

    chatBubble.addEventListener('click', openChatWindow);

    document.body.appendChild(chatBubble);
}

// Open the chat window
function openChatWindow() {
    const chatWindow = document.createElement('div');
    chatWindow.id = 'chatWindow';
    chatWindow.style.position = 'fixed';
    chatWindow.style.bottom = '100px';
    chatWindow.style.right = '20px';
    chatWindow.style.width = '300px';
    chatWindow.style.height = '400px';
    chatWindow.style.backgroundColor = 'white';
    chatWindow.style.border = '1px solid #ccc';
    chatWindow.style.borderRadius = '8px';
    chatWindow.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.2)';
    chatWindow.style.overflow = 'hidden';
    chatWindow.style.display = 'flex';
    chatWindow.style.flexDirection = 'column';

    const chatHeader = document.createElement('div');
    chatHeader.style.backgroundColor = '#007bff';
    chatHeader.style.color = 'white';
    chatHeader.style.padding = '10px';
    chatHeader.style.textAlign = 'center';
    chatHeader.style.fontWeight = 'bold';
    chatHeader.innerText = 'Support Chat';

    const chatMessages = document.createElement('div');
    chatMessages.id = 'chatMessages';
    chatMessages.style.flex = '1';
    chatMessages.style.padding = '10px';
    chatMessages.style.overflowY = 'auto';
    chatMessages.style.borderBottom = '1px solid #ccc';

    const chatInputContainer = document.createElement('div');
    chatInputContainer.style.display = 'flex';
    chatInputContainer.style.padding = '10px';

    const chatInput = document.createElement('input');
    chatInput.id = 'chatInput';
    chatInput.type = 'text';
    chatInput.placeholder = 'Écrivez un message...';
    chatInput.style.flex = '1';
    chatInput.style.padding = '8px';
    chatInput.style.border = '1px solid #ccc';
    chatInput.style.borderRadius = '4px';

    const chatSendButton = document.createElement('button');
    chatSendButton.innerText = 'Envoyer';
    chatSendButton.style.marginLeft = '10px';
    chatSendButton.style.padding = '8px 12px';
    chatSendButton.style.backgroundColor = '#007bff';
    chatSendButton.style.color = 'white';
    chatSendButton.style.border = 'none';
    chatSendButton.style.borderRadius = '4px';
    chatSendButton.style.cursor = 'pointer';

    chatSendButton.addEventListener('click', sendMessage);

    chatInputContainer.appendChild(chatInput);
    chatInputContainer.appendChild(chatSendButton);

    chatWindow.appendChild(chatHeader);
    chatWindow.appendChild(chatMessages);
    chatWindow.appendChild(chatInputContainer);

    document.body.appendChild(chatWindow);
}

// Send a message to the WebSocket server
function sendMessage() {
    const chatInput = document.getElementById('chatInput');
    const message = chatInput.value;
    if (message.trim() !== '') {
        socket.emit('chatMessage', message);
        chatInput.value = '';
    }
}

// Initialize WebSocket connection
const socket = io('http://localhost:3000');

socket.on('chatMessage', (message) => {
    const chatMessages = document.getElementById('chatMessages');
    const messageElement = document.createElement('div');
    messageElement.innerText = message;
    chatMessages.appendChild(messageElement);
    chatMessages.scrollTop = chatMessages.scrollHeight;
});

// Create the chat bubble on page load
window.onload = createChatBubble;