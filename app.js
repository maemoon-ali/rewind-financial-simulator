// Game state
let gameState = {
    cash: 10000,
    holdings: {},
    shorts: {},
    currentPeriod: null,
    currentScenarioIndex: 0,
    totalInvested: 0,
    gameActive: false,
    marketChart: null
};

// Classroom tab state
let classroomState = {
    cash: 10000,
    holdings: {},
    shorts: {},
    stockPrices: {},
    trendingStocks: [],
    updateInterval: null,
    stockChart: null,
    currentStock: null,
    simulatedPrices: {}, // Store base prices for simulation
    priceSimulationInterval: null
};

// User leaderboard data - each user has holdings
const leaderboardUsers = [
    { firstName: 'Sarah', lastName: 'Johnson', balance: 10250, holdings: { 'AAPL': { shares: 10, avgPrice: 150 }, 'MSFT': { shares: 5, avgPrice: 300 } }, previousRank: null },
    { firstName: 'Michael', lastName: 'Chen', balance: 9850, holdings: { 'GOOGL': { shares: 8, avgPrice: 120 }, 'TSLA': { shares: 3, avgPrice: 250 } }, previousRank: null },
    { firstName: 'Emily', lastName: 'Rodriguez', balance: 11200, holdings: { 'AMZN': { shares: 15, avgPrice: 140 }, 'NVDA': { shares: 4, avgPrice: 400 } }, previousRank: null },
    { firstName: 'David', lastName: 'Williams', balance: 9450, holdings: { 'META': { shares: 12, avgPrice: 280 }, 'NFLX': { shares: 6, avgPrice: 350 } }, previousRank: null },
    { firstName: 'Jessica', lastName: 'Brown', balance: 10800, holdings: { 'AAPL': { shares: 20, avgPrice: 145 }, 'MSFT': { shares: 8, avgPrice: 295 } }, previousRank: null },
    { firstName: 'James', lastName: 'Davis', balance: 10100, holdings: { 'GOOGL': { shares: 6, avgPrice: 125 } }, previousRank: null },
    { firstName: 'Olivia', lastName: 'Martinez', balance: 9750, holdings: { 'TSLA': { shares: 4, avgPrice: 240 } }, previousRank: null },
    { firstName: 'Daniel', lastName: 'Garcia', balance: 11050, holdings: { 'AMZN': { shares: 12, avgPrice: 135 }, 'NVDA': { shares: 3, avgPrice: 380 } }, previousRank: null }
];

// User authentication state
let currentUser = null;

// Logo is now CSS-based, no loading needed

// Handle logo image error - try different filename variations
function handleLogoError() {
    const logoImage = document.getElementById('rewindLogoImage');
    if (!logoImage) return;
    
    const variations = [
        'rewind-logo1.png',
        'rewind-logo1.PNG',
        'Rewind-logo1.png',
        'REWIND-logo1.png',
        'rewind-logo.png',
        'Rewind-logo.png',
        'REWIND-logo.png',
        'rewind-logo.PNG',
        'Rewind-Logo.png',
        'logo.png',
        'Logo.png',
        'rewind.png',
        'Rewind.png',
        'rewind_logo.png',
        'Rewind_Logo.png'
    ];
    
    let currentIndex = 0;
    const tryNext = () => {
        if (currentIndex < variations.length) {
            logoImage.src = variations[currentIndex];
            currentIndex++;
            logoImage.onerror = tryNext;
        } else {
            console.warn('Logo image not found. Please place rewind-logo.png in the project directory.');
        }
    };
    
    tryNext();
}

// Initialize the game
document.addEventListener('DOMContentLoaded', function() {
    setupEventListeners();
    updatePortfolio();
    initializeTheme();
    initializeLeaderboard();
    checkAuth(); // Check if user is logged in
    showHomepage(); // Start with homepage
});

function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.body.className = savedTheme + '-theme';
    updateThemeIcon(savedTheme);
}

function setupEventListeners() {
    // Theme toggle
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);
    
    // Homepage link
    const homepageLink = document.getElementById('homepageLink');
    if (homepageLink) {
        homepageLink.addEventListener('click', showHomepage);
    }
    
    // Auth buttons
    document.getElementById('loginBtn').addEventListener('click', showSignIn);
    document.getElementById('signupBtn').addEventListener('click', showSignUp);
    document.getElementById('logoutBtn').addEventListener('click', logout);
    const homepageLogoutBtn = document.getElementById('homepageLogoutBtn');
    if (homepageLogoutBtn) {
        homepageLogoutBtn.addEventListener('click', logout);
    }
    
    // Sign up form
    document.getElementById('signupForm').addEventListener('submit', handleSignUp);
    document.getElementById('signupClose').addEventListener('click', () => {
        document.getElementById('signupModal').style.display = 'none';
    });
    
    // Sign in form
    document.getElementById('signinForm').addEventListener('submit', handleSignIn);
    document.getElementById('signinClose').addEventListener('click', () => {
        document.getElementById('signinModal').style.display = 'none';
    });
    
    // Sign up link in sign in modal
    document.getElementById('signupLink').addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('signinModal').style.display = 'none';
        showSignUp();
    });
    
    // Homepage option buttons
    document.querySelectorAll('.homepage-option').forEach(option => {
        option.addEventListener('click', function() {
            const tab = this.dataset.option;
            if (!currentUser) {
                showSignIn();
                return;
            }
            showTab(tab);
        });
    });
    
    // Tab switching
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            if (!currentUser) {
                showSignIn();
                return;
            }
            switchTab(this.dataset.tab);
        });
    });
    
    // Close modals when clicking outside
    document.getElementById('signupModal').addEventListener('click', function(e) {
        if (e.target === this) this.style.display = 'none';
    });
    document.getElementById('signinModal').addEventListener('click', function(e) {
        if (e.target === this) this.style.display = 'none';
    });
    
    // Initialize time display - start from 6:37 AM
    const pageLoadTime = Date.now();
    const pstNow = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Los_Angeles' }));
    const startTime = new Date(pstNow);
    startTime.setHours(6, 37, 0, 0); // Set to 6:37 AM
    window.simulatedStartTime = startTime.getTime();
    window.simulatedPageLoadTime = pageLoadTime;
    
    updateTime();
    setInterval(updateTime, 1000);
    
    // Period selection buttons
    document.querySelectorAll('.period-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const period = this.dataset.period;
            startPeriod(period);
        });
    });

    // Investment buttons
    document.getElementById('skipBtn').addEventListener('click', nextScenario);
    document.getElementById('hintBtn').addEventListener('click', showHint);
    document.getElementById('restartBtn').addEventListener('click', resetGame);
    
    // Exit lesson button
    document.getElementById('exitLessonBtn').addEventListener('click', exitLesson);
    
    // Modal close
    document.getElementById('modalClose').addEventListener('click', closeModal);
    document.getElementById('stockChartClose').addEventListener('click', closeStockChartModal);
    document.getElementById('investmentModal').addEventListener('click', function(e) {
        if (e.target === this) closeModal();
    });
    document.getElementById('stockChartModal').addEventListener('click', function(e) {
        if (e.target === this) closeStockChartModal();
    });
    
    // Live tab search
    const stockSearch = document.getElementById('stockSearch');
    if (stockSearch) {
        stockSearch.addEventListener('input', function() {
            filterStocks(this.value);
        });
    }
    
    // AI Chatbot close button
    const chatbotClose = document.getElementById('chatbotClose');
    if (chatbotClose) {
        chatbotClose.addEventListener('click', () => {
            document.getElementById('aiChatbot').style.display = 'none';
        });
    }
}

function toggleTheme() {
    const currentTheme = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.body.className = newTheme + '-theme';
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const icon = document.querySelector('.theme-icon');
    icon.textContent = theme === 'dark' ? '☀️' : '🌙';
}

// updateChartTheme removed - market chart no longer used

function startPeriod(periodKey) {
    gameState.currentPeriod = periodKey;
    gameState.currentScenarioIndex = 0;
    gameState.gameActive = true;
    gameState.cash = 10000;
    gameState.holdings = {};
    gameState.shorts = {};
    gameState.totalInvested = 0;

    // Hide period selector
    document.getElementById('periodSelector').style.display = 'none';
    document.getElementById('resultsPanel').style.display = 'none';

    // Show game panels
    document.getElementById('newsPanel').style.display = 'block';
    document.getElementById('investmentPanel').style.display = 'block';
    
    // Show exit button
    document.getElementById('exitLessonBtn').style.display = 'block';
    
    // Ensure chatbot is set up for Learn page
    setupChatbot();
    
    loadScenario();
}

function exitLesson() {
    // Reset game state
    gameState.gameActive = false;
    gameState.currentPeriod = null;
    gameState.currentScenarioIndex = 0;
    gameState.cash = 10000;
    gameState.holdings = {};
    gameState.totalInvested = 0;

    // Show period selector
    document.getElementById('periodSelector').style.display = 'block';
    
    // Hide game panels
    document.getElementById('newsPanel').style.display = 'none';
    document.getElementById('investmentPanel').style.display = 'none';
    document.getElementById('resultsPanel').style.display = 'none';
    
    // Hide exit button
    document.getElementById('exitLessonBtn').style.display = 'none';
    
    // Reset UI
    document.getElementById('scenarioTitle').textContent = 'Select a Historical Financial Period';
    document.getElementById('dateDisplay').textContent = '';
    document.getElementById('dayCounter').textContent = '';
    
    // Reset portfolio display
    updatePortfolio();
}

// Market chart removed - no longer needed

function loadScenario() {
    const period = financialPeriods[gameState.currentPeriod];
    const scenario = period.scenarios[gameState.currentScenarioIndex];
    
    if (!scenario) {
        endGame();
        return;
    }
    
    // Update UI
    document.getElementById('scenarioTitle').textContent = period.name;
    document.getElementById('dateDisplay').textContent = scenario.date;
    document.getElementById('dayCounter').textContent = `Day ${scenario.day} of 25`;
    
    // Update newspaper
    const newspaperElement = document.getElementById('newspaper');
    document.getElementById('newspaperName').textContent = scenario.newspaper || 'THE WALL STREET JOURNAL';
    document.getElementById('newspaperDate').textContent = scenario.date;
    document.getElementById('newspaperHeadline').textContent = scenario.headline;
    
    // Apply random ripped effect
    newspaperElement.classList.remove('rip-style-1', 'rip-style-2', 'rip-style-3', 'rip-style-4', 'rip-style-5');
    const randomRipStyle = 'rip-style-' + (Math.floor(Math.random() * 5) + 1);
    newspaperElement.classList.add(randomRipStyle);
    
    // Update stocks grid
    displayStocks(scenario.stocks);
    
    // Store current scenario
    gameState.currentScenario = scenario;
    
    // Hide hint panel
    document.getElementById('hintPanel').classList.remove('show');
    
    // Update market chart
    updatePortfolio();
}

function displayStocks(stocks) {
    const stocksGrid = document.getElementById('stocksGrid');
    stocksGrid.innerHTML = '';
    
    stocks.forEach((stock, index) => {
        // Extract symbol from stock name (e.g., "Dow Jones (DJIA)" -> "DJIA")
        const symbolMatch = stock.name.match(/\(([^)]+)\)/);
        const symbol = symbolMatch ? symbolMatch[1] : stock.name;
        
        const stockCard = document.createElement('div');
        stockCard.className = 'stock-card';
        stockCard.innerHTML = `
            <div class="stock-card-header">
                <div class="stock-card-name">${stock.name}</div>
                <div class="stock-card-price">$${stock.price.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>
            </div>
            <div class="stock-card-info">${stock.description || 'Investment opportunity'}</div>
            <div class="stock-card-actions">
                <button class="stock-card-btn stock-card-btn-buy" onclick="showBuyOption(${index})">Buy</button>
                <button class="stock-card-btn stock-card-btn-short" onclick="showShortOption(${index})">Short</button>
                <button class="ai-lightbulb-btn-small" onclick="openChatbotForStock('${symbol}')" title="Ask AI about this stock">💡</button>
            </div>
        `;
        stocksGrid.appendChild(stockCard);
    });
}

function openInvestmentModal(stockIndex) {
    const scenario = gameState.currentScenario;
    const stock = scenario.stocks[stockIndex];
    const stockName = stock.name;
    const existingShort = gameState.shorts[stockName] || { shares: 0 };
    
    document.getElementById('modalTitle').textContent = `${stock.name}`;
    
    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <p style="margin-bottom: 15px; color: var(--text-secondary);">Current Price: $${stock.price.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>
        <div style="margin-bottom: 20px;">
            <button class="btn btn-primary" onclick="showBuyOption(${stockIndex})" style="margin-right: 10px; width: auto;">Buy</button>
            <button class="btn btn-secondary" onclick="showShortOption(${stockIndex})" style="width: auto;">Short</button>
        </div>
        <div id="investmentOption">
            <input type="number" id="investmentAmount" 
                   placeholder="Enter amount (max: $${gameState.cash.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})})" 
                   min="0" max="${gameState.cash}" step="0.01">
            <button class="btn btn-primary" onclick="executeInvestment(${stockIndex})">Confirm Buy</button>
        </div>
    `;
    
    document.getElementById('investmentModal').style.display = 'block';
}

function showBuyOption(stockIndex) {
    const scenario = gameState.currentScenario;
    if (!scenario || !scenario.stocks || !scenario.stocks[stockIndex]) {
        alert('Stock not available');
        return;
    }
    const stock = scenario.stocks[stockIndex];
    
    // Open modal if not already open
    const modal = document.getElementById('investmentModal');
    if (modal.style.display === 'none' || !modal.style.display) {
        document.getElementById('modalTitle').textContent = `Buy ${stock.name}`;
        const modalBody = document.getElementById('modalBody');
        modalBody.innerHTML = `
            <p style="margin-bottom: 15px; color: var(--text-secondary);">Current Price: $${stock.price.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>
            <div id="investmentOption">
                <input type="number" id="investmentAmount" 
                       placeholder="Enter amount (max: $${gameState.cash.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})})" 
                       min="0" max="${gameState.cash}" step="0.01">
                <button class="btn btn-primary" onclick="executeInvestment(${stockIndex})">Confirm Buy</button>
            </div>
        `;
        modal.style.display = 'block';
    } else {
        // Modal is already open, just update the investment option
        const optionDiv = document.getElementById('investmentOption');
        if (optionDiv) {
            optionDiv.innerHTML = `
                <input type="number" id="investmentAmount" 
                       placeholder="Enter amount (max: $${gameState.cash.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})})" 
                       min="0" max="${gameState.cash}" step="0.01">
                <button class="btn btn-primary" onclick="executeInvestment(${stockIndex})">Confirm Buy</button>
            `;
        }
    }
}

function showShortOption(stockIndex) {
    const scenario = gameState.currentScenario;
    if (!scenario || !scenario.stocks || !scenario.stocks[stockIndex]) {
        alert('Stock not available');
        return;
    }
    const stock = scenario.stocks[stockIndex];
    const stockName = stock.name;
    const existingShort = gameState.shorts[stockName] || { shares: 0 };
    
    // Open modal if not already open
    const modal = document.getElementById('investmentModal');
    if (modal.style.display === 'none' || !modal.style.display) {
        document.getElementById('modalTitle').textContent = `Short ${stock.name}`;
        const modalBody = document.getElementById('modalBody');
        modalBody.innerHTML = `
            <p style="margin-bottom: 15px; color: var(--text-secondary);">Current Price: $${stock.price.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>
            <div id="investmentOption">
                <p style="margin-bottom: 10px; color: var(--text-secondary); font-size: 0.9rem;">Current Short Position: ${existingShort.shares.toFixed(4)} shares</p>
                <p style="margin-bottom: 10px; color: var(--text-secondary); font-size: 0.9rem;">Margin Required: 50% of short value</p>
                <input type="number" id="shortShares" 
                       placeholder="Enter shares to short" 
                       min="0" step="0.0001">
                <button class="btn btn-secondary" onclick="executeShort(${stockIndex})">Confirm Short</button>
            </div>
        `;
        modal.style.display = 'block';
    } else {
        // Modal is already open, just update the investment option
        const optionDiv = document.getElementById('investmentOption');
        if (optionDiv) {
            optionDiv.innerHTML = `
                <p style="margin-bottom: 10px; color: var(--text-secondary); font-size: 0.9rem;">Current Short Position: ${existingShort.shares.toFixed(4)} shares</p>
                <p style="margin-bottom: 10px; color: var(--text-secondary); font-size: 0.9rem;">Margin Required: 50% of short value</p>
                <input type="number" id="shortShares" 
                       placeholder="Enter shares to short" 
                       min="0" step="0.0001">
                <button class="btn btn-secondary" onclick="executeShort(${stockIndex})">Confirm Short</button>
            `;
        }
    }
}

function closeModal() {
    document.getElementById('investmentModal').style.display = 'none';
}

function executeInvestment(stockIndex) {
    const amountInput = document.getElementById('investmentAmount');
    const amount = parseFloat(amountInput.value);
    
    if (isNaN(amount) || amount <= 0) {
        alert('Please enter a valid investment amount');
        return;
    }
    
    if (amount > gameState.cash) {
        alert('You do not have sufficient cash');
        return;
    }
    
    const scenario = gameState.currentScenario;
    const stock = scenario.stocks[stockIndex];
    const stockName = stock.name;
    
    // Calculate shares
    const shares = amount / stock.price;
    
    // Update or create holding
    if (!gameState.holdings[stockName]) {
        gameState.holdings[stockName] = {
            shares: 0,
            avgPrice: 0,
            totalCost: 0,
            transactions: []
        };
    }
    
    const holding = gameState.holdings[stockName];
    const totalCost = holding.totalCost + amount;
    const totalShares = holding.shares + shares;
    
    holding.shares = totalShares;
    holding.avgPrice = totalCost / totalShares;
    holding.totalCost = totalCost;
    holding.transactions.push({
        date: scenario.date,
        shares: shares,
        price: stock.price,
        amount: amount,
        type: 'buy'
    });
    
    // Update cash
    gameState.cash -= amount;
    gameState.totalInvested += amount;
    
    closeModal();
    updatePortfolio();
}

function executeShort(stockIndex) {
    const sharesInput = document.getElementById('shortShares');
    const sharesToShort = parseFloat(sharesInput.value);
    
    if (isNaN(sharesToShort) || sharesToShort <= 0) {
        alert('Please enter a valid number of shares');
        return;
    }
    
    const scenario = gameState.currentScenario;
    const stock = scenario.stocks[stockIndex];
    const stockName = stock.name;
    const price = stock.price;
    const shortValue = sharesToShort * price;
    
    // Reserve cash for margin (typically 50% of short value)
    const marginRequired = shortValue * 0.5;
    if (marginRequired > gameState.cash) {
        alert('Insufficient cash for margin requirement');
        return;
    }
    
    if (!gameState.shorts[stockName]) {
        gameState.shorts[stockName] = {
            shares: 0,
            avgPrice: 0,
            totalValue: 0
        };
    }
    
    const short = gameState.shorts[stockName];
    const totalValue = short.totalValue + shortValue;
    const totalShares = short.shares + sharesToShort;
    
    short.shares = totalShares;
    short.avgPrice = totalValue / totalShares;
    short.totalValue = totalValue;
    
    // Reserve cash for margin
    gameState.cash -= marginRequired;
    
    closeModal();
    updatePortfolio();
}

function sellStock(stockName, sharesToSell) {
    const holding = gameState.holdings[stockName];
    if (!holding || holding.shares < sharesToSell) {
        alert('Insufficient shares to sell');
        return;
    }
    
    // Get current price from scenario
    const scenario = gameState.currentScenario;
    const stock = scenario.stocks.find(s => s.name === stockName);
    if (!stock) {
        alert('Stock not found in current scenario');
        return;
    }
    
    const sellPrice = stock.price;
    const sellAmount = sharesToSell * sellPrice;
    
    // Update holding
    holding.shares -= sharesToSell;
    holding.totalCost -= (sharesToSell * holding.avgPrice);
    if (holding.shares === 0) {
        holding.avgPrice = 0;
        holding.totalCost = 0;
    }
    holding.transactions.push({
        date: scenario.date,
        shares: -sharesToSell,
        price: sellPrice,
        amount: sellAmount,
        type: 'sell'
    });
    
    // Update cash
    gameState.cash += sellAmount;
    gameState.totalInvested -= (sharesToSell * holding.avgPrice);
    
    updatePortfolio();
}

function buyMoreStock(stockName) {
    const holding = gameState.holdings[stockName];
    if (!holding) return;
    
    const scenario = gameState.currentScenario;
    const stock = scenario.stocks.find(s => s.name === stockName);
    if (!stock) {
        alert('Stock not available in current scenario');
        return;
    }
    
    openInvestmentModal(scenario.stocks.indexOf(stock));
}

function showHint() {
    const scenario = gameState.currentScenario;
    const hintPanel = document.getElementById('hintPanel');
    
    // Combine hints from all stocks
    const hints = scenario.stocks.map(s => s.hint).join(' ');
    
    hintPanel.innerHTML = `<p><strong>AI Analysis:</strong> ${hints || 'Consider market conditions and historical context when making investment decisions.'}</p>`;
    hintPanel.classList.add('show');
}

function nextScenario() {
    // Process investment results for current day
    processDayResults();
    
    gameState.currentScenarioIndex++;
    loadScenario();
}

function processDayResults() {
    // Update holdings with price changes
    const scenario = gameState.currentScenario;
    if (!scenario || !scenario.stocks) return;
    
    // Update long positions
    Object.keys(gameState.holdings).forEach(stockName => {
        const holding = gameState.holdings[stockName];
        const stock = scenario.stocks.find(s => s.name === stockName);
        
        if (stock && holding.shares > 0) {
            const newPrice = stock.price * (1 + stock.actualChange);
            holding.currentPrice = newPrice;
            holding.currentValue = holding.shares * newPrice;
            holding.gainLoss = holding.currentValue - (holding.shares * holding.avgPrice);
        }
    });
    
    // Short positions are automatically calculated in updatePortfolio based on current prices
    // No need to update them separately as they use current scenario prices
    
    updatePortfolio();
}

function updatePortfolio() {
    const scenario = gameState.currentScenario;
    if (!scenario) return;
    
    // Update cash
    document.getElementById('cash').textContent = `$${gameState.cash.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    
    // Calculate total portfolio value
    let totalValue = gameState.cash;
    let totalGainLoss = 0;
    
    // Calculate long positions
    Object.keys(gameState.holdings).forEach(stockName => {
        const holding = gameState.holdings[stockName];
        if (holding.shares === 0) return;
        
        const stock = scenario.stocks.find(s => s.name === stockName);
        if (!stock) return;
        
        let currentValue, gainLoss, currentPrice;
        
        if (holding.currentValue !== undefined) {
            currentValue = holding.currentValue;
            gainLoss = holding.gainLoss || 0;
            currentPrice = holding.currentPrice;
        } else {
            currentPrice = stock.price;
            currentValue = holding.shares * currentPrice;
            gainLoss = currentValue - (holding.shares * holding.avgPrice);
        }
        
        totalValue += currentValue;
        totalGainLoss += gainLoss;
        
        // Update holding with current values
        holding.currentValue = currentValue;
        holding.currentPrice = currentPrice;
        holding.gainLoss = gainLoss;
    });
    
    // Calculate short positions (gain when price goes down)
    Object.keys(gameState.shorts).forEach(stockName => {
        const short = gameState.shorts[stockName];
        if (short.shares === 0) return;
        
        const stock = scenario.stocks.find(s => s.name === stockName);
        if (!stock) return;
        
        const shortValue = short.shares * stock.price;
        const gain = (short.avgPrice * short.shares) - shortValue;
        // Return margin + gain
        totalValue += (short.avgPrice * short.shares * 0.5) + gain;
        totalGainLoss += gain;
    });
    
    document.getElementById('totalValue').textContent = `$${totalValue.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    
    const overallGainLoss = totalValue - 10000;
    const returnPercent = (overallGainLoss / 10000) * 100;
    
    const gainLossElement = document.getElementById('gainLoss');
    gainLossElement.textContent = `$${overallGainLoss.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    gainLossElement.className = overallGainLoss >= 0 ? 'summary-value positive' : 'summary-value negative';
    
    const returnPercentElement = document.getElementById('returnPercent');
    returnPercentElement.textContent = `${returnPercent >= 0 ? '+' : ''}${returnPercent.toFixed(2)}%`;
    returnPercentElement.className = returnPercent >= 0 ? 'summary-value positive' : 'summary-value negative';
    
    // Update holdings display
    updateHoldingsDisplay();
}

function updateHoldingsDisplay() {
    const holdingsList = document.getElementById('holdingsList');
    holdingsList.innerHTML = '';
    
    const scenario = gameState.currentScenario;
    const hasHoldings = Object.keys(gameState.holdings).some(name => gameState.holdings[name].shares > 0);
    const hasShorts = Object.keys(gameState.shorts).some(name => gameState.shorts[name].shares > 0);
    
    if (!hasHoldings && !hasShorts) {
        holdingsList.innerHTML = '<p class="empty-state">No investments yet</p>';
        return;
    }
    
    // Display long positions
    Object.keys(gameState.holdings).forEach(stockName => {
        const holding = gameState.holdings[stockName];
        if (holding.shares === 0) return;
        
        const holdingDiv = document.createElement('div');
        holdingDiv.className = 'investment-slot';
        holdingDiv.onclick = () => showStockChart(stockName, 'learn');
        
        let displayValue = holding.totalCost;
        let displayGainLoss = 0;
        let currentPrice = holding.avgPrice;
        
        if (holding.currentValue !== undefined) {
            displayValue = holding.currentValue;
            displayGainLoss = holding.gainLoss || 0;
            currentPrice = holding.currentPrice;
        }
        
        holdingDiv.innerHTML = `
            <div class="investment-slot-header">
                <div class="investment-slot-name">${stockName}</div>
                <div class="investment-slot-value">$${displayValue.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>
            </div>
            <div class="investment-slot-details">
                <div>
                    <div>Shares: ${holding.shares.toFixed(4)}</div>
                    <div>Avg Price: $${holding.avgPrice.toFixed(2)}</div>
                </div>
                <div>
                    <div>Current: $${currentPrice.toFixed(2)}</div>
                    <div class="${displayGainLoss >= 0 ? 'positive' : 'negative'}">
                        ${displayGainLoss >= 0 ? '+' : ''}$${displayGainLoss.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                    </div>
                </div>
            </div>
            <div class="investment-slot-actions">
                <button class="btn-buy" onclick="event.stopPropagation(); buyMoreStock('${stockName}')">Buy More</button>
                <button class="btn-sell" onclick="event.stopPropagation(); openSellModal('${stockName}')">Sell</button>
            </div>
        `;
        
        holdingsList.appendChild(holdingDiv);
    });
    
    // Display short positions
    if (scenario) {
        Object.keys(gameState.shorts).forEach(stockName => {
            const short = gameState.shorts[stockName];
            if (short.shares === 0) return;
            
            const stock = scenario.stocks.find(s => s.name === stockName);
            if (!stock) return;
            
            const shortValue = short.shares * stock.price;
            const gain = (short.avgPrice * short.shares) - shortValue;
            
            const holdingDiv = document.createElement('div');
            holdingDiv.className = 'investment-slot investment-slot-short';
            holdingDiv.innerHTML = `
                <div class="investment-slot-header">
                    <div class="investment-slot-name">${stockName} (Short)</div>
                    <div class="investment-slot-value">$${gain.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>
                </div>
                <div class="investment-slot-details">
                    <div>
                        <div>Shares: ${short.shares.toFixed(4)}</div>
                        <div>Avg Price: $${short.avgPrice.toFixed(2)}</div>
                    </div>
                    <div>
                        <div>Current: $${stock.price.toFixed(2)}</div>
                        <div class="${gain >= 0 ? 'positive' : 'negative'}">
                            ${gain >= 0 ? '+' : ''}$${gain.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                        </div>
                    </div>
                </div>
            `;
            holdingsList.appendChild(holdingDiv);
        });
    }
}

function openSellModal(stockName) {
    const holding = gameState.holdings[stockName];
    if (!holding || holding.shares === 0) return;
    
    const scenario = gameState.currentScenario;
    const stock = scenario.stocks.find(s => s.name === stockName);
    if (!stock) {
        alert('Stock not available in current scenario');
        return;
    }
    
    document.getElementById('modalTitle').textContent = `Sell ${stockName}`;
    
    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <p style="margin-bottom: 10px; color: var(--text-secondary);">Available Shares: ${holding.shares.toFixed(4)}</p>
        <p style="margin-bottom: 10px; color: var(--text-secondary);">Current Price: $${stock.price.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>
        <input type="number" id="sellShares" 
               placeholder="Enter shares to sell (max: ${holding.shares.toFixed(4)})" 
               min="0" max="${holding.shares}" step="0.0001">
        <button class="btn btn-primary" onclick="executeSell('${stockName}')">Confirm Sale</button>
    `;
    
    document.getElementById('investmentModal').style.display = 'block';
}

function executeSell(stockName) {
    const sharesInput = document.getElementById('sellShares');
    const sharesToSell = parseFloat(sharesInput.value);
    
    if (isNaN(sharesToSell) || sharesToSell <= 0) {
        alert('Please enter a valid number of shares');
        return;
    }
    
    const holding = gameState.holdings[stockName];
    if (sharesToSell > holding.shares) {
        alert('You do not have enough shares');
        return;
    }
    
    sellStock(stockName, sharesToSell);
    closeModal();
}

function endGame() {
    gameState.gameActive = false;
    
    // Final processing
    processDayResults();
    
    // Calculate final results
    let totalInvestedValue = 0;
    let totalGainLoss = 0;
    const period = financialPeriods[gameState.currentPeriod];
    
    Object.keys(gameState.holdings).forEach(stockName => {
        const holding = gameState.holdings[stockName];
        if (holding.currentValue !== undefined) {
            totalInvestedValue += holding.currentValue;
            totalGainLoss += holding.gainLoss || 0;
        } else if (holding.shares > 0) {
            totalInvestedValue += holding.totalCost;
        }
    });
    
    const totalValue = gameState.cash + totalInvestedValue;
    const overallGainLoss = totalValue - 10000;
    const returnPercentage = ((totalValue - 10000) / 10000) * 100;
    
    // Show results
    const resultsContent = document.getElementById('resultsContent');
    resultsContent.innerHTML = `
        <div class="result-item">
            <strong>Period:</strong> ${period.name}
        </div>
        <div class="result-item">
            <strong>Starting Capital:</strong> $10,000.00
        </div>
        <div class="result-item">
            <strong>Final Cash:</strong> $${gameState.cash.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}
        </div>
        <div class="result-item">
            <strong>Final Portfolio Value:</strong> $${totalValue.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}
        </div>
        <div class="result-item">
            <strong>Total Gain/Loss:</strong> 
            <span class="${overallGainLoss >= 0 ? 'positive' : 'negative'}">
                $${overallGainLoss.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})} 
                (${returnPercentage >= 0 ? '+' : ''}${returnPercentage.toFixed(2)}%)
            </span>
        </div>
    `;
    
    document.getElementById('resultsPanel').style.display = 'block';
    document.getElementById('newsPanel').style.display = 'none';
    document.getElementById('investmentPanel').style.display = 'none';
}

function resetGame() {
    gameState = {
        cash: 10000,
        holdings: {},
        currentPeriod: null,
        currentScenarioIndex: 0,
        totalInvested: 0,
        gameActive: false,
        marketChart: null
    };
    
    if (gameState.marketChart) {
        gameState.marketChart.destroy();
        gameState.marketChart = null;
    }
    
    document.getElementById('periodSelector').style.display = 'block';
    document.getElementById('resultsPanel').style.display = 'none';
    document.getElementById('newsPanel').style.display = 'none';
    document.getElementById('investmentPanel').style.display = 'none';
    document.getElementById('hintPanel').classList.remove('show');
    
    document.getElementById('scenarioTitle').textContent = 'Select a Historical Financial Period';
    document.getElementById('dateDisplay').textContent = '';
    document.getElementById('dayCounter').textContent = '';
    
    updatePortfolio();
}

// Tab Management
function initializeTabs() {
    switchTab('learn');
}

// Authentication functions
function checkAuth() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        // Restore classroom code if not in user object
        if (!currentUser.classroomCode && currentUser.email) {
            const savedCode = localStorage.getItem(`classroomCode_${currentUser.email}`);
            if (savedCode) {
                currentUser.classroomCode = savedCode;
            }
        }
        updateAuthUI();
    }
}

function updateAuthUI() {
    if (currentUser) {
        document.getElementById('userFirstName').textContent = currentUser.firstName;
        document.getElementById('userGreeting').style.display = 'block';
        const headerButtons = document.getElementById('headerButtons');
        if (headerButtons) {
            headerButtons.style.display = 'flex';
        }
        document.getElementById('loginBtn').style.display = 'none';
        document.getElementById('signupBtn').style.display = 'none';
        const homepageLogoutBtn = document.getElementById('homepageLogoutBtn');
        if (homepageLogoutBtn) {
            homepageLogoutBtn.style.display = 'block';
        }
    } else {
        document.getElementById('userGreeting').style.display = 'none';
        const headerButtons = document.getElementById('headerButtons');
        if (headerButtons) {
            headerButtons.style.display = 'none';
        }
        document.getElementById('loginBtn').style.display = 'block';
        document.getElementById('signupBtn').style.display = 'block';
        const homepageLogoutBtn = document.getElementById('homepageLogoutBtn');
        if (homepageLogoutBtn) {
            homepageLogoutBtn.style.display = 'none';
        }
    }
}

function showSignUp() {
    document.getElementById('signupModal').style.display = 'flex';
    document.getElementById('signupForm').reset();
}

function showSignIn() {
    document.getElementById('signinModal').style.display = 'flex';
    document.getElementById('signinForm').reset();
}

function handleSignUp(e) {
    e.preventDefault();
    const firstName = document.getElementById('signupFirstName').value.trim();
    const lastName = document.getElementById('signupLastName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;
    
    if (!firstName || !lastName || !email || !password) {
        alert('Please fill in all fields');
        return;
    }
    
    // Get existing users from localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Check if email already exists
    if (users.find(u => u.email === email)) {
        alert('Email already registered. Please sign in instead.');
        return;
    }
    
    // Create new user
    const newUser = {
        firstName,
        lastName,
        email,
        password // In production, this should be hashed
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    // Log in the user
    currentUser = { firstName, lastName, email };
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    // Close modal and update UI
    document.getElementById('signupModal').style.display = 'none';
    updateAuthUI();
    
    // Show success message
    alert(`Welcome, ${firstName}! You are now signed in.`);
}

function handleSignIn(e) {
    e.preventDefault();
    const email = document.getElementById('signinEmail').value.trim();
    const password = document.getElementById('signinPassword').value;
    
    if (!email || !password) {
        alert('Please enter both email and password');
        return;
    }
    
    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Find user
    const user = users.find(u => u.email === email && u.password === password);
    
    if (!user) {
        alert('Invalid email or password');
        return;
    }
    
    // Log in the user
    currentUser = {
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email
    };
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    // Close modal and update UI
    document.getElementById('signinModal').style.display = 'none';
    updateAuthUI();
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateAuthUI();
    showHomepage();
    alert('You have been logged out.');
}

function showHomepage() {
    document.getElementById('homepage').style.display = 'flex';
    document.getElementById('learnTab').style.display = 'none';
    document.getElementById('classroomTab').style.display = 'none';
    document.getElementById('mainNav').style.display = 'none';
    document.querySelector('header').style.display = 'none';
    document.getElementById('leaderboardTicker').style.display = 'none';
    
    // Prevent scrolling on homepage
    document.body.style.overflow = 'hidden';
    document.body.style.height = '100vh';
}

function showTab(tabName) {
    // Check authentication
    if (!currentUser) {
        showSignIn();
        return;
    }
    
    document.getElementById('homepage').style.display = 'none';
    document.getElementById('mainNav').style.display = 'flex';
    document.querySelector('header').style.display = 'block';
    
    // Enable scrolling when not on homepage
    document.body.style.overflow = 'auto';
    document.body.style.height = 'auto';
    document.body.style.padding = '15px';
    document.body.classList.remove('homepage-active');
    
    // Only show leaderboard ticker on Classroom page
    document.getElementById('leaderboardTicker').style.display = tabName === 'classroom' ? 'block' : 'none';
    
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.classList.remove('active');
        if (tab.dataset.tab === tabName) {
            tab.classList.add('active');
        }
    });
    
    document.getElementById('learnTab').style.display = tabName === 'learn' ? 'block' : 'none';
    document.getElementById('classroomCodeEntry').style.display = 'none';
    document.getElementById('classroomTab').style.display = 'none';
    
    if (tabName === 'classroom') {
        // Check if user has entered a classroom code
        const hasClassroomCode = currentUser.classroomCode || localStorage.getItem(`classroomCode_${currentUser.email}`);
        if (!hasClassroomCode) {
            // Show code entry page
            document.getElementById('classroomCodeEntry').style.display = 'block';
            setupClassroomCodeEntry();
        } else {
            // Show Stock Market page
            document.getElementById('classroomTab').style.display = 'block';
            initializeClassroomTab();
        }
    }
}

function switchTab(tabName) {
    showTab(tabName);
}

function updateTime() {
    const timeDisplay = document.getElementById('timeDisplay');
    if (!timeDisplay) return;
    
    // Calculate simulated time starting from 6:37 AM
    const now = Date.now();
    const elapsed = now - (window.simulatedPageLoadTime || now);
    const simulatedTime = (window.simulatedStartTime || new Date().setHours(6, 37, 0, 0)) + elapsed;
    const pstTime = new Date(simulatedTime);
    
    const hours = pstTime.getHours().toString().padStart(2, '0');
    const minutes = pstTime.getMinutes().toString().padStart(2, '0');
    const seconds = pstTime.getSeconds().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const displayHours = (hours % 12 || 12).toString().padStart(2, '0');
    
    timeDisplay.textContent = `PST: ${displayHours}:${minutes}:${seconds} ${ampm}`;
}

// Classroom Code Entry Functions
function setupClassroomCodeEntry() {
    const form = document.getElementById('classroomCodeForm');
    const input = document.getElementById('classroomCodeInput');
    const errorMsg = document.getElementById('classroomCodeError');
    
    if (!form || !input) return;
    
    // Auto-uppercase input
    input.addEventListener('input', (e) => {
        e.target.value = e.target.value.toUpperCase();
    });
    
    // Handle form submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const code = input.value.trim().toUpperCase();
        
        // Validate 4-character code
        if (code.length !== 4) {
            errorMsg.textContent = 'Please enter a 4-character code';
            errorMsg.style.display = 'block';
            errorMsg.style.color = '#f44336';
            return;
        }
        
        // Check if code contains only letters/numbers
        if (!/^[A-Z0-9]{4}$/.test(code)) {
            errorMsg.textContent = 'Code must contain only letters and numbers';
            errorMsg.style.display = 'block';
            errorMsg.style.color = '#f44336';
            return;
        }
        
        // Store the classroom code
        if (currentUser) {
            currentUser.classroomCode = code;
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            localStorage.setItem(`classroomCode_${currentUser.email}`, code);
        }
        
        // Hide code entry and show Stock Market
        document.getElementById('classroomCodeEntry').style.display = 'none';
        document.getElementById('classroomTab').style.display = 'block';
        initializeClassroomTab();
    });
    
    // Focus on input
    input.focus();
}

// Classroom Tab Functions
function initializeClassroomTab() {
    loadTrendingStocks();
    initializeClassroomCompetition();
    updateClassroomPortfolio();
    updateClassroomLeaderboard();
    startClassroomUpdates();
    setupChatbot();
    setupLeaderboardModals();
}

async function loadLiveStocks() {
    const stocksList = document.getElementById('stocksList');
    stocksList.innerHTML = '<p>Loading stocks...</p>';
    
    const symbols = STOCK_API.getPopularStocks();
    const prices = await STOCK_API.getMultiplePrices(symbols);
    
    liveState.stockPrices = prices;
    
    stocksList.innerHTML = '';
    symbols.forEach(symbol => {
        if (prices[symbol]) {
            const stockItem = createStockItem(symbol, prices[symbol]);
            stocksList.appendChild(stockItem);
        }
    });
}

function createStockItem(symbol, priceData) {
    const div = document.createElement('div');
    div.className = 'stock-item';
    div.onclick = () => openLiveInvestmentModal(symbol, priceData);
    
    const changeClass = priceData.change >= 0 ? 'positive' : 'negative';
    const changeSign = priceData.change >= 0 ? '+' : '';
    
    div.innerHTML = `
        <div class="stock-item-info">
            <div class="stock-item-symbol">${symbol}</div>
            <div class="stock-item-name">${getStockName(symbol)}</div>
        </div>
        <div class="stock-item-price">
            <div class="stock-item-current-price">$${priceData.price.toFixed(2)}</div>
            <div class="stock-item-change ${changeClass}">
                ${changeSign}$${priceData.change.toFixed(2)} (${changeSign}${priceData.changePercent.toFixed(2)}%)
            </div>
        </div>
    `;
    
    return div;
}

function getStockName(symbol) {
    const names = {
        'AAPL': 'Apple Inc.', 'MSFT': 'Microsoft Corporation', 'GOOGL': 'Alphabet Inc.',
        'AMZN': 'Amazon.com Inc.', 'TSLA': 'Tesla Inc.', 'META': 'Meta Platforms Inc.',
        'NVDA': 'NVIDIA Corporation', 'JPM': 'JPMorgan Chase & Co.', 'V': 'Visa Inc.',
        'JNJ': 'Johnson & Johnson', 'WMT': 'Walmart Inc.', 'PG': 'Procter & Gamble Co.',
        'MA': 'Mastercard Inc.', 'UNH': 'UnitedHealth Group Inc.', 'HD': 'The Home Depot Inc.',
        'DIS': 'The Walt Disney Company', 'BAC': 'Bank of America Corp', 'ADBE': 'Adobe Inc.',
        'NFLX': 'Netflix Inc.', 'CRM': 'Salesforce Inc.', 'PYPL': 'PayPal Holdings Inc.',
        'INTC': 'Intel Corporation', 'CMCSA': 'Comcast Corporation', 'PEP': 'PepsiCo Inc.',
        'T': 'AT&T Inc.', 'COST': 'Costco Wholesale Corporation', 'ABBV': 'AbbVie Inc.',
        'AVGO': 'Broadcom Inc.', 'CSCO': 'Cisco Systems Inc.', 'NKE': 'Nike Inc.',
        'MRK': 'Merck & Co. Inc.', 'TMO': 'Thermo Fisher Scientific Inc.', 'ACN': 'Accenture plc',
        'QCOM': 'QUALCOMM Incorporated', 'DHR': 'Danaher Corporation', 'VZ': 'Verizon Communications Inc.',
        'LIN': 'Linde plc', 'NEE': 'NextEra Energy Inc.', 'BMY': 'Bristol-Myers Squibb Company',
        'HON': 'Honeywell International Inc.'
    };
    return names[symbol] || symbol;
}

function filterStocks(searchTerm) {
    const items = document.querySelectorAll('.stock-item');
    items.forEach(item => {
        const symbol = item.querySelector('.stock-item-symbol').textContent;
        const name = item.querySelector('.stock-item-name').textContent;
        const matches = symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       name.toLowerCase().includes(searchTerm.toLowerCase());
        item.style.display = matches ? 'flex' : 'none';
    });
}

async function openLiveInvestmentModal(symbol, priceData) {
    document.getElementById('modalTitle').textContent = `Invest in ${symbol}`;
    
    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <p style="margin-bottom: 15px; color: var(--text-secondary);">Current Price: $${priceData.price.toFixed(2)}</p>
        <input type="number" id="investmentAmount" 
               placeholder="Enter amount (max: $${liveState.cash.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})})" 
               min="0" max="${liveState.cash}" step="0.01">
        <button class="btn btn-primary" onclick="executeLiveInvestment('${symbol}', ${priceData.price})">Confirm Investment</button>
    `;
    
    document.getElementById('investmentModal').style.display = 'block';
}

function executeLiveInvestment(symbol, price) {
    const amountInput = document.getElementById('investmentAmount');
    const amount = parseFloat(amountInput.value);
    
    if (isNaN(amount) || amount <= 0) {
        alert('Please enter a valid investment amount');
        return;
    }
    
    if (amount > liveState.cash) {
        alert('You do not have sufficient cash');
        return;
    }
    
    const shares = amount / price;
    
    if (!liveState.holdings[symbol]) {
        liveState.holdings[symbol] = {
            shares: 0,
            avgPrice: 0,
            totalCost: 0
        };
    }
    
    const holding = liveState.holdings[symbol];
    const totalCost = holding.totalCost + amount;
    const totalShares = holding.shares + shares;
    
    holding.shares = totalShares;
    holding.avgPrice = totalCost / totalShares;
    holding.totalCost = totalCost;
    
    liveState.cash -= amount;
    
    closeModal();
    updateLivePortfolio();
}

function updateLivePortfolio() {
    document.getElementById('liveCash').textContent = `$${liveState.cash.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    
    let totalInvestedValue = 0;
    let totalGainLoss = 0;
    
    Object.keys(liveState.holdings).forEach(symbol => {
        const holding = liveState.holdings[symbol];
        const priceData = liveState.stockPrices[symbol];
        if (priceData && holding.shares > 0) {
            const currentValue = holding.shares * priceData.price;
            totalInvestedValue += currentValue;
            totalGainLoss += (currentValue - (holding.shares * holding.avgPrice));
        }
    });
    
    document.getElementById('liveInvested').textContent = `$${totalInvestedValue.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    
    const totalValue = liveState.cash + totalInvestedValue;
    document.getElementById('liveTotalValue').textContent = `$${totalValue.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    
    const overallGainLoss = totalValue - 10000;
    const gainLossElement = document.getElementById('liveGainLoss');
    gainLossElement.textContent = `$${overallGainLoss.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    gainLossElement.className = overallGainLoss >= 0 ? 'summary-value positive' : 'summary-value negative';
    
    updateLiveHoldingsDisplay();
}

function updateLiveHoldingsDisplay() {
    const holdingsList = document.getElementById('liveHoldingsList');
    holdingsList.innerHTML = '';
    
    if (Object.keys(liveState.holdings).length === 0) {
        holdingsList.innerHTML = '<p class="empty-state">No investments yet</p>';
        return;
    }
    
    Object.keys(liveState.holdings).forEach(symbol => {
        const holding = liveState.holdings[symbol];
        if (holding.shares === 0) return;
        
        const priceData = liveState.stockPrices[symbol];
        if (!priceData) return;
        
        const currentValue = holding.shares * priceData.price;
        const gainLoss = currentValue - (holding.shares * holding.avgPrice);
        
        const holdingDiv = document.createElement('div');
        holdingDiv.className = 'investment-slot';
        holdingDiv.onclick = () => showStockChart(symbol, 'live');
        
        holdingDiv.innerHTML = `
            <div class="investment-slot-header">
                <div class="investment-slot-name">${symbol}</div>
                <div class="investment-slot-value">$${currentValue.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>
            </div>
            <div class="investment-slot-details">
                <div>
                    <div>Shares: ${holding.shares.toFixed(4)}</div>
                    <div>Avg Price: $${holding.avgPrice.toFixed(2)}</div>
                </div>
                <div>
                    <div>Current: $${priceData.price.toFixed(2)}</div>
                    <div class="${gainLoss >= 0 ? 'positive' : 'negative'}">
                        ${gainLoss >= 0 ? '+' : ''}$${gainLoss.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                    </div>
                </div>
            </div>
            <div class="investment-slot-actions">
                <button class="btn-buy" onclick="event.stopPropagation(); buyMoreLiveStock('${symbol}')">Buy More</button>
                <button class="btn-sell" onclick="event.stopPropagation(); openSellLiveModal('${symbol}')">Sell</button>
            </div>
        `;
        
        holdingsList.appendChild(holdingDiv);
    });
}

function buyMoreLiveStock(symbol) {
    const priceData = liveState.stockPrices[symbol];
    if (priceData) {
        openLiveInvestmentModal(symbol, priceData);
    }
}

function openSellLiveModal(symbol) {
    const holding = liveState.holdings[symbol];
    if (!holding || holding.shares === 0) return;
    
    const priceData = liveState.stockPrices[symbol];
    if (!priceData) return;
    
    document.getElementById('modalTitle').textContent = `Sell ${symbol}`;
    
    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <p style="margin-bottom: 10px; color: var(--text-secondary);">Available Shares: ${holding.shares.toFixed(4)}</p>
        <p style="margin-bottom: 10px; color: var(--text-secondary);">Current Price: $${priceData.price.toFixed(2)}</p>
        <input type="number" id="sellShares" 
               placeholder="Enter shares to sell (max: ${holding.shares.toFixed(4)})" 
               min="0" max="${holding.shares}" step="0.0001">
        <button class="btn btn-primary" onclick="executeLiveSell('${symbol}')">Confirm Sale</button>
    `;
    
    document.getElementById('investmentModal').style.display = 'block';
}

function executeLiveSell(symbol) {
    const sharesInput = document.getElementById('sellShares');
    const sharesToSell = parseFloat(sharesInput.value);
    
    if (isNaN(sharesToSell) || sharesToSell <= 0) {
        alert('Please enter a valid number of shares');
        return;
    }
    
    const holding = liveState.holdings[symbol];
    if (sharesToSell > holding.shares) {
        alert('You do not have enough shares');
        return;
    }
    
    const priceData = liveState.stockPrices[symbol];
    const sellAmount = sharesToSell * priceData.price;
    
    holding.shares -= sharesToSell;
    holding.totalCost -= (sharesToSell * holding.avgPrice);
    if (holding.shares === 0) {
        holding.avgPrice = 0;
        holding.totalCost = 0;
    }
    
    liveState.cash += sellAmount;
    
    closeModal();
    updateLivePortfolio();
}

function startLiveUpdates() {
    if (liveState.updateInterval) {
        clearInterval(liveState.updateInterval);
    }
    
    liveState.updateInterval = setInterval(async () => {
        const symbols = Object.keys(liveState.stockPrices);
        if (symbols.length > 0) {
            const prices = await STOCK_API.getMultiplePrices(symbols);
            liveState.stockPrices = { ...liveState.stockPrices, ...prices };
            updateLiveStockList();
            updateLivePortfolio();
        }
    }, 5000);
    
    updateLeaderboard();
    setInterval(updateLeaderboard, 3000);
}

function updateLiveStockList() {
    const stocksList = document.getElementById('stocksList');
    const items = stocksList.querySelectorAll('.stock-item');
    
    items.forEach(item => {
        const symbol = item.querySelector('.stock-item-symbol').textContent;
        const priceData = liveState.stockPrices[symbol];
        if (priceData) {
            const priceEl = item.querySelector('.stock-item-current-price');
            const changeEl = item.querySelector('.stock-item-change');
            
            priceEl.textContent = `$${priceData.price.toFixed(2)}`;
            
            const changeClass = priceData.change >= 0 ? 'positive' : 'negative';
            const changeSign = priceData.change >= 0 ? '+' : '';
            changeEl.className = `stock-item-change ${changeClass}`;
            changeEl.textContent = `${changeSign}$${priceData.change.toFixed(2)} (${changeSign}${priceData.changePercent.toFixed(2)}%)`;
        }
    });
}

async function showStockChart(symbol, mode = 'learn') {
    document.getElementById('stockChartTitle').textContent = `${symbol} - 3 Month Chart`;
    document.getElementById('stockChartModal').style.display = 'block';
    
    let chartData;
    const symbolOnly = extractSymbol(symbol);
    
    if (mode === 'live') {
        chartData = await STOCK_API.getHistoricalData(symbolOnly, 90);
    } else {
        const scenario = gameState.currentScenario;
        if (scenario) {
            chartData = await STOCK_API.getHistoricalDataToDate(symbolOnly, scenario.date);
        } else {
            chartData = await STOCK_API.getHistoricalData(symbolOnly, 90);
        }
    }
    
    if (chartData.length === 0) {
        document.getElementById('stockChartCanvas').parentElement.innerHTML = '<p>No chart data available</p>';
        return;
    }
    
    const ctx = document.getElementById('stockChartCanvas');
    if (liveState.stockChart) {
        liveState.stockChart.destroy();
    }
    
    const isDark = document.body.classList.contains('dark-theme');
    const gridColor = isDark ? '#333333' : '#e0e0e0';
    const lineColor = isDark ? '#ffffff' : '#000000';
    
    liveState.stockChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: chartData.map(d => d.date.toLocaleDateString()),
            datasets: [{
                label: symbol,
                data: chartData.map(d => d.price),
                borderColor: lineColor,
                backgroundColor: 'transparent',
                borderWidth: 2,
                tension: 0.4,
                pointRadius: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    labels: {
                        color: isDark ? '#ffffff' : '#000000'
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        color: gridColor
                    },
                    ticks: {
                        color: isDark ? '#ffffff' : '#000000',
                        maxRotation: 45,
                        minRotation: 45
                    }
                },
                y: {
                    grid: {
                        color: gridColor
                    },
                    ticks: {
                        color: isDark ? '#ffffff' : '#000000',
                        callback: function(value) {
                            return '$' + value.toFixed(2);
                        }
                    }
                }
            }
        }
    });
}

function closeStockChartModal() {
    document.getElementById('stockChartModal').style.display = 'none';
    if (liveState.stockChart) {
        liveState.stockChart.destroy();
        liveState.stockChart = null;
    }
}

function initializeLeaderboard() {
    updateLeaderboard();
}

function updateLeaderboard() {
    // Update other students' balances (simulate trading)
    const nonCurrentUsers = leaderboardUsers.filter(user => !user.isCurrentUser);
    
    // Calculate portfolio values to see how many are below 10000
    const tempPortfolioCheck = nonCurrentUsers.map(user => ({
        user: user,
        portfolioValue: calculateStudentPortfolioValue(user)
    }));
    
    // Count how many are below 10000
    const below10000 = tempPortfolioCheck.filter(u => u.portfolioValue < 10000).length;
    const targetBelow10000 = Math.floor(Math.random() * 4) + 1; // 1-4 people
    
    leaderboardUsers.forEach(user => {
        // Skip current user - their balance is updated by updateClassroomPortfolio
        if (user.isCurrentUser) return;
        
        const change = (Math.random() - 0.5) * 200;
        let newBalance = user.balance + change;
        
        // Ensure at least 1-4 people stay below 10000
        const userPortfolioValue = calculateStudentPortfolioValue(user);
        const shouldBeBelow10000 = below10000 < targetBelow10000 && userPortfolioValue < 11000;
        
        if (shouldBeBelow10000 && newBalance > 9500) {
            // Cap balance to keep portfolio value below 10000
            newBalance = Math.min(9500, newBalance);
        }
        
        user.balance = Math.max(7000, Math.min(16000, newBalance));
    });
    
    // Calculate portfolio values for all users (same as leaderboard)
    const usersWithValues = leaderboardUsers.map(user => {
        let portfolioValue;
        if (user.isCurrentUser && user.portfolioValue !== undefined) {
            // Use stored portfolio value for current user
            portfolioValue = user.portfolioValue;
            
            // Apply realistic change limit to current user
            const now = Date.now();
            const lastUpdateTime = user.lastPortfolioUpdateTime || now;
            const timeSinceLastUpdate = now - lastUpdateTime;
            portfolioValue = applyRealisticChangeLimit(portfolioValue, user.previousPortfolioValue, timeSinceLastUpdate);
            
            // Store for next update
            user.previousPortfolioValue = portfolioValue;
            user.lastPortfolioUpdateTime = now;
        } else {
            // Calculate portfolio value for other students (change limit applied inside calculateStudentPortfolioValue)
            portfolioValue = calculateStudentPortfolioValue(user);
        }
        // Ensure value is at least 7000, but allow values above 16000 for top performers
        portfolioValue = Math.max(7000, portfolioValue);
        return {
            ...user,
            portfolioValue: portfolioValue
        };
    });
    
    // Sort by portfolio value (descending)
    usersWithValues.sort((a, b) => b.portfolioValue - a.portfolioValue);
    
    const tickerContent = document.getElementById('tickerContent');
    const currentContent = tickerContent.innerHTML;
    
    // Only update if content is empty or needs refresh
    if (tickerContent.children.length < 16) {
        tickerContent.innerHTML = '';
        
        // Create enough duplicates for seamless infinite scroll
        for (let i = 0; i < 4; i++) {
            usersWithValues.forEach((user, idx) => {
                const userDiv = document.createElement('div');
                userDiv.className = 'ticker-user';
                
                // Compare with previous value for color change
                const prevValue = idx > 0 ? usersWithValues[idx - 1].portfolioValue : user.portfolioValue;
                const changeClass = user.portfolioValue >= prevValue ? 'positive' : 'negative';
                
                userDiv.innerHTML = `
                    <span class="ticker-user-name">${user.firstName} ${user.lastName}</span>
                    <span class="ticker-user-balance ${changeClass}">$${user.portfolioValue.toFixed(2)}</span>
                `;
                tickerContent.appendChild(userDiv);
            });
        }
    } else {
        // Update existing elements
        const items = tickerContent.querySelectorAll('.ticker-user');
        let userIndex = 0;
        items.forEach((item, index) => {
            if (index % usersWithValues.length === 0) userIndex = 0;
            const user = usersWithValues[userIndex % usersWithValues.length];
            const prevValue = parseFloat(item.querySelector('.ticker-user-balance').textContent.replace('$', '').replace(',', ''));
            const changeClass = user.portfolioValue >= prevValue ? 'positive' : 'negative';
            
            item.querySelector('.ticker-user-balance').textContent = `$${user.portfolioValue.toFixed(2)}`;
            item.querySelector('.ticker-user-balance').className = `ticker-user-balance ${changeClass}`;
            userIndex++;
        });
    }
}

// New Classroom Functions
async function loadTrendingStocks() {
    const trendingSymbols = ['AAPL', 'MSFT', 'GOOGL', 'AMZN', 'TSLA'];
    const prices = await STOCK_API.getMultiplePrices(trendingSymbols);
    
    classroomState.trendingStocks = trendingSymbols.map(symbol => ({
        symbol,
        data: prices[symbol]
    })).filter(stock => stock.data);
    
    loadDailyTrendingStocks();
}

// displayTrendingStocks removed - only using daily trending stocks now (one row)

async function loadDailyTrendingStocks() {
    // Popular stocks that are often trending
    const dailyTrendingSymbols = ['NVDA', 'META', 'NFLX', 'AMD', 'INTC', 'CRM', 'PYPL', 'UBER', 'LYFT', 'SPOT'];
    
    try {
        // Use simulated prices for real-time updates
        const prices = {};
        for (const symbol of dailyTrendingSymbols) {
            prices[symbol] = getSimulatedPriceData(symbol) || await getSimulatedPrice(symbol);
        }
        
        // Sort by absolute 5-day change percentage (most volatile/moving over 5 days)
        const trending = dailyTrendingSymbols
            .map(symbol => ({
                symbol,
                data: prices[symbol]
            }))
            .filter(stock => stock.data)
            .sort((a, b) => Math.abs(b.data.fiveDayChangePercent || 0) - Math.abs(a.data.fiveDayChangePercent || 0))
            .slice(0, 5); // Top 5 trending
        
        displayDailyTrendingStocks(trending);
    } catch (error) {
        console.error('Error loading daily trending stocks:', error);
    }
}

function displayDailyTrendingStocks(trending) {
    const container = document.getElementById('dailyTrending');
    if (!container) return;
    
    container.innerHTML = '';
    
    trending.forEach(stock => {
        if (!stock.data) return;
        
        // Use 5-day change percentage for trending stocks display
        const fiveDayChangePercent = stock.data.fiveDayChangePercent || 0;
        const changeClass = fiveDayChangePercent >= 0 ? 'positive' : 'negative';
        const changeSign = fiveDayChangePercent >= 0 ? '+' : '';
        
        const item = document.createElement('span');
        item.className = 'daily-trending-item';
        item.innerHTML = `
            <span class="daily-trending-symbol">${stock.symbol}</span>
            <span class="daily-trending-price ${changeClass}">$${stock.data.price.toFixed(2)}</span>
            <span class="daily-trending-change ${changeClass}">${changeSign}${Math.abs(fiveDayChangePercent).toFixed(2)}%</span>
        `;
        
        // Make it clickable to search
        item.style.cursor = 'pointer';
        item.addEventListener('click', () => {
            document.getElementById('classroomStockSearch').value = stock.symbol;
            searchStock(stock.symbol);
        });
        
        container.appendChild(item);
    });
}

function initializeClassroomCompetition() {
    // Set up 30 students competition with unique first and last names
    if (leaderboardUsers.length < 30) {
        const firstNames = ['Alex', 'Jordan', 'Taylor', 'Casey', 'Morgan', 'Riley', 'Avery', 'Quinn', 'Sage', 'River',
                      'Blake', 'Cameron', 'Dakota', 'Hayden', 'Jamie', 'Kai', 'Logan', 'Parker', 'Reese', 'Skylar',
                      'Finley', 'Harper', 'Phoenix', 'Rowan', 'Sawyer', 'Sam', 'Chris', 'Pat', 'Drew', 'Lee'];
        const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez',
                      'Hernandez', 'Lopez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee',
                      'Thompson', 'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker', 'Young'];
        const stockSymbols = ['AAPL', 'MSFT', 'GOOGL', 'AMZN', 'TSLA', 'META', 'NVDA', 'NFLX', 'AMD', 'INTC'];
        
        // Track used name combinations to avoid duplicates
        const usedNames = new Set();
        leaderboardUsers.forEach(user => {
            usedNames.add(`${user.firstName} ${user.lastName}`);
        });
        
        for (let i = leaderboardUsers.length; i < 30; i++) {
            const holdings = {};
            // Give each student 1-3 random holdings
            const numHoldings = Math.floor(Math.random() * 3) + 1;
            for (let j = 0; j < numHoldings; j++) {
                const symbol = stockSymbols[Math.floor(Math.random() * stockSymbols.length)];
                if (!holdings[symbol]) {
                    holdings[symbol] = {
                        shares: Math.floor(Math.random() * 20) + 1,
                        avgPrice: Math.random() * 200 + 50
                    };
                }
            }
            
            // Generate unique name combination
            let firstName, lastName, fullName;
            do {
                firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
                lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
                fullName = `${firstName} ${lastName}`;
            } while (usedNames.has(fullName));
            
            usedNames.add(fullName);
            
            // Ensure some students (1-4) have values below 10,000
            // For first 4 students, give them values between 7000-10000
            // For others, give them values between 10000-16000
            let balance;
            if (leaderboardUsers.length < 4) {
                balance = 7000 + Math.random() * 3000; // Random between 7000 and 10000
            } else {
                balance = 10000 + Math.random() * 6000; // Random between 10000 and 16000
            }
            
            leaderboardUsers.push({
                firstName: firstName,
                lastName: lastName,
                balance: balance,
                holdings: holdings || {}
            });
        }
    }
}

async function searchStock(input) {
    if (!input || input.trim() === '') {
        alert('Please enter a stock name or symbol');
        return;
    }
    
    // Try to get symbol from name, otherwise use input as symbol
    const upperSymbol = getSymbolFromName(input) || input.trim().toUpperCase();
    
    // Show loading state
    const container = document.getElementById('searchedStockContainer');
    if (!container) {
        console.error('searchedStockContainer not found');
        return;
    }
    
    container.style.display = 'block';
    container.innerHTML = '<div style="text-align: center; padding: 20px; color: var(--text-secondary);">Loading stock data...</div>';
    
    try {
        console.log('Searching for stock:', upperSymbol);
        const priceData = await getSimulatedPrice(upperSymbol);
        console.log('Price data received:', priceData);
        
        if (!priceData || !priceData.price) {
            container.innerHTML = `
                <div style="text-align: center; padding: 20px; color: #f44336;">
                    <p style="margin-bottom: 10px;">Stock not found: ${upperSymbol}</p>
                    <p style="font-size: 0.9em; color: var(--text-secondary);">Please check the symbol and try again.</p>
                    <p style="font-size: 0.8em; color: var(--text-secondary); margin-top: 10px;">Common symbols: AAPL, MSFT, GOOGL, AMZN, TSLA</p>
                </div>
            `;
            return;
        }
        
        // Store in classroomState for use in modals
        classroomState.currentStock = {
            symbol: upperSymbol,
            data: priceData
        };
        classroomState.stockPrices[upperSymbol] = priceData;
        
        console.log('Displaying stock:', upperSymbol, priceData);
        displaySearchedStock(upperSymbol, priceData);
    } catch (error) {
        console.error('Error searching stock:', error);
        container.innerHTML = `
            <div style="text-align: center; padding: 20px; color: #f44336;">
                <p style="margin-bottom: 10px;">Error loading stock data</p>
                <p style="font-size: 0.9em; color: var(--text-secondary);">${error.message || 'Please try again later'}</p>
            </div>
        `;
    }
}

function displaySearchedStock(symbol, priceData) {
    const container = document.getElementById('searchedStockContainer');
    if (!container) {
        console.error('searchedStockContainer not found');
        return;
    }
    
    container.style.display = 'block';
    
    // Ensure we have valid price data
    if (!priceData || typeof priceData.price !== 'number') {
        console.error('Invalid price data:', priceData);
        container.innerHTML = '<div style="text-align: center; padding: 20px; color: #f44336;">Invalid stock data received</div>';
        return;
    }
    
    // Use 5-day change percentage like trending stocks
    const fiveDayChangePercent = priceData.fiveDayChangePercent || 0;
    const changeClass = fiveDayChangePercent >= 0 ? 'positive' : 'negative';
    const changeSign = fiveDayChangePercent >= 0 ? '+' : '-';
    
    container.innerHTML = `
        <div class="searched-stock-header">
            <div class="searched-stock-info">
                <div class="searched-stock-symbol">${symbol}</div>
                <div class="searched-stock-name">${getStockName(symbol)}</div>
                <div class="searched-stock-price ${changeClass}">$${priceData.price.toFixed(2)}</div>
                <div class="searched-stock-change ${changeClass}">
                    ${changeSign}${Math.abs(fiveDayChangePercent).toFixed(2)}%
                </div>
            </div>
            <button class="ai-lightbulb-btn" onclick="openChatbotForStock('${symbol}')" title="Ask AI about this stock">💡</button>
        </div>
        <div class="searched-stock-actions">
            <button class="btn-buy" onclick="openClassroomBuyModal('${symbol}')">Buy</button>
            <button class="btn-sell" onclick="openClassroomSellModal('${symbol}')">Sell</button>
            <button class="btn-short" onclick="openClassroomShortModal('${symbol}')">Short</button>
        </div>
    `;
    
    console.log('Stock displayed successfully:', symbol);
}

function openClassroomBuyModal(symbol) {
    const priceData = classroomState.stockPrices[symbol] || classroomState.currentStock?.data;
    if (!priceData) {
        alert('Stock price not available');
        return;
    }
    
    document.getElementById('modalTitle').textContent = `Buy ${symbol}`;
    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <p style="margin-bottom: 15px; color: var(--text-secondary);">Current Price: $${priceData.price.toFixed(2)}</p>
        <input type="number" id="investmentAmount" 
               placeholder="Enter amount (max: $${classroomState.cash.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})})" 
               min="0" max="${classroomState.cash}" step="0.01">
        <button class="btn btn-primary" onclick="executeClassroomBuy('${symbol}', ${priceData.price})">Confirm Buy</button>
    `;
    document.getElementById('investmentModal').style.display = 'block';
}

function executeClassroomBuy(symbol, price) {
    const amountInput = document.getElementById('investmentAmount');
    const amount = parseFloat(amountInput.value);
    
    if (isNaN(amount) || amount <= 0) {
        alert('Please enter a valid investment amount');
        return;
    }
    
    if (amount > classroomState.cash) {
        alert('You do not have sufficient cash');
        return;
    }
    
    const shares = amount / price;
    
    if (!classroomState.holdings[symbol]) {
        classroomState.holdings[symbol] = {
            shares: 0,
            avgPrice: 0,
            totalCost: 0
        };
    }
    
    const holding = classroomState.holdings[symbol];
    const totalCost = holding.totalCost + amount;
    const totalShares = holding.shares + shares;
    
    holding.shares = totalShares;
    holding.avgPrice = totalCost / totalShares;
    holding.totalCost = totalCost;
    
    classroomState.cash -= amount;
    
    closeModal();
    updateClassroomPortfolio();
}

function openClassroomSellModal(symbol) {
    const holding = classroomState.holdings[symbol];
    if (!holding || holding.shares === 0) {
        alert('You do not have any shares to sell');
        return;
    }
    
    const priceData = classroomState.stockPrices[symbol] || classroomState.currentStock?.data;
    if (!priceData) {
        alert('Stock price not available');
        return;
    }
    
    document.getElementById('modalTitle').textContent = `Sell ${symbol}`;
    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <p style="margin-bottom: 10px; color: var(--text-secondary);">Available Shares: ${holding.shares.toFixed(4)}</p>
        <p style="margin-bottom: 10px; color: var(--text-secondary);">Current Price: $${priceData.price.toFixed(2)}</p>
        <input type="number" id="sellShares" 
               placeholder="Enter shares to sell (max: ${holding.shares.toFixed(4)})" 
               min="0" max="${holding.shares}" step="0.0001">
        <button class="btn btn-primary" onclick="executeClassroomSell('${symbol}')">Confirm Sale</button>
    `;
    document.getElementById('investmentModal').style.display = 'block';
}

function executeClassroomSell(symbol) {
    const sharesInput = document.getElementById('sellShares');
    const sharesToSell = parseFloat(sharesInput.value);
    
    if (isNaN(sharesToSell) || sharesToSell <= 0) {
        alert('Please enter a valid number of shares');
        return;
    }
    
    const holding = classroomState.holdings[symbol];
    if (sharesToSell > holding.shares) {
        alert('You do not have enough shares');
        return;
    }
    
    const priceData = classroomState.stockPrices[symbol] || classroomState.currentStock?.data;
    const sellAmount = sharesToSell * priceData.price;
    
    holding.shares -= sharesToSell;
    holding.totalCost -= (sharesToSell * holding.avgPrice);
    if (holding.shares === 0) {
        holding.avgPrice = 0;
        holding.totalCost = 0;
    }
    
    classroomState.cash += sellAmount;
    
    closeModal();
    updateClassroomPortfolio();
}

function openClassroomShortModal(symbol) {
    const priceData = classroomState.stockPrices[symbol] || classroomState.currentStock?.data;
    if (!priceData) {
        alert('Stock price not available');
        return;
    }
    
    document.getElementById('modalTitle').textContent = `Short ${symbol}`;
    const modalBody = document.getElementById('modalBody');
    const existingShort = classroomState.shorts[symbol] || { shares: 0 };
    
    modalBody.innerHTML = `
        <p style="margin-bottom: 15px; color: var(--text-secondary);">Current Price: $${priceData.price.toFixed(2)}</p>
        <p style="margin-bottom: 15px; color: var(--text-secondary);">Current Short Position: ${existingShort.shares.toFixed(4)} shares</p>
        <input type="number" id="shortShares" 
               placeholder="Enter shares to short" 
               min="0" step="0.0001">
        <button class="btn btn-primary" onclick="executeClassroomShort('${symbol}', ${priceData.price})">Confirm Short</button>
    `;
    document.getElementById('investmentModal').style.display = 'block';
}

function executeClassroomShort(symbol, price) {
    const sharesInput = document.getElementById('shortShares');
    const sharesToShort = parseFloat(sharesInput.value);
    
    if (isNaN(sharesToShort) || sharesToShort <= 0) {
        alert('Please enter a valid number of shares');
        return;
    }
    
    const shortValue = sharesToShort * price;
    if (shortValue > classroomState.cash) {
        alert('Insufficient cash for margin requirement');
        return;
    }
    
    if (!classroomState.shorts[symbol]) {
        classroomState.shorts[symbol] = {
            shares: 0,
            avgPrice: 0,
            totalValue: 0
        };
    }
    
    const short = classroomState.shorts[symbol];
    const totalValue = short.totalValue + shortValue;
    const totalShares = short.shares + sharesToShort;
    
    short.shares = totalShares;
    short.avgPrice = totalValue / totalShares;
    short.totalValue = totalValue;
    
    // Reserve cash for margin (typically 50% of short value)
    classroomState.cash -= shortValue * 0.5;
    
    closeModal();
    updateClassroomPortfolio();
}

function updateClassroomPortfolio() {
    document.getElementById('classroomCash').textContent = `$${classroomState.cash.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    
    let totalValue = classroomState.cash;
    let totalGainLoss = 0;
    
    // Calculate long positions
    Object.keys(classroomState.holdings).forEach(symbol => {
        const holding = classroomState.holdings[symbol];
        const priceData = classroomState.stockPrices[symbol];
        if (priceData && holding.shares > 0) {
            const currentValue = holding.shares * priceData.price;
            totalValue += currentValue;
            totalGainLoss += (currentValue - (holding.shares * holding.avgPrice));
        }
    });
    
    // Calculate short positions (gain when price goes down)
    Object.keys(classroomState.shorts).forEach(symbol => {
        const short = classroomState.shorts[symbol];
        const priceData = classroomState.stockPrices[symbol];
        if (priceData && short.shares > 0) {
            const shortValue = short.shares * priceData.price;
            const gain = (short.avgPrice * short.shares) - shortValue;
            totalValue += (short.avgPrice * short.shares * 0.5) + gain; // Return margin + gain
            totalGainLoss += gain;
        }
    });
    
    document.getElementById('classroomTotalValue').textContent = `$${totalValue.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    
    const overallGainLoss = totalValue - 10000;
    const gainLossElement = document.getElementById('classroomGainLoss');
    gainLossElement.textContent = `$${overallGainLoss.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    gainLossElement.className = overallGainLoss >= 0 ? 'summary-value positive' : 'summary-value negative';
    
    // Update current user in leaderboard if logged in
    if (currentUser && currentUser.firstName && currentUser.lastName) {
        const userIndex = leaderboardUsers.findIndex(u => 
            u.firstName === currentUser.firstName && u.lastName === currentUser.lastName
        );
        
        const existingUser = userIndex >= 0 ? leaderboardUsers[userIndex] : null;
        const userEntry = {
            firstName: currentUser.firstName,
            lastName: currentUser.lastName,
            balance: classroomState.cash, // Store cash separately, portfolio value will be calculated
            holdings: { ...classroomState.holdings },
            previousRank: existingUser ? existingUser.previousRank : null,
            previousPortfolioValue: existingUser ? existingUser.previousPortfolioValue : null,
            lastPortfolioUpdateTime: existingUser ? existingUser.lastPortfolioUpdateTime : null,
            isCurrentUser: true,
            portfolioValue: totalValue // Store the exact portfolio value calculated here
        };
        
        if (userIndex >= 0) {
            leaderboardUsers[userIndex] = userEntry;
        } else {
            leaderboardUsers.push(userEntry);
        }
    }
    
    // Update rank
    updateClassroomRank(totalValue);
    updateClassroomHoldingsDisplay();
}

function updateClassroomRank(portfolioValue) {
    // Calculate actual rank based on leaderboard position using portfolio value
    if (!currentUser || !currentUser.firstName || !currentUser.lastName) {
        document.getElementById('classroomRank').textContent = '#-';
        return;
    }
    
    // Calculate portfolio values for all students
    // For current user, use the exact portfolioValue passed in or stored
    const studentsWithValues = leaderboardUsers.map(user => {
        const isCurrentUser = user.firstName === currentUser.firstName && 
                             user.lastName === currentUser.lastName;
        if (isCurrentUser) {
            // Use the exact portfolio value passed to this function
            return {
                ...user,
                portfolioValue: portfolioValue
            };
        } else {
            // Calculate for other students
            return {
                ...user,
                portfolioValue: calculateStudentPortfolioValue(user)
            };
        }
    });
    
    // Ensure at least 1-4 people have portfolio values below 10000
    const nonCurrentUsersList = studentsWithValues.filter(u => !u.isCurrentUser);
    const below10000Count = nonCurrentUsersList.filter(u => u.portfolioValue < 10000).length;
    const targetBelow10000 = Math.floor(Math.random() * 4) + 1; // 1-4 people
    
    if (below10000Count < targetBelow10000) {
        // Find users closest to 10000 and adjust their portfolio values to be below 10000
        const sortedByValue = [...nonCurrentUsersList].sort((a, b) => a.portfolioValue - b.portfolioValue);
        const needToLower = targetBelow10000 - below10000Count;
        
        for (let i = 0; i < needToLower && i < sortedByValue.length; i++) {
            const userToAdjust = sortedByValue[i];
            if (userToAdjust.portfolioValue >= 10000 && userToAdjust.portfolioValue < 11000) {
                // Adjust to be just below 10000
                userToAdjust.portfolioValue = 7000 + Math.random() * 2999; // Between 7000 and 9999
                // Also adjust the underlying balance to match
                const originalUser = leaderboardUsers.find(u => 
                    u.firstName === userToAdjust.firstName && u.lastName === userToAdjust.lastName
                );
                if (originalUser) {
                    originalUser.balance = Math.min(originalUser.balance, 9500);
                }
            }
        }
    }
    
    // Sort by portfolio value (descending)
    const sorted = studentsWithValues.sort((a, b) => b.portfolioValue - a.portfolioValue);
    
    // Find current user's rank
    const userRank = sorted.findIndex(u => 
        u.firstName === currentUser.firstName && u.lastName === currentUser.lastName
    );
    
    if (userRank >= 0) {
        const rank = userRank + 1; // Add 1 because findIndex is 0-based
        document.getElementById('classroomRank').textContent = `#${rank}`;
    } else {
        document.getElementById('classroomRank').textContent = '#-';
    }
}

function updateClassroomHoldingsDisplay() {
    const holdingsList = document.getElementById('classroomHoldingsList');
    holdingsList.innerHTML = '';
    
    const hasPositions = Object.keys(classroomState.holdings).some(s => classroomState.holdings[s].shares > 0) ||
                        Object.keys(classroomState.shorts).some(s => classroomState.shorts[s].shares > 0);
    
    if (!hasPositions) {
        holdingsList.innerHTML = '<p class="empty-state">No positions yet</p>';
        return;
    }
    
    // Display long positions
    Object.keys(classroomState.holdings).forEach(symbol => {
        const holding = classroomState.holdings[symbol];
        if (holding.shares === 0) return;
        
        const priceData = classroomState.stockPrices[symbol];
        if (!priceData) return;
        
        const currentValue = holding.shares * priceData.price;
        const gainLoss = currentValue - (holding.shares * holding.avgPrice);
        
        const holdingDiv = document.createElement('div');
        holdingDiv.className = 'investment-slot';
        holdingDiv.innerHTML = `
            <div class="investment-slot-header">
                <div class="investment-slot-name">${symbol} (Long)</div>
                <div class="investment-slot-value">$${currentValue.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>
            </div>
            <div class="investment-slot-details">
                <div>
                    <div>Shares: ${holding.shares.toFixed(4)}</div>
                    <div>Avg Price: $${holding.avgPrice.toFixed(2)}</div>
                </div>
                <div>
                    <div>Current: $${priceData.price.toFixed(2)}</div>
                    <div class="${gainLoss >= 0 ? 'positive' : 'negative'}">
                        ${gainLoss >= 0 ? '+' : ''}$${gainLoss.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                    </div>
                </div>
            </div>
        `;
        holdingsList.appendChild(holdingDiv);
    });
    
    // Display short positions
    Object.keys(classroomState.shorts).forEach(symbol => {
        const short = classroomState.shorts[symbol];
        if (short.shares === 0) return;
        
        const priceData = classroomState.stockPrices[symbol];
        if (!priceData) return;
        
        const shortValue = short.shares * priceData.price;
        const gain = (short.avgPrice * short.shares) - shortValue;
        
        const holdingDiv = document.createElement('div');
        holdingDiv.className = 'investment-slot';
        holdingDiv.innerHTML = `
            <div class="investment-slot-header">
                <div class="investment-slot-name">${symbol} (Short)</div>
                <div class="investment-slot-value">$${gain.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>
            </div>
            <div class="investment-slot-details">
                <div>
                    <div>Shares: ${short.shares.toFixed(4)}</div>
                    <div>Avg Price: $${short.avgPrice.toFixed(2)}</div>
                </div>
                <div>
                    <div>Current: $${priceData.price.toFixed(2)}</div>
                    <div class="${gain >= 0 ? 'positive' : 'negative'}">
                        ${gain >= 0 ? '+' : ''}$${gain.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                    </div>
                </div>
            </div>
        `;
        holdingsList.appendChild(holdingDiv);
    });
}

function startClassroomUpdates() {
    if (classroomState.updateInterval) {
        clearInterval(classroomState.updateInterval);
    }
    if (classroomState.priceSimulationInterval) {
        clearInterval(classroomState.priceSimulationInterval);
    }
    
    // Initialize simulated prices from real data
    initializePriceSimulation();
    
    // Start price simulation (updates every 2 seconds during market hours)
    startPriceSimulation();
    
    classroomState.updateInterval = setInterval(async () => {
        // Update trending stocks
        // Removed displayTrendingStocks - only using daily trending now
        
        // Update daily trending stocks
        loadDailyTrendingStocks();
        
        // Update current stock if searched
        if (classroomState.currentStock) {
            const priceData = await getSimulatedPrice(classroomState.currentStock.symbol);
            if (priceData) {
                classroomState.currentStock.data = priceData;
                classroomState.stockPrices[classroomState.currentStock.symbol] = priceData;
                displaySearchedStock(classroomState.currentStock.symbol, priceData);
            }
        }
        
        // Update all tracked stocks
        const allSymbols = [...new Set([
            ...Object.keys(classroomState.holdings),
            ...Object.keys(classroomState.shorts),
            ...(classroomState.currentStock ? [classroomState.currentStock.symbol] : [])
        ])];
        
        if (allSymbols.length > 0) {
            const prices = {};
            for (const symbol of allSymbols) {
                prices[symbol] = await getSimulatedPrice(symbol);
            }
            classroomState.stockPrices = { ...classroomState.stockPrices, ...prices };
            updateClassroomPortfolio();
        }
        
        // Update portfolio and stocks (leaderboard updated separately below)
    }, 10000); // Update stocks every 10 seconds
    
    // Update leaderboard constantly (every 2 seconds)
    updateClassroomLeaderboard();
    setInterval(() => {
        // Update other students' balances slightly to simulate trading
        // Skip current user - their portfolio is updated by updateClassroomPortfolio
        leaderboardUsers.forEach(user => {
            if (user.isCurrentUser) return;
            const change = (Math.random() - 0.5) * 100; // Smaller changes
            // Allow values to exceed 16000, but keep most values close to that range
            // Use a soft cap - values can go up to ~18000-20000 for top performers
            const newBalance = user.balance + change;
            user.balance = Math.max(7000, newBalance > 18000 ? 18000 + (newBalance - 18000) * 0.3 : newBalance);
        });
        updateClassroomLeaderboard();
        updateLeaderboard(); // Update ticker with same portfolio values
    }, 2000); // Update every 2 seconds
    
    updateLeaderboard();
    setInterval(updateLeaderboard, 3000);
}

// Stock Price Simulation Functions
async function initializePriceSimulation() {
    // Initialize base prices from real API for all tracked symbols
    const allSymbols = [
        ...Object.keys(classroomState.holdings),
        ...Object.keys(classroomState.shorts),
        ...(classroomState.currentStock ? [classroomState.currentStock.symbol] : []),
        'NVDA', 'META', 'NFLX', 'AMD', 'INTC', 'CRM', 'PYPL', 'UBER', 'LYFT', 'SPOT',
        'AAPL', 'MSFT', 'GOOGL', 'AMZN', 'TSLA'
    ];
    
    const uniqueSymbols = [...new Set(allSymbols)];
    
    for (const symbol of uniqueSymbols) {
        if (!classroomState.simulatedPrices[symbol]) {
            try {
                const realPrice = await STOCK_API.getCurrentPrice(symbol);
                if (realPrice) {
                    // Initialize with a price 5 days ago (simulate by reducing by a random amount)
                    // This gives us a starting point for 5-day calculations
                    const fiveDaysAgoMultiplier = 0.97 + (Math.random() * 0.06); // Between 97% and 103% of current price
                    const priceFiveDaysAgo = realPrice.price * fiveDaysAgoMultiplier;
                    
                    classroomState.simulatedPrices[symbol] = {
                        basePrice: realPrice.price,
                        openingPrice: realPrice.openingPrice || realPrice.price,
                        previousClose: realPrice.previousClose || realPrice.price,
                        priceFiveDaysAgo: priceFiveDaysAgo, // Store 5-day ago price for trending calculations
                        priceHistory: [{ price: priceFiveDaysAgo, timestamp: Date.now() - (5 * 24 * 60 * 60 * 1000) }], // Initialize with 5 days ago
                        lastUpdate: Date.now(),
                        updateCount: 0
                    };
                }
            } catch (error) {
                console.warn(`Failed to initialize price for ${symbol}:`, error);
            }
        }
    }
}

function startPriceSimulation() {
    // Update prices constantly every 10 seconds (always running, not just market hours)
    classroomState.priceSimulationInterval = setInterval(() => {
        // Simulate realistic price changes for all tracked stocks
        Object.keys(classroomState.simulatedPrices).forEach(symbol => {
            const simData = classroomState.simulatedPrices[symbol];
            if (!simData) return;
            
            // Generate a small, realistic random change (-0.1% to +0.1% per update)
            // This creates more gradual, realistic price movements
            const changePercent = (Math.random() - 0.5) * 0.2; // Max 0.1% change per update
            const change = simData.basePrice * (changePercent / 100);
            
            // Update base price
            simData.basePrice = Math.max(0.01, simData.basePrice + change);
            simData.lastUpdate = Date.now();
            
            // Track price history for 5-day calculation (store prices at intervals)
            if (!simData.priceHistory) {
                simData.priceHistory = [];
            }
            
            // Store price every ~10 minutes of simulation (every 60 updates = 10 minutes)
            // For 5 days, we need 5 * 6.5 hours * 6 updates/hour = ~195 updates
            if (!simData.updateCount) simData.updateCount = 0;
            simData.updateCount++;
            
            // Store price snapshot every 6 updates (approximately every minute)
            // This ensures we have enough data points for 5-day tracking
            if (simData.updateCount % 6 === 0) {
                simData.priceHistory.push({
                    price: simData.basePrice,
                    timestamp: Date.now()
                });
                
                // Keep only last 5 days of history (approximately 5 days * 24 hours * 60 minutes = 7200 entries)
                // But we'll use a smaller buffer since we're simulating faster
                if (simData.priceHistory.length > 720) {
                    simData.priceHistory.shift();
                    // Update priceFiveDaysAgo to be the oldest entry
                    if (simData.priceHistory.length > 0) {
                        simData.priceFiveDaysAgo = simData.priceHistory[0].price;
                    }
                }
            }
        });
        
        // Update all tracked stocks in stockPrices
        Object.keys(classroomState.simulatedPrices).forEach(symbol => {
            const priceData = getSimulatedPriceData(symbol);
            if (priceData) {
                classroomState.stockPrices[symbol] = priceData;
            }
        });
        
        // Update displayed stocks if they're visible
        if (classroomState.currentStock) {
            const symbol = classroomState.currentStock.symbol;
            if (classroomState.simulatedPrices[symbol]) {
                const priceData = getSimulatedPriceData(symbol);
                if (priceData) {
                    classroomState.currentStock.data = priceData;
                    classroomState.stockPrices[symbol] = priceData;
                    displaySearchedStock(symbol, priceData);
                }
            }
        }
        
        // Update trending stocks display
        loadDailyTrendingStocks();
        
        // Update portfolio
        updateClassroomPortfolio();
    }, 10000); // Update every 10 seconds
}

async function getSimulatedPrice(symbol) {
    // If we have simulated data, use it; otherwise fetch real price and initialize
    if (classroomState.simulatedPrices[symbol]) {
        return getSimulatedPriceData(symbol);
    } else {
        // Initialize with real price
        try {
            const realPrice = await STOCK_API.getCurrentPrice(symbol);
            if (realPrice) {
                // Initialize with a price 5 days ago for 5-day calculations
                const fiveDaysAgoMultiplier = 0.97 + (Math.random() * 0.06); // Between 97% and 103% of current price
                const priceFiveDaysAgo = realPrice.price * fiveDaysAgoMultiplier;
                
                classroomState.simulatedPrices[symbol] = {
                    basePrice: realPrice.price,
                    openingPrice: realPrice.openingPrice || realPrice.price,
                    previousClose: realPrice.previousClose || realPrice.price,
                    priceFiveDaysAgo: priceFiveDaysAgo,
                    priceHistory: [{ price: priceFiveDaysAgo, timestamp: Date.now() - (5 * 24 * 60 * 60 * 1000) }],
                    lastUpdate: Date.now(),
                    updateCount: 0
                };
                return getSimulatedPriceData(symbol);
            }
        } catch (error) {
            console.warn(`Failed to get price for ${symbol}:`, error);
        }
        return null;
    }
}

function getSimulatedPriceData(symbol) {
    const simData = classroomState.simulatedPrices[symbol];
    if (!simData) return null;
    
    const currentPrice = simData.basePrice;
    const openingPrice = simData.openingPrice;
    const change = currentPrice - openingPrice;
    const changePercent = openingPrice ? (change / openingPrice) * 100 : 0;
    
    // Calculate 5-day change for trending stocks
    let fiveDayChange = 0;
    let fiveDayChangePercent = 0;
    
    if (simData.priceFiveDaysAgo) {
        fiveDayChange = currentPrice - simData.priceFiveDaysAgo;
        fiveDayChangePercent = simData.priceFiveDaysAgo ? (fiveDayChange / simData.priceFiveDaysAgo) * 100 : 0;
    } else if (simData.priceHistory && simData.priceHistory.length > 0) {
        // Use oldest price in history as 5-day ago price
        const oldestPrice = simData.priceHistory[0].price;
        fiveDayChange = currentPrice - oldestPrice;
        fiveDayChangePercent = oldestPrice ? (fiveDayChange / oldestPrice) * 100 : 0;
        // Also update priceFiveDaysAgo for future use
        simData.priceFiveDaysAgo = oldestPrice;
    } else {
        // Fallback: calculate from initial price if available
        // Estimate 5 days ago as a slight variation from current
        if (!simData.priceFiveDaysAgo) {
            const fiveDaysAgoMultiplier = 0.97 + (Math.random() * 0.06);
            simData.priceFiveDaysAgo = currentPrice * fiveDaysAgoMultiplier;
        }
        fiveDayChange = currentPrice - simData.priceFiveDaysAgo;
        fiveDayChangePercent = simData.priceFiveDaysAgo ? (fiveDayChange / simData.priceFiveDaysAgo) * 100 : 0;
    }
    
    return {
        price: currentPrice,
        openingPrice: openingPrice,
        previousClose: simData.previousClose,
        change: change,
        changePercent: changePercent,
        fiveDayChange: fiveDayChange,
        fiveDayChangePercent: fiveDayChangePercent,
        volume: 0, // Volume not simulated
        marketTime: new Date()
    };
}

// AI Chatbot Functions
let currentChatbotContext = {
    symbol: null,
    scenario: null
};

function setupChatbot() {
    const chatbotClose = document.getElementById('chatbotClose');
    const chatbotSend = document.getElementById('chatbotSend');
    const chatbotInput = document.getElementById('chatbotInput');
    
    if (chatbotClose && !chatbotClose.hasAttribute('data-listener-attached')) {
        chatbotClose.addEventListener('click', () => {
            document.getElementById('aiChatbot').style.display = 'none';
            // Clear context when closing
            currentChatbotContext = { symbol: null, scenario: null };
        });
        chatbotClose.setAttribute('data-listener-attached', 'true');
    }
    
    if (chatbotSend && !chatbotSend.hasAttribute('data-listener-attached')) {
        chatbotSend.addEventListener('click', sendChatMessage);
        chatbotSend.setAttribute('data-listener-attached', 'true');
    }
    
    if (chatbotInput && !chatbotInput.hasAttribute('data-listener-attached')) {
        chatbotInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendChatMessage();
            }
        });
        chatbotInput.setAttribute('data-listener-attached', 'true');
        // Ensure input is not disabled
        chatbotInput.disabled = false;
        chatbotInput.readOnly = false;
    }
}

function openChatbotForStock(symbol) {
    const chatbot = document.getElementById('aiChatbot');
    const messagesContainer = document.getElementById('chatbotMessages');
    
    if (!chatbot) {
        console.error('Chatbot element not found');
        return;
    }
    
    if (!messagesContainer) {
        console.error('Messages container not found');
        return;
    }
    
    // Show the chatbot - use 'flex' to match CSS
    chatbot.style.display = 'flex';
    
    // Set context
    currentChatbotContext.symbol = symbol;
    currentChatbotContext.scenario = gameState.currentScenario;
    
    // Clear previous messages completely
    messagesContainer.innerHTML = '';
    
    // Ensure chatbot is set up first
    setupChatbot();
    
    // Determine if we're on Classroom or Learn page
    const isClassroomPage = classroomState && Object.keys(classroomState.stockPrices).length > 0;
    
    // Add initial greeting based on page
    if (isClassroomPage) {
        addChatMessage('bot', 'Hello! I\'m the Rewind AI Assistant for the Classroom page. I can help you analyze current stocks from 2026 and make investment decisions based on real-time market data!');
    } else {
        addChatMessage('bot', 'Hello! I\'m the Rewind AI Assistant. Ask me anything about stocks and investing!');
    }
    
    // Add context message after a brief delay
    setTimeout(() => {
        if (isClassroomPage) {
            addChatMessage('bot', `I can help you analyze ${symbol} based on current market data from 2026. What would you like to know?`);
        } else {
            addChatMessage('bot', `I can help you analyze ${symbol}. What would you like to know?`);
        }
    }, 100);
}

async function sendChatMessage() {
    const input = document.getElementById('chatbotInput');
    const message = input.value.trim();
    
    if (message === '') return;
    
    addChatMessage('user', message);
    input.value = '';
    
    // Generate AI response with context
    setTimeout(async () => {
        const response = await generateAIResponse(message);
        addChatMessage('bot', response);
    }, 500);
}

function addChatMessage(type, message) {
    const messagesContainer = document.getElementById('chatbotMessages');
    
    if (!messagesContainer) {
        console.error('Messages container not found');
        return;
    }
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${type}-message`;
    
    // Convert markdown-style formatting to HTML
    let formattedMessage = message
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // Bold
        .replace(/\n/g, '<br>'); // Line breaks
    
    const messageP = document.createElement('p');
    messageP.innerHTML = formattedMessage;
    messageDiv.appendChild(messageP);
    
    messagesContainer.appendChild(messageDiv);
    
    // Force scroll to bottom
    requestAnimationFrame(() => {
        if (messagesContainer) {
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }
    });
}

async function generateAIResponse(userMessage) {
    const lowerMessage = userMessage.toLowerCase().trim();
    const scenario = currentChatbotContext.scenario || gameState.currentScenario;
    
    // Check if we're on Classroom page - get stock data from classroomState
    const isClassroomPage = classroomState && Object.keys(classroomState.stockPrices).length > 0;
    const currentSymbol = currentChatbotContext.symbol;
    
    // Get available stocks from current scenario (Learn page) or classroomState (Classroom page)
    const availableStocks = scenario && scenario.stocks ? scenario.stocks : [];
    
    // For Classroom page, get current stock data
    let classroomStockData = null;
    if (isClassroomPage && currentSymbol) {
        classroomStockData = classroomState.stockPrices[currentSymbol] || 
                            (classroomState.currentStock && classroomState.currentStock.symbol === currentSymbol ? classroomState.currentStock.data : null);
    }
    
    // Greetings
    if (lowerMessage.match(/^(hi|hello|hey|greetings|howdy|what's up|sup)\s*[!.]*$/i)) {
        if (isClassroomPage) {
            return 'Hello! I\'m the Rewind AI Assistant for the Classroom page. I can help you analyze current stocks from 2026 and make investment decisions based on real-time market data. What would you like to know?';
        } else {
            return 'Hello! I\'m the Rewind AI Assistant. I can help you with stock analysis, investment advice, questions about financial markets, or general questions. What would you like to know?';
        }
    }
    
    // Questions about what the chatbot can do
    if (lowerMessage.includes('what can you') || lowerMessage.includes('what do you') || lowerMessage.includes('help me') || lowerMessage.includes('what are you')) {
        if (isClassroomPage) {
            return 'I\'m the **Rewind AI Assistant** for the Classroom page. I can help you with:\n\n**Real-Time Stock Analysis:** Analyze current stock prices and market trends from 2026\n\n**Investment Recommendations:** Help you decide which stocks to buy, sell, or short based on current market data\n\n**Company Information:** Explain what companies do, their recent news, and current performance\n\n**Price Predictions:** Provide short-term price direction predictions based on current momentum\n\n**Financial Education:** Explain financial concepts, market trends, and investment strategies\n\n**General Questions:** Answer questions about finance, investing, and the stock market\n\nWhat would you like to know?';
        } else {
            return 'I can help you with:\n\n**Stock Analysis:** Analyze stocks, provide recommendations, and explain market conditions\n\n**Investment Advice:** Help you decide which stocks to buy, sell, or short\n\n**Financial Education:** Explain financial concepts, market trends, and investment strategies\n\n**Historical Context:** Provide insights about the current historical period you\'re experiencing\n\n**General Questions:** Answer questions about finance, investing, and the stock market\n\nWhat would you like to know?';
        }
    }
    
    // Questions about the current period/scenario
    if (lowerMessage.includes('what period') || lowerMessage.includes('what scenario') || lowerMessage.includes('what historical') || lowerMessage.includes('what time period') || lowerMessage.includes('when is this')) {
        if (scenario) {
            const period = financialPeriods[gameState.currentPeriod];
            return `You're currently experiencing **${period ? period.name : 'a historical financial period'}**.\n\n**Date:** ${scenario.date}\n\n**Headline:** ${scenario.headline}\n\nThis is a simulation of historical market conditions. Use this experience to learn about how markets behaved during this period.`;
        }
        return 'You haven\'t selected a historical period yet. Please select a historical financial period from the Learn page to begin.';
    }
    
    // Questions about the market
    if (lowerMessage.includes('how is the market') || lowerMessage.includes('market condition') || lowerMessage.includes('market doing') || lowerMessage.includes('market trend')) {
        if (scenario && availableStocks.length > 0) {
            const avgChange = availableStocks.reduce((sum, s) => sum + (s.actualChange || 0), 0) / availableStocks.length;
            let marketSentiment = 'neutral';
            if (avgChange > 0.05) marketSentiment = 'bullish (rising)';
            else if (avgChange < -0.05) marketSentiment = 'bearish (falling)';
            
            return `Based on current market conditions:\n\n**Market Sentiment:** ${marketSentiment}\n\n**Current Headline:** ${scenario.headline}\n\n**Date:** ${scenario.date}\n\nThe market is showing ${marketSentiment} trends. Consider this when making investment decisions.`;
        }
        return 'Market conditions depend on many factors including economic indicators, company performance, and investor sentiment. In volatile markets, consider defensive strategies and diversification.';
    }
    
    // Questions about investing basics
    if (lowerMessage.includes('how to invest') || lowerMessage.includes('how do i invest') || lowerMessage.includes('investing basics') || lowerMessage.includes('beginner')) {
        return '**Investing Basics:**\n\n1. **Start with research:** Understand the companies and markets you\'re investing in\n\n2. **Diversify:** Don\'t put all your money in one stock or sector\n\n3. **Risk tolerance:** Only invest what you can afford to lose\n\n4. **Long-term thinking:** Markets fluctuate, but historically they trend upward over time\n\n5. **Learn continuously:** Study market trends, company fundamentals, and economic indicators\n\nWould you like specific advice about stocks in the current scenario?';
    }
    
    // Questions about diversification
    if (lowerMessage.includes('diversif') || lowerMessage.includes('portfolio')) {
        return '**Diversification** means spreading your investments across different stocks, sectors, or asset types to reduce risk. If one investment performs poorly, others may perform well, balancing your overall portfolio. A well-diversified portfolio typically includes stocks from different industries and market sectors.';
    }
    
    // Questions about what happened in history - only for Learn page
    if (lowerMessage.includes('what happened') || lowerMessage.includes('what was') || lowerMessage.includes('explain') || lowerMessage.includes('tell me about')) {
        // For Classroom page, redirect away from historical questions
        if (isClassroomPage && (lowerMessage.includes('what happened') || lowerMessage.includes('what was'))) {
            return 'You\'re on the **Classroom** page, which focuses on current market conditions in **2026**, not historical events. I can help you analyze current stocks, get investment recommendations, or learn about companies. What would you like to know about current market conditions?';
        }
        
        // For Learn page
        if (scenario && gameState.currentPeriod) {
            const period = financialPeriods[gameState.currentPeriod];
            if (period && period.summary) {
                return `**${period.name}:**\n\n${period.summary}\n\nThis historical period teaches us about market volatility, economic factors, and how investors reacted to major financial events.`;
            }
        }
        return 'I can explain historical financial events and their impact on markets. What specific period or event would you like to know about?';
    }
    
    // Questions about stock market basics
    if (lowerMessage.includes('what is a stock') || lowerMessage.includes('what are stocks') || lowerMessage.includes('stock market')) {
        return 'A **stock** represents ownership in a company. When you buy a stock, you own a small piece of that company. The **stock market** is where stocks are bought and sold. Stock prices change based on supply and demand, company performance, economic conditions, and investor sentiment.';
    }
    
    // Questions about buying vs selling
    if (lowerMessage.includes('difference between buy and sell') || lowerMessage.includes('buy vs sell')) {
        return '**Buying** means purchasing stocks with the expectation that their price will rise, allowing you to sell later at a profit. **Selling** means selling stocks you own, either to take profits or cut losses. You can also **short** stocks, which means betting that a stock\'s price will fall.';
    }
    
    // Questions about shorting
    if (lowerMessage.includes('what is short') || lowerMessage.includes('how does short') || lowerMessage.includes('explain short')) {
        return '**Shorting** (or short selling) is when you borrow a stock and sell it, hoping to buy it back later at a lower price. You profit if the stock price falls, but you lose money if it rises. Shorting is riskier than buying because losses can be unlimited if the stock price keeps rising.';
    }
    
    // Thank you responses
    if (lowerMessage.match(/^(thanks|thank you|thx|appreciate it|ty)\s*[!.]*$/i)) {
        return 'You\'re welcome! Feel free to ask me anything else about stocks, investing, or the current market conditions.';
    }
    
    // Goodbye responses
    if (lowerMessage.match(/^(bye|goodbye|see you|farewell|later)\s*[!.]*$/i)) {
        return 'Goodbye! Good luck with your investments. Remember to always do your own research and invest wisely.';
    }
    
    // Questions about best stock or recommendations
    if (lowerMessage.includes('best') || lowerMessage.includes('recommend') || lowerMessage.includes('which') || lowerMessage.includes('what should')) {
        // Skip this handler for "should i buy" - let it go to the more specific handler below
        // For Classroom page, handle recommendations differently
        if (isClassroomPage && currentSymbol) {
            // Try to get stock data
            let stockData = classroomStockData;
            if (!stockData && currentSymbol) {
                stockData = classroomState.stockPrices[currentSymbol] || 
                           (classroomState.currentStock && classroomState.currentStock.symbol === currentSymbol ? classroomState.currentStock.data : null);
            }
            
            if (stockData) {
                const stockName = getStockName(currentSymbol);
                const changePercent = stockData.changePercent || 0;
                
                if (changePercent > 0.5) {
                    return `I recommend **${stockName} (${currentSymbol})** based on current 2026 market data. The stock is showing positive momentum today. However, always consider your own research and risk tolerance before investing.`;
                } else if (changePercent < -0.5) {
                    return `I would be cautious about **${stockName} (${currentSymbol})** based on current 2026 market data. The stock is showing negative momentum today. Consider waiting for better entry conditions or looking at other opportunities.`;
                } else {
                    return `**${stockName} (${currentSymbol})** is showing neutral performance in 2026. Consider your investment goals and portfolio strategy. For more specific buy/sell recommendations, ask "should I buy [stock name]?"`;
                }
            }
        }
        
        if (availableStocks.length === 0) {
            if (isClassroomPage) {
                return 'I can help you with stock recommendations based on 2026 market data. Please click the lightbulb icon (💡) on a specific stock, or ask me about a particular stock by name or symbol.';
            }
            return 'I don\'t have information about available stocks in the current scenario. Please select a historical period first.';
        }
        
        // Analyze stocks based on hints and actual changes
        const stockAnalysis = availableStocks.map(stock => {
            const symbolMatch = stock.name.match(/\(([^)]+)\)/);
            const symbol = symbolMatch ? symbolMatch[1] : stock.name;
            const expectedChange = stock.actualChange || 0;
            const hint = stock.hint || '';
            
            // Determine recommendation strength
            let recommendation = 'neutral';
            let reasoning = hint;
            
            if (expectedChange > 0.1) {
                recommendation = 'strong buy';
                reasoning = `${hint} Historical data suggests this stock may perform well.`;
            } else if (expectedChange > 0) {
                recommendation = 'buy';
                reasoning = `${hint} This stock shows potential for growth.`;
            } else if (expectedChange < -0.15) {
                recommendation = 'avoid';
                reasoning = `${hint} This stock may face significant declines. Consider shorting instead.`;
            } else if (expectedChange < 0) {
                recommendation = 'caution';
                reasoning = `${hint} This stock may decline, but the risk is moderate.`;
            }
            
            return {
                name: stock.name,
                symbol: symbol,
                price: stock.price,
                recommendation: recommendation,
                reasoning: reasoning,
                expectedChange: expectedChange
            };
        });
        
        // Sort by recommendation strength
        const recommendationOrder = { 'strong buy': 4, 'buy': 3, 'neutral': 2, 'caution': 1, 'avoid': 0 };
        stockAnalysis.sort((a, b) => recommendationOrder[b.recommendation] - recommendationOrder[a.recommendation]);
        
        const bestStock = stockAnalysis[0];
        
        // Check if they want just the best or a comparison
        if (lowerMessage.includes('compare') || lowerMessage.includes('all') || lowerMessage.includes('options') || lowerMessage.includes('list')) {
            let response = `**Stock Recommendations:**\n\n`;
            stockAnalysis.forEach((stock, idx) => {
                response += `${idx + 1}. **${stock.name}** - ${stock.recommendation.toUpperCase()}\n`;
            });
            return response;
        }
        
        // Just give the best recommendation
        return `I recommend **${bestStock.name}** as the best choice. ${bestStock.reasoning}`;
    }
    
    // Questions about a specific stock - check if user is asking about any stock by name or symbol
    let askedStock = null;
    let askedSymbol = null;
    
    // Check if user mentioned a stock symbol or name
    if (availableStocks.length > 0) {
        for (const stock of availableStocks) {
            const symbolMatch = stock.name.match(/\(([^)]+)\)/);
            const symbol = symbolMatch ? symbolMatch[1] : '';
            const stockName = stock.name.split('(')[0].trim();
            
            // Check if message contains the symbol or stock name
            if (lowerMessage.includes(symbol.toLowerCase()) || 
                lowerMessage.includes(stockName.toLowerCase()) ||
                (currentChatbotContext.symbol && symbol.toLowerCase() === currentChatbotContext.symbol.toLowerCase())) {
                askedStock = stock;
                askedSymbol = symbol;
                break;
            }
        }
        
        // Also check common stock name mappings
        const stockKeywords = {
            'dow': 'DJIA', 'dow jones': 'DJIA', 'djia': 'DJIA',
            'ibm': 'IBM', 'international business machines': 'IBM',
            'ge': 'GE', 'general electric': 'GE',
            'apple': 'AAPL', 'aapl': 'AAPL',
            'microsoft': 'MSFT', 'msft': 'MSFT',
            'google': 'GOOGL', 'googl': 'GOOGL', 'alphabet': 'GOOGL',
            'amazon': 'AMZN', 'amzn': 'AMZN',
            'tesla': 'TSLA', 'tsla': 'TSLA',
            'meta': 'META', 'facebook': 'META',
            'nvidia': 'NVDA', 'nvda': 'NVDA',
            'netflix': 'NFLX', 'nflx': 'NFLX',
            'jpmorgan': 'JPM', 'jpm': 'JPM', 'jp morgan': 'JPM',
            'bank of america': 'BAC', 'bac': 'BAC',
            'exxon': 'XOM', 'xom': 'XOM', 'exxon mobil': 'XOM',
            'att': 'T', 'at&t': 'T', 't': 'T',
            'coca cola': 'KO', 'ko': 'KO', 'coke': 'KO',
            'walmart': 'WMT', 'wmt': 'WMT',
            'boeing': 'BA', 'ba': 'BA',
            'procter': 'PG', 'pg': 'PG', 'p&g': 'PG', 'procter and gamble': 'PG',
            'merck': 'MRK', 'mrk': 'MRK',
            'johnson': 'JNJ', 'jnj': 'JNJ', 'johnson & johnson': 'JNJ',
            'mcdonalds': 'MCD', 'mcd': 'MCD'
        };
        
        // Check if user asked about a stock by keyword
        for (const [keyword, mappedSymbol] of Object.entries(stockKeywords)) {
            if (lowerMessage.includes(keyword) && !askedStock) {
                // Try to find this stock in available stocks
                const foundStock = availableStocks.find(s => {
                    const symbolMatch = s.name.match(/\(([^)]+)\)/);
                    const symbol = symbolMatch ? symbolMatch[1] : '';
                    return symbol === mappedSymbol;
                });
                if (foundStock) {
                    askedStock = foundStock;
                    const symbolMatch = foundStock.name.match(/\(([^)]+)\)/);
                    askedSymbol = symbolMatch ? symbolMatch[1] : '';
                    break;
                }
            }
        }
    }
    
    // Questions about "this stock" or "it" when context is set
    if (!askedStock && currentChatbotContext.symbol) {
        const stock = availableStocks.find(s => {
            const symbolMatch = s.name.match(/\(([^)]+)\)/);
            const symbol = symbolMatch ? symbolMatch[1] : s.name;
            return symbol === currentChatbotContext.symbol;
        });
        if (stock && (lowerMessage.includes('this stock') || lowerMessage.includes('it') || lowerMessage.includes('the stock'))) {
            askedStock = stock;
            askedSymbol = currentChatbotContext.symbol;
        }
    }
    
    // For Classroom page, handle questions about current stock even if not in askedStock
    if (isClassroomPage && currentSymbol && !askedStock) {
        // Try to get stock name from getStockName function
        const stockName = getStockName(currentSymbol);
        const stockData = classroomStockData;
        
        if (stockData) {
            // Create a pseudo-stock object for Classroom page
            askedStock = {
                name: `${stockName} (${currentSymbol})`,
                price: stockData.price,
                actualChange: (stockData.changePercent || 0) / 100
            };
        }
    }
    
    // For Classroom page, also check if user asked about a stock by symbol/name even if not in context
    if (isClassroomPage && !askedStock) {
        // Check if message contains a stock symbol or name
        const upperMessage = userMessage.toUpperCase();
        const stockKeywords = {
            'APPLE': 'AAPL', 'MICROSOFT': 'MSFT', 'GOOGLE': 'GOOGL', 'ALPHABET': 'GOOGL',
            'AMAZON': 'AMZN', 'TESLA': 'TSLA', 'META': 'META', 'FACEBOOK': 'META',
            'NVIDIA': 'NVDA', 'NETFLX': 'NFLX', 'AMD': 'AMD', 'INTEL': 'INTC',
            'SALESFORCE': 'CRM', 'PAYPAL': 'PYPL', 'UBER': 'UBER', 'LYFT': 'LYFT',
            'SPOTIFY': 'SPOT', 'JPMORGAN': 'JPM', 'JP MORGAN': 'JPM', 'BANK OF AMERICA': 'BAC',
            'EXXON': 'XOM', 'EXXON MOBIL': 'XOM', 'AT&T': 'T', 'ATT': 'T',
            'COCA COLA': 'KO', 'COKE': 'KO', 'WALMART': 'WMT', 'BOEING': 'BA',
            'PROCTER': 'PG', 'P&G': 'PG', 'PROCTER AND GAMBLE': 'PG',
            'MERCK': 'MRK', 'JOHNSON': 'JNJ', 'JOHNSON & JOHNSON': 'JNJ',
            'VISA': 'V', 'MASTERCARD': 'MA', 'DISNEY': 'DIS', 'ADOBE': 'ADBE',
            'IBM': 'IBM', 'GE': 'GE', 'GENERAL ELECTRIC': 'GE',
            'COMCAST': 'CMCSA', 'PEPSICO': 'PEP', 'PEPSI': 'PEP', 'COSTCO': 'COST',
            'ABBVIE': 'ABBV', 'BROADCOM': 'AVGO', 'CISCO': 'CSCO', 'CISCO SYSTEMS': 'CSCO',
            'NIKE': 'NKE', 'THERMO FISHER': 'TMO', 'ACCENTURE': 'ACN',
            'QUALCOMM': 'QCOM', 'DANAHER': 'DHR', 'VERIZON': 'VZ',
            'LINDE': 'LIN', 'NEXT ERA': 'NEE', 'NEXT ERA ENERGY': 'NEE',
            'BRISTOL MYERS': 'BMY', 'BRISTOL-MYERS': 'BMY', 'BRISTOL MYERS SQUIBB': 'BMY',
            'HONEYWELL': 'HON'
        };
        
        for (const [keyword, mappedSymbol] of Object.entries(stockKeywords)) {
            if (upperMessage.includes(keyword) || upperMessage.includes(mappedSymbol)) {
                const stockName = getStockName(mappedSymbol);
                let stockData = classroomState.stockPrices[mappedSymbol];
                
                // If not in stockPrices, try to get it
                if (!stockData && classroomState.simulatedPrices[mappedSymbol]) {
                    stockData = getSimulatedPriceData(mappedSymbol);
                }
                
                // If we have stock name or data, create askedStock
                if (stockData || stockName !== mappedSymbol) {
                    askedStock = {
                        name: `${stockName} (${mappedSymbol})`,
                        price: stockData ? stockData.price : 0,
                        actualChange: stockData ? (stockData.changePercent || 0) / 100 : 0
                    };
                    break;
                }
            }
        }
    }
    
    // Handle recent company news/activity questions for Classroom page even if askedStock not identified yet
    if (isClassroomPage && !askedStock && (lowerMessage.includes('recent') || lowerMessage.includes('news') || lowerMessage.includes('what has') || lowerMessage.includes('what did') || lowerMessage.includes('latest') || lowerMessage.includes('recently') || lowerMessage.includes('what has been') || lowerMessage.includes('what have they been') || lowerMessage.includes('company been doing') || lowerMessage.includes('been up to') || lowerMessage.includes('what has the company'))) {
        // Recent company news/events knowledge base
        const recentCompanyNews = {
            'AAPL': 'Apple recently announced new iPhone models with enhanced AI capabilities and improved camera systems. The company continues to expand its services revenue through the App Store and subscription services.',
            'MSFT': 'Microsoft recently launched new AI-powered features in its Office suite and Azure cloud platform. The company is investing heavily in artificial intelligence and cloud infrastructure.',
            'GOOGL': 'Google (Alphabet) recently unveiled new AI search capabilities and expanded its cloud computing services. The company continues to innovate in artificial intelligence and autonomous vehicles.',
            'AMZN': 'Amazon recently expanded its same-day delivery services and launched new AI features for its cloud platform AWS. The company continues to grow its e-commerce and cloud computing businesses.',
            'TSLA': 'Tesla recently announced new electric vehicle models and expanded its Supercharger network. The company continues to innovate in battery technology and autonomous driving.',
            'META': 'Meta recently launched new virtual reality headsets and AI-powered features for its social media platforms. The company is investing heavily in the metaverse and AI technologies.',
            'NVDA': 'NVIDIA recently announced new AI chips and graphics processors for data centers and gaming. The company is a leader in AI computing and continues to see strong demand for its products.',
            'NFLX': 'Netflix recently added new original content and expanded its international presence. The company continues to invest in content creation and streaming technology.',
            'JPM': 'JPMorgan Chase recently reported strong quarterly earnings and expanded its digital banking services. The company continues to invest in technology and financial services innovation.',
            'BAC': 'Bank of America recently launched new mobile banking features and expanded its wealth management services. The company continues to focus on digital transformation.',
            'XOM': 'Exxon Mobil recently announced new energy projects and investments in renewable energy. The company is adapting to changing energy markets and sustainability goals.',
            'T': 'AT&T recently expanded its 5G network coverage and launched new wireless services. The company continues to invest in telecommunications infrastructure.',
            'KO': 'Coca-Cola recently launched new beverage products and expanded its sustainability initiatives. The company continues to innovate in the beverage industry.',
            'WMT': 'Walmart recently expanded its e-commerce capabilities and launched new grocery delivery services. The company continues to invest in technology and supply chain efficiency.',
            'BA': 'Boeing recently delivered new aircraft and secured major airline contracts. The company continues to focus on safety and innovation in aerospace.',
            'PG': 'Procter & Gamble recently launched new consumer products and expanded its sustainability initiatives. The company continues to innovate in consumer goods.',
            'MRK': 'Merck recently received FDA approval for new pharmaceutical products and expanded its research pipeline. The company continues to invest in drug development.',
            'JNJ': 'Johnson & Johnson recently launched new medical devices and received approval for new pharmaceutical products. The company continues to innovate in healthcare.',
            'IBM': 'IBM recently announced new AI and cloud computing services. The company continues to focus on enterprise solutions and hybrid cloud technologies.',
            'GE': 'General Electric recently restructured its business units and focused on aviation, power, and renewable energy. The company continues to adapt to changing industrial markets.',
            'AMD': 'AMD recently announced new processors and graphics cards with improved performance and energy efficiency. The company continues to compete strongly in the semiconductor market.',
            'INTC': 'Intel recently launched new processor architectures and expanded its foundry services. The company continues to invest in advanced chip manufacturing technologies.',
            'CRM': 'Salesforce recently launched new AI-powered features for its CRM platform and expanded its cloud services. The company continues to lead in enterprise software solutions.',
            'PYPL': 'PayPal recently expanded its digital payment services and launched new features for merchants and consumers. The company continues to innovate in financial technology.',
            'UBER': 'Uber recently expanded its ride-sharing services and launched new delivery options. The company continues to invest in autonomous vehicle technology.',
            'LYFT': 'Lyft recently expanded its ride-sharing network and launched new safety features for drivers and passengers. The company continues to compete in the transportation market.',
            'SPOT': 'Spotify recently added new podcast features and expanded its music library. The company continues to invest in content creation and audio streaming technology.',
            'V': 'Visa recently expanded its digital payment network and launched new security features. The company continues to lead in payment processing technology.',
            'MA': 'Mastercard recently expanded its payment services and launched new financial inclusion initiatives. The company continues to innovate in digital payments.',
            'DIS': 'Disney recently expanded its streaming services and launched new original content. The company continues to invest in entertainment and theme park experiences.',
            'ADBE': 'Adobe recently launched new creative software features and expanded its cloud services. The company continues to lead in digital media and marketing solutions.',
            'CMCSA': 'Comcast recently expanded its broadband and streaming services and launched new entertainment content. The company continues to invest in telecommunications and media infrastructure.',
            'PEP': 'PepsiCo recently launched new beverage and snack products and expanded its sustainability initiatives. The company continues to innovate in the food and beverage industry.',
            'COST': 'Costco recently expanded its warehouse locations and launched new digital shopping features. The company continues to grow its membership base and retail operations.',
            'ABBV': 'AbbVie recently received FDA approval for new pharmaceutical products and expanded its research pipeline. The company continues to invest in drug development and medical research.',
            'AVGO': 'Broadcom recently announced new semiconductor and software solutions for enterprise and data center markets. The company continues to lead in infrastructure technology.',
            'CSCO': 'Cisco recently launched new networking hardware and software solutions for enterprise customers. The company continues to invest in cybersecurity and cloud infrastructure.',
            'NKE': 'Nike recently launched new athletic footwear and apparel lines and expanded its digital commerce platform. The company continues to innovate in sports and fitness technology.',
            'TMO': 'Thermo Fisher Scientific recently expanded its laboratory equipment and scientific services offerings. The company continues to invest in life sciences and biotechnology.',
            'ACN': 'Accenture recently expanded its consulting and technology services and launched new AI and cloud solutions. The company continues to grow its global professional services business.',
            'QCOM': 'QUALCOMM recently launched new wireless chipsets and 5G technology solutions. The company continues to lead in mobile and telecommunications semiconductor technology.',
            'DHR': 'Danaher recently expanded its life sciences and diagnostics equipment offerings. The company continues to invest in biotechnology and medical research solutions.',
            'VZ': 'Verizon recently expanded its 5G network coverage and launched new wireless services. The company continues to invest in telecommunications infrastructure and innovation.',
            'LIN': 'Linde recently expanded its industrial gas production and distribution networks. The company continues to invest in clean energy and industrial gas solutions.',
            'NEE': 'NextEra Energy recently expanded its renewable energy projects and launched new clean energy initiatives. The company continues to lead in sustainable energy solutions.',
            'BMY': 'Bristol-Myers Squibb recently received FDA approval for new pharmaceutical products and expanded its oncology research pipeline. The company continues to invest in drug development.',
            'HON': 'Honeywell recently launched new aerospace and building technology solutions. The company continues to invest in automation, safety, and industrial technology.'
        };
        
        // Try to identify stock from message or current context
        let stockSymbol = currentSymbol;
        if (!stockSymbol) {
            // Try to extract from message
            const upperMessage = userMessage.toUpperCase();
            const stockKeywords = {
                'APPLE': 'AAPL', 'MICROSOFT': 'MSFT', 'GOOGLE': 'GOOGL', 'ALPHABET': 'GOOGL',
                'AMAZON': 'AMZN', 'TESLA': 'TSLA', 'META': 'META', 'FACEBOOK': 'META',
                'NVIDIA': 'NVDA', 'NETFLX': 'NFLX', 'AMD': 'AMD', 'INTEL': 'INTC',
                'SALESFORCE': 'CRM', 'PAYPAL': 'PYPL', 'UBER': 'UBER', 'LYFT': 'LYFT',
                'SPOTIFY': 'SPOT', 'JPMORGAN': 'JPM', 'JP MORGAN': 'JPM', 'BANK OF AMERICA': 'BAC',
                'EXXON': 'XOM', 'EXXON MOBIL': 'XOM', 'AT&T': 'T', 'ATT': 'T',
                'COCA COLA': 'KO', 'COKE': 'KO', 'WALMART': 'WMT', 'BOEING': 'BA',
                'PROCTER': 'PG', 'P&G': 'PG', 'PROCTER AND GAMBLE': 'PG',
                'MERCK': 'MRK', 'JOHNSON': 'JNJ', 'JOHNSON & JOHNSON': 'JNJ',
                'VISA': 'V', 'MASTERCARD': 'MA', 'DISNEY': 'DIS', 'ADOBE': 'ADBE',
                'IBM': 'IBM', 'GE': 'GE', 'GENERAL ELECTRIC': 'GE',
                'COMCAST': 'CMCSA', 'PEPSICO': 'PEP', 'PEPSI': 'PEP', 'COSTCO': 'COST',
                'ABBVIE': 'ABBV', 'BROADCOM': 'AVGO', 'CISCO': 'CSCO', 'CISCO SYSTEMS': 'CSCO',
                'NIKE': 'NKE', 'THERMO FISHER': 'TMO', 'ACCENTURE': 'ACN',
                'QUALCOMM': 'QCOM', 'DANAHER': 'DHR', 'VERIZON': 'VZ',
                'LINDE': 'LIN', 'NEXT ERA': 'NEE', 'NEXT ERA ENERGY': 'NEE',
                'BRISTOL MYERS': 'BMY', 'BRISTOL-MYERS': 'BMY', 'BRISTOL MYERS SQUIBB': 'BMY',
                'HONEYWELL': 'HON'
            };
            
            for (const [keyword, mappedSymbol] of Object.entries(stockKeywords)) {
                if (upperMessage.includes(keyword) || upperMessage.includes(mappedSymbol)) {
                    stockSymbol = mappedSymbol;
                    break;
                }
            }
        }
        
        if (stockSymbol && recentCompanyNews[stockSymbol]) {
            const companyName = getStockName(stockSymbol);
            return `**Recent Company News for ${companyName} (${stockSymbol}):**\n\n${recentCompanyNews[stockSymbol]}\n\nThis information reflects recent company developments and market activities in 2026.`;
        } else if (stockSymbol) {
            const companyName = getStockName(stockSymbol);
            return `I don't have specific recent news about ${companyName} (${stockSymbol}) at the moment. However, you can check the company's current performance and stock price trends for insights into how the company is doing in 2026.`;
        }
    }
    
    // If a specific stock was identified, provide detailed information
    if (askedStock) {
        const expectedChange = askedStock.actualChange || 0;
        const symbolMatch = askedStock.name.match(/\(([^)]+)\)/);
        const symbol = symbolMatch ? symbolMatch[1] : askedStock.name;
        const stockName = askedStock.name.split('(')[0].trim();
        
        // Stock knowledge base - what each stock/index represents
        const stockDescriptions = {
            'DJIA': 'The Dow Jones Industrial Average (DJIA) is a stock market index that tracks 30 large, publicly-owned companies trading on the New York Stock Exchange and NASDAQ. It\'s one of the oldest and most widely followed stock market indices, often used as a barometer of the overall U.S. stock market.',
            'DOW': 'The Dow Jones Industrial Average (DJIA) is a stock market index that tracks 30 large, publicly-owned companies trading on the New York Stock Exchange and NASDAQ. It\'s one of the oldest and most widely followed stock market indices, often used as a barometer of the overall U.S. stock market.',
            'DOW JONES': 'The Dow Jones Industrial Average (DJIA) is a stock market index that tracks 30 large, publicly-owned companies trading on the New York Stock Exchange and NASDAQ. It\'s one of the oldest and most widely followed stock market indices, often used as a barometer of the overall U.S. stock market.',
            'IBM': 'IBM (International Business Machines) is a multinational technology corporation that manufactures and markets computer hardware, middleware, and software. Founded in 1911, IBM is known for its enterprise solutions, cloud computing services, and artificial intelligence technologies.',
            'GE': 'General Electric (GE) is a multinational conglomerate that operates in various industries including aviation, power, renewable energy, healthcare, and finance. Founded in 1892, GE is one of the largest and most diversified industrial companies in the world.',
            'AAPL': 'Apple Inc. is a multinational technology company that designs, develops, and sells consumer electronics, computer software, and online services. Known for products like the iPhone, iPad, Mac computers, and services like the App Store and iCloud.',
            'MSFT': 'Microsoft Corporation is a multinational technology company that develops, manufactures, licenses, and supports software, services, devices, and solutions. Known for Windows, Office, Azure cloud services, and Xbox gaming.',
            'GOOGL': 'Alphabet Inc. (Google) is a multinational technology conglomerate that specializes in Internet-related services and products. Known for Google Search, YouTube, Android, Google Cloud, and various other technology services.',
            'AMZN': 'Amazon.com Inc. is a multinational technology company focusing on e-commerce, cloud computing, digital streaming, and artificial intelligence. It\'s one of the world\'s largest online retailers and cloud service providers.',
            'TSLA': 'Tesla Inc. is an electric vehicle and clean energy company that designs, manufactures, and sells electric vehicles, battery energy storage systems, and solar panels. Founded by Elon Musk, Tesla is a leader in the electric vehicle market.',
            'META': 'Meta Platforms Inc. (formerly Facebook) is a technology company that operates social networking platforms including Facebook, Instagram, WhatsApp, and develops virtual and augmented reality technologies.',
            'NVDA': 'NVIDIA Corporation is a technology company that designs graphics processing units (GPUs) for gaming, professional visualization, data centers, and artificial intelligence applications.',
            'NFLX': 'Netflix Inc. is a streaming entertainment service that provides a wide variety of TV shows, movies, documentaries, and original content to subscribers worldwide.',
            'AMD': 'Advanced Micro Devices (AMD) is a semiconductor company that designs and manufactures computer processors, graphics cards, and other computer components. AMD is a major competitor to Intel in the CPU market and NVIDIA in the GPU market.',
            'INTC': 'Intel Corporation is a multinational technology company that designs and manufactures semiconductor chips, processors, and other computer hardware. Intel is one of the world\'s largest semiconductor chip manufacturers.',
            'CRM': 'Salesforce Inc. is a cloud-based software company that provides customer relationship management (CRM) services and enterprise cloud computing solutions. It\'s the leading provider of CRM software and cloud-based business applications.',
            'PYPL': 'PayPal Holdings Inc. is a financial technology company that operates an online payment system. PayPal allows users to make payments and transfer money online, and it\'s one of the largest digital payment platforms in the world.',
            'UBER': 'Uber Technologies Inc. is a transportation technology company that operates a ride-hailing platform connecting passengers with drivers. Uber also provides food delivery services through Uber Eats and freight transportation services.',
            'LYFT': 'Lyft Inc. is a transportation network company that operates a ride-hailing platform similar to Uber. Lyft provides on-demand transportation services connecting passengers with drivers through a mobile app.',
            'SPOT': 'Spotify Technology S.A. is a digital music streaming service that provides access to millions of songs, podcasts, and other audio content. Spotify is one of the world\'s largest music streaming platforms.',
            'JPM': 'JPMorgan Chase & Co. is one of the largest banking and financial services companies in the United States, providing investment banking, asset management, treasury services, and commercial banking.',
            'BAC': 'Bank of America Corporation is one of the largest financial institutions in the United States, providing banking, investment, and financial services to individuals, businesses, and institutions.',
            'XOM': 'Exxon Mobil Corporation is one of the world\'s largest publicly traded oil and gas companies, involved in exploration, production, transportation, and sale of crude oil, natural gas, and petroleum products.',
            'T': 'AT&T Inc. is a multinational telecommunications company that provides wireless communications, internet, and entertainment services to consumers and businesses.',
            'KO': 'The Coca-Cola Company is a multinational beverage corporation that manufactures, markets, and sells non-alcoholic beverages, syrups, and concentrates worldwide.',
            'WMT': 'Walmart Inc. is a multinational retail corporation that operates a chain of hypermarkets, discount department stores, and grocery stores. It\'s one of the world\'s largest retailers.',
            'BA': 'The Boeing Company is a major aerospace and defense corporation that designs, manufactures, and sells airplanes, rotorcraft, rockets, satellites, and missiles worldwide.',
            'PG': 'Procter & Gamble Company is a multinational consumer goods corporation that manufactures and sells a wide range of products including personal care, household cleaning, and health care items.',
            'MRK': 'Merck & Co. Inc. is a global pharmaceutical company that discovers, develops, manufactures, and markets prescription medicines, vaccines, and animal health products.',
            'JNJ': 'Johnson & Johnson is a multinational corporation that develops medical devices, pharmaceuticals, and consumer packaged goods. It\'s one of the world\'s largest healthcare companies.',
            'V': 'Visa Inc. is a global payments technology company that facilitates electronic funds transfers throughout the world. Visa operates one of the world\'s largest payment networks.',
            'MA': 'Mastercard Incorporated is a global payments technology company that connects consumers, financial institutions, merchants, and governments worldwide through its payment network.',
            'DIS': 'The Walt Disney Company is a multinational mass media and entertainment conglomerate that operates theme parks, produces movies and television shows, and owns various media networks and streaming services.',
            'ADBE': 'Adobe Inc. is a software company that develops and sells creative, marketing, and document management software. Known for products like Photoshop, Illustrator, Acrobat, and Creative Cloud.',
            'CMCSA': 'Comcast Corporation is a telecommunications and media conglomerate that provides cable television, internet, telephone, and wireless services. It also owns NBCUniversal, a major media and entertainment company.',
            'PEP': 'PepsiCo Inc. is a multinational food, snack, and beverage corporation that manufactures and markets a wide variety of products including soft drinks, snacks, and food items.',
            'COST': 'Costco Wholesale Corporation is a membership-only warehouse club that provides a wide range of products at discounted prices to its members. It\'s one of the largest retailers in the world.',
            'ABBV': 'AbbVie Inc. is a pharmaceutical company that discovers, develops, manufactures, and markets pharmaceutical products. It focuses on immunology, oncology, neuroscience, and other therapeutic areas.',
            'AVGO': 'Broadcom Inc. is a semiconductor and infrastructure software company that designs, develops, and supplies semiconductor and infrastructure software solutions for various markets.',
            'CSCO': 'Cisco Systems Inc. is a technology company that designs, manufactures, and sells networking hardware, software, and telecommunications equipment. Cisco is a leader in networking technology.',
            'NKE': 'Nike Inc. is a multinational corporation that designs, develops, manufactures, and markets athletic footwear, apparel, equipment, and accessories worldwide.',
            'TMO': 'Thermo Fisher Scientific Inc. is a biotechnology company that provides scientific instruments, reagents, consumables, software, and services for research, analysis, and manufacturing.',
            'ACN': 'Accenture plc is a global professional services company that provides consulting, technology, and outsourcing services to clients in various industries.',
            'QCOM': 'QUALCOMM Incorporated is a semiconductor and telecommunications equipment company that designs and markets wireless telecommunications products and services.',
            'DHR': 'Danaher Corporation is a global science and technology company that designs, manufactures, and markets professional, medical, industrial, and commercial products and services.',
            'VZ': 'Verizon Communications Inc. is a telecommunications company that provides wireless communications, internet, and television services to consumers and businesses.',
            'LIN': 'Linde plc is an industrial gas company that produces and distributes atmospheric, process, and specialty gases for various industries including healthcare, manufacturing, and energy.',
            'NEE': 'NextEra Energy Inc. is an energy company that generates, transmits, and distributes electricity. It\'s one of the largest renewable energy companies in the United States.',
            'BMY': 'Bristol-Myers Squibb Company is a pharmaceutical company that discovers, develops, manufactures, and markets pharmaceutical products for various therapeutic areas including oncology, cardiovascular, and immunology.',
            'HON': 'Honeywell International Inc. is a multinational conglomerate that operates in various industries including aerospace, building technologies, performance materials, and safety and productivity solutions.'
        };
        
        // Recent company news/events knowledge base
        const recentCompanyNews = {
            'AAPL': 'Apple recently announced new iPhone models with enhanced AI capabilities and improved camera systems. The company continues to expand its services revenue through the App Store and subscription services.',
            'MSFT': 'Microsoft recently launched new AI-powered features in its Office suite and Azure cloud platform. The company is investing heavily in artificial intelligence and cloud infrastructure.',
            'GOOGL': 'Google (Alphabet) recently unveiled new AI search capabilities and expanded its cloud computing services. The company continues to innovate in artificial intelligence and autonomous vehicles.',
            'AMZN': 'Amazon recently expanded its same-day delivery services and launched new AI features for its cloud platform AWS. The company continues to grow its e-commerce and cloud computing businesses.',
            'TSLA': 'Tesla recently announced new electric vehicle models and expanded its Supercharger network. The company continues to innovate in battery technology and autonomous driving.',
            'META': 'Meta recently launched new virtual reality headsets and AI-powered features for its social media platforms. The company is investing heavily in the metaverse and AI technologies.',
            'NVDA': 'NVIDIA recently announced new AI chips and graphics processors for data centers and gaming. The company is a leader in AI computing and continues to see strong demand for its products.',
            'NFLX': 'Netflix recently added new original content and expanded its international presence. The company continues to invest in content creation and streaming technology.',
            'JPM': 'JPMorgan Chase recently reported strong quarterly earnings and expanded its digital banking services. The company continues to invest in technology and financial services innovation.',
            'BAC': 'Bank of America recently launched new mobile banking features and expanded its wealth management services. The company continues to focus on digital transformation.',
            'XOM': 'Exxon Mobil recently announced new energy projects and investments in renewable energy. The company is adapting to changing energy markets and sustainability goals.',
            'T': 'AT&T recently expanded its 5G network coverage and launched new wireless services. The company continues to invest in telecommunications infrastructure.',
            'KO': 'Coca-Cola recently launched new beverage products and expanded its sustainability initiatives. The company continues to innovate in the beverage industry.',
            'WMT': 'Walmart recently expanded its e-commerce capabilities and launched new grocery delivery services. The company continues to invest in technology and supply chain efficiency.',
            'BA': 'Boeing recently delivered new aircraft and secured major airline contracts. The company continues to focus on safety and innovation in aerospace.',
            'PG': 'Procter & Gamble recently launched new consumer products and expanded its sustainability initiatives. The company continues to innovate in consumer goods.',
            'MRK': 'Merck recently received FDA approval for new pharmaceutical products and expanded its research pipeline. The company continues to invest in drug development.',
            'JNJ': 'Johnson & Johnson recently launched new medical devices and received approval for new pharmaceutical products. The company continues to innovate in healthcare.',
            'IBM': 'IBM recently announced new AI and cloud computing services. The company continues to focus on enterprise solutions and hybrid cloud technologies.',
            'GE': 'General Electric recently restructured its business units and focused on aviation, power, and renewable energy. The company continues to adapt to changing industrial markets.',
            'AMD': 'AMD recently announced new processors and graphics cards with improved performance and energy efficiency. The company continues to compete strongly in the semiconductor market.',
            'INTC': 'Intel recently launched new processor architectures and expanded its foundry services. The company continues to invest in advanced chip manufacturing technologies.',
            'CRM': 'Salesforce recently launched new AI-powered features for its CRM platform and expanded its cloud services. The company continues to lead in enterprise software solutions.',
            'PYPL': 'PayPal recently expanded its digital payment services and launched new features for merchants and consumers. The company continues to innovate in financial technology.',
            'UBER': 'Uber recently expanded its ride-sharing services and launched new delivery options. The company continues to invest in autonomous vehicle technology.',
            'LYFT': 'Lyft recently expanded its ride-sharing network and launched new safety features for drivers and passengers. The company continues to compete in the transportation market.',
            'SPOT': 'Spotify recently added new podcast features and expanded its music library. The company continues to invest in content creation and audio streaming technology.',
            'V': 'Visa recently expanded its digital payment network and launched new security features. The company continues to lead in payment processing technology.',
            'MA': 'Mastercard recently expanded its payment services and launched new financial inclusion initiatives. The company continues to innovate in digital payments.',
            'DIS': 'Disney recently expanded its streaming services and launched new original content. The company continues to invest in entertainment and theme park experiences.',
            'ADBE': 'Adobe recently launched new creative software features and expanded its cloud services. The company continues to lead in digital media and marketing solutions.',
            'CMCSA': 'Comcast recently expanded its broadband and streaming services and launched new entertainment content. The company continues to invest in telecommunications and media infrastructure.',
            'PEP': 'PepsiCo recently launched new beverage and snack products and expanded its sustainability initiatives. The company continues to innovate in the food and beverage industry.',
            'COST': 'Costco recently expanded its warehouse locations and launched new digital shopping features. The company continues to grow its membership base and retail operations.',
            'ABBV': 'AbbVie recently received FDA approval for new pharmaceutical products and expanded its research pipeline. The company continues to invest in drug development and medical research.',
            'AVGO': 'Broadcom recently announced new semiconductor and software solutions for enterprise and data center markets. The company continues to lead in infrastructure technology.',
            'CSCO': 'Cisco recently launched new networking hardware and software solutions for enterprise customers. The company continues to invest in cybersecurity and cloud infrastructure.',
            'NKE': 'Nike recently launched new athletic footwear and apparel lines and expanded its digital commerce platform. The company continues to innovate in sports and fitness technology.',
            'TMO': 'Thermo Fisher Scientific recently expanded its laboratory equipment and scientific services offerings. The company continues to invest in life sciences and biotechnology.',
            'ACN': 'Accenture recently expanded its consulting and technology services and launched new AI and cloud solutions. The company continues to grow its global professional services business.',
            'QCOM': 'QUALCOMM recently launched new wireless chipsets and 5G technology solutions. The company continues to lead in mobile and telecommunications semiconductor technology.',
            'DHR': 'Danaher recently expanded its life sciences and diagnostics equipment offerings. The company continues to invest in biotechnology and medical research solutions.',
            'VZ': 'Verizon recently expanded its 5G network coverage and launched new wireless services. The company continues to invest in telecommunications infrastructure and innovation.',
            'LIN': 'Linde recently expanded its industrial gas production and distribution networks. The company continues to invest in clean energy and industrial gas solutions.',
            'NEE': 'NextEra Energy recently expanded its renewable energy projects and launched new clean energy initiatives. The company continues to lead in sustainable energy solutions.',
            'BMY': 'Bristol-Myers Squibb recently received FDA approval for new pharmaceutical products and expanded its oncology research pipeline. The company continues to invest in drug development.',
            'HON': 'Honeywell recently launched new aerospace and building technology solutions. The company continues to invest in automation, safety, and industrial technology.'
        };
        
        // Helper function to get stock description
        const getStockDescription = () => {
            const descriptionKey = symbol.toUpperCase();
            const nameKey = stockName.toUpperCase();
            
            if (stockDescriptions[descriptionKey]) {
                return stockDescriptions[descriptionKey];
            } else if (stockDescriptions[nameKey]) {
                return stockDescriptions[nameKey];
            } else {
                // Fallback: use getStockName to provide at least the company name
                const fullName = getStockName(symbol);
                if (fullName && fullName !== symbol) {
                    return `a publicly traded company (${fullName}). It's one of the stocks available in the current scenario.`;
                }
                return null;
            }
        };
        
        const stockDescription = getStockDescription();
        
        // Check what type of question about the stock - be specific
        if (lowerMessage.includes('what is') || lowerMessage.includes('what\'s') || lowerMessage.includes('describe') || lowerMessage.includes('tell me about')) {
            if (stockDescription) {
                return `**${askedStock.name}** (${symbol}) is ${stockDescription}`;
            } else {
                // Final fallback: use company name if available
                const fullName = getStockName(symbol);
                if (fullName && fullName !== symbol) {
                    return `**${askedStock.name}** (${symbol}) is ${fullName}, a publicly traded company. What would you like to know about it?`;
                }
                return `**${askedStock.name}** (${symbol}) is a publicly traded stock available in the current scenario. What would you like to know about it?`;
            }
        }
        
        if (lowerMessage.includes('tell me about') || lowerMessage.includes('explain')) {
            // Only include description if asking to explain what it is
            if (stockDescription) {
                return `**${askedStock.name}** (${symbol}) is ${stockDescription}`;
            } else {
                return `${askedStock.name} (${symbol}) is currently trading at $${askedStock.price.toFixed(2)}. ${askedStock.hint || 'It\'s available for investment in the current scenario.'}`;
            }
        }
        
        // Price-specific questions - only price
        if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('value') || lowerMessage.includes('worth') || lowerMessage.includes('how much')) {
            // For Classroom page, use real-time data
            if (isClassroomPage && classroomStockData && askedSymbol && currentSymbol && askedSymbol.toUpperCase() === currentSymbol.toUpperCase()) {
                const price = classroomStockData.price;
                const change = classroomStockData.change || 0;
                const changePercent = classroomStockData.changePercent || 0;
                const changeSign = change >= 0 ? '+' : '';
                return `${askedStock.name} is currently priced at **$${price.toFixed(2)}** in 2026.\n\n**Today's Change:** ${changeSign}$${Math.abs(change).toFixed(2)} (${changeSign}${Math.abs(changePercent).toFixed(2)}%)`;
            }
            return `${askedStock.name} is currently priced at **$${askedStock.price.toFixed(2)}**.`;
        }
        
        // Symbol questions - only symbol
        if (lowerMessage.includes('symbol') || lowerMessage.includes('ticker')) {
            return `The symbol for ${askedStock.name} is **${symbol}**.`;
        }
        
        // Should I buy/sell questions - only recommendation
        if (lowerMessage.includes('should i buy') || lowerMessage.includes('buy this') || lowerMessage.includes('invest in') || lowerMessage.includes('should i invest')) {
            // For Classroom page, use real-time data - works even without askedStock or historical period
            if (isClassroomPage) {
                // If we have a currentSymbol, use it; otherwise try to find stock from message
                let symbolToUse = currentSymbol;
                
                // If no currentSymbol, try to extract from message or use any available stock
                if (!symbolToUse) {
                    // Try to find stock symbol in the message
                    const symbolMatch = lowerMessage.match(/\b([A-Z]{1,5})\b/);
                    if (symbolMatch) {
                        symbolToUse = symbolMatch[1].toUpperCase();
                    } else {
                        // Use first available stock from trending stocks or holdings
                        const trendingSymbols = classroomState.trendingStocks || [];
                        if (trendingSymbols.length > 0) {
                            symbolToUse = trendingSymbols[0].symbol;
                        } else {
                            const holdingsSymbols = Object.keys(classroomState.holdings || {});
                            if (holdingsSymbols.length > 0) {
                                symbolToUse = holdingsSymbols[0];
                            }
                        }
                    }
                }
                
                if (symbolToUse) {
                    // Try to get stock data from multiple sources
                    let stockData = classroomStockData;
                    if (!stockData && symbolToUse) {
                        stockData = classroomState.stockPrices[symbolToUse] || 
                                   (classroomState.currentStock && classroomState.currentStock.symbol === symbolToUse ? classroomState.currentStock.data : null);
                    }
                    
                    if (stockData) {
                        const price = stockData.price;
                        const change = stockData.change || 0;
                        const changePercent = stockData.changePercent || 0;
                        const changeSign = change >= 0 ? '+' : '';
                        const stockName = askedStock ? askedStock.name : getStockName(symbolToUse);
                        
                        let recommendation = '';
                        let reasoning = '';
                        let additionalFactors = '';
                        
                        if (changePercent > 2) {
                            recommendation = '**STRONG BUY**';
                            reasoning = `**${stockName}** is up ${changePercent.toFixed(2)}% today in 2026, showing strong positive momentum. This indicates strong investor confidence and buying pressure in the current market.`;
                            additionalFactors = 'However, stocks that have already risen significantly may be due for a pullback. Consider buying on any dips rather than chasing the price higher.';
                        } else if (changePercent > 0.5) {
                            recommendation = '**BUY**';
                            reasoning = `**${stockName}** is up ${changePercent.toFixed(2)}% today in 2026, showing positive momentum. This suggests the stock is in an uptrend and investor sentiment is favorable in the current market environment.`;
                            additionalFactors = 'This could indicate continued strength, but always consider the broader market context and company fundamentals.';
                        } else if (changePercent < -2) {
                            recommendation = '**AVOID or CONSIDER SHORTING**';
                            reasoning = `**${stockName}** is down ${Math.abs(changePercent).toFixed(2)}% today in 2026, showing significant negative momentum. This suggests selling pressure and potential concerns about the company in the current market.`;
                            additionalFactors = 'This could indicate further weakness, but be cautious as stocks can recover quickly, especially if the decline is due to temporary factors. Consider waiting for stabilization before buying.';
                        } else if (changePercent < -0.5) {
                            recommendation = '**CAUTION - WAIT**';
                            reasoning = `**${stockName}** is down ${Math.abs(changePercent).toFixed(2)}% today in 2026, showing some negative momentum.`;
                            additionalFactors = 'Consider waiting for a better entry point or more clarity on the direction. Look for signs of stabilization or reversal before buying.';
                        } else {
                            recommendation = '**NEUTRAL - CONSIDER CAREFULLY**';
                            reasoning = `**${stockName}** is relatively flat (${changeSign}${Math.abs(changePercent).toFixed(2)}%) in 2026, showing little directional momentum.`;
                            additionalFactors = 'The stock is in a consolidation phase. Consider your investment goals, risk tolerance, and overall portfolio strategy. Look for other indicators like company fundamentals, recent news, and technical analysis.';
                        }
                        
                        return `**Investment Recommendation for ${stockName} (2026):**\n\n${recommendation}\n\n**Current Market Data (2026):**\n**Price:** $${price.toFixed(2)}\n**Today's Change:** ${changeSign}$${Math.abs(change).toFixed(2)} (${changeSign}${Math.abs(changePercent).toFixed(2)}%)\n\n**Analysis:**\n${reasoning}\n\n**Additional Considerations:**\n${additionalFactors}\n\n**Important Factors to Consider:**\n- Review the company's fundamentals (earnings, revenue, debt)\n- Check recent company news and developments\n- Consider your risk tolerance and investment timeline\n- Diversify your portfolio - don't put all your money in one stock\n- Set stop-loss orders to limit potential losses\n- Consider dollar-cost averaging (buying in smaller amounts over time)\n\n**Disclaimer:** This recommendation is based on current price trends and momentum from 2026 market data. Stock prices are influenced by many factors including company earnings, market conditions, economic news, and investor sentiment. Past performance does not guarantee future results. Always do your own research and consider consulting with a financial advisor before making investment decisions.`;
                    } else {
                        // Stock symbol found but no data yet - try to fetch or provide helpful message
                        const stockName = getStockName(symbolToUse);
                        return `I can help you with investment recommendations for **${stockName} (${symbolToUse})** based on 2026 market data. However, I need current price data for this stock. Please click the lightbulb icon (💡) on the stock, or search for the stock first to get real-time 2026 market data, then ask me again.`;
                    }
                } else {
                    // No stock identified on Classroom page
                    return 'I can help you with buy/sell recommendations based on 2026 market data! Please click the lightbulb icon (💡) on a specific stock in the Classroom page, or mention the stock name or symbol in your question (e.g., "should I buy AAPL?").';
                }
            }
            
            // For Learn page, use scenario data
            if (!isClassroomPage) {
                // Try to identify stock from message if not already identified
                if (!askedStock && availableStocks.length > 0) {
                    // Try to extract stock symbol from message
                    const symbolMatch = lowerMessage.match(/\b([A-Z]{1,5})\b/);
                    if (symbolMatch) {
                        const symbolToFind = symbolMatch[1].toUpperCase();
                        const foundStock = availableStocks.find(s => {
                            const symbolMatch = s.name.match(/\(([^)]+)\)/);
                            const symbol = symbolMatch ? symbolMatch[1] : '';
                            return symbol === symbolToFind;
                        });
                        if (foundStock) {
                            askedStock = foundStock;
                            const symbolMatch = foundStock.name.match(/\(([^)]+)\)/);
                            askedSymbol = symbolMatch ? symbolMatch[1] : '';
                        }
                    }
                    
                    // If still not found, try stock name keywords
                    if (!askedStock) {
                        const stockKeywords = {
                            'apple': 'AAPL', 'microsoft': 'MSFT', 'google': 'GOOGL', 'alphabet': 'GOOGL',
                            'amazon': 'AMZN', 'tesla': 'TSLA', 'meta': 'META', 'facebook': 'META',
                            'nvidia': 'NVDA', 'netflix': 'NFLX', 'amd': 'AMD', 'intel': 'INTC',
                            'ibm': 'IBM', 'ge': 'GE', 'general electric': 'GE',
                            'dow': 'DJIA', 'dow jones': 'DJIA', 'djia': 'DJIA'
                        };
                        
                        for (const [keyword, mappedSymbol] of Object.entries(stockKeywords)) {
                            if (lowerMessage.includes(keyword)) {
                                const foundStock = availableStocks.find(s => {
                                    const symbolMatch = s.name.match(/\(([^)]+)\)/);
                                    const symbol = symbolMatch ? symbolMatch[1] : '';
                                    return symbol === mappedSymbol;
                                });
                                if (foundStock) {
                                    askedStock = foundStock;
                                    const symbolMatch = foundStock.name.match(/\(([^)]+)\)/);
                                    askedSymbol = symbolMatch ? symbolMatch[1] : '';
                                    break;
                                }
                            }
                        }
                    }
                }
                
                // If we have askedStock, provide recommendation based on historical scenario
                if (askedStock) {
                    const expectedChange = askedStock.actualChange || 0;
                    const scenarioName = scenario ? scenario.name : 'this historical period';
                    const changePercent = (expectedChange * 100).toFixed(2);
                    const changeSign = expectedChange >= 0 ? '+' : '';
                    
                    if (expectedChange > 0.05) {
                        return `**BUY RECOMMENDATION for ${askedStock.name}**\n\n**Recommendation:** **STRONG BUY**\n\n**Analysis for ${scenarioName}:**\n${askedStock.hint || 'Market conditions favor this stock during this period.'}\n\n**Expected Performance:** The stock is expected to gain approximately ${changeSign}${changePercent}% during this historical period.\n\n**Reasoning:** Based on the market conditions and historical data from ${scenarioName}, this stock shows strong positive potential. The economic and market factors suggest this would be a good investment choice.\n\n**Note:** This recommendation is based on historical data from ${scenarioName}. In real investing, always consider your risk tolerance and diversify your portfolio.`;
                    } else if (expectedChange < -0.1) {
                        return `**INVESTMENT RECOMMENDATION for ${askedStock.name}**\n\n**Recommendation:** **AVOID or CONSIDER SHORTING**\n\n**Analysis for ${scenarioName}:**\n${askedStock.hint || 'Market conditions suggest this stock will decline significantly during this period.'}\n\n**Expected Performance:** The stock is expected to decline approximately ${Math.abs(changePercent)}% during this historical period.\n\n**Reasoning:** Based on the market conditions and historical data from ${scenarioName}, this stock faces significant headwinds. The economic and market factors suggest this would be a poor investment choice, and shorting might be more appropriate.\n\n**Note:** This recommendation is based on historical data from ${scenarioName}. In real investing, always consider your risk tolerance and never invest more than you can afford to lose.`;
                    } else {
                        return `**INVESTMENT RECOMMENDATION for ${askedStock.name}**\n\n**Recommendation:** **CAUTION - MODERATE RISK**\n\n**Analysis for ${scenarioName}:**\n${askedStock.hint || 'Market conditions suggest moderate risk for this stock during this period.'}\n\n**Expected Performance:** The stock is expected to have minimal change (approximately ${changeSign}${changePercent}%) during this historical period.\n\n**Reasoning:** Based on the market conditions and historical data from ${scenarioName}, this stock shows neutral to moderate performance. Consider your overall portfolio strategy and risk tolerance before investing.\n\n**Note:** This recommendation is based on historical data from ${scenarioName}. In real investing, always diversify your portfolio and consider your investment goals.`;
                    }
                }
                
                // Fallback if no stock identified for Learn page
                return 'I need to know which stock you\'re asking about for this historical period. Please click the lightbulb icon (💡) on a specific stock, or mention the stock name or symbol in your question (e.g., "should I buy IBM?"). I can then provide you with a buy/sell recommendation based on the historical scenario data.';
            }
            
            // Fallback if no stock identified for Classroom page
            if (isClassroomPage) {
                return 'I need to know which stock you\'re asking about. Please click the lightbulb icon (💡) on a specific stock in the Classroom page, or mention the stock name or symbol in your question. I can then provide you with a buy/sell recommendation based on current 2026 market data.';
            }
        }
        
        // Should I sell questions - only recommendation
        if (lowerMessage.includes('should i sell')) {
            if (expectedChange < -0.1) {
                return `**YES, consider selling** - ${askedStock.name} may decline significantly. ${askedStock.hint || 'Market conditions suggest selling or shorting.'}`;
            } else if (expectedChange > 0.05) {
                return `**HOLD** - ${askedStock.name} shows positive potential. Consider holding unless you need to rebalance your portfolio.`;
            } else {
                return `**DEPENDS** - Consider your investment goals. ${askedStock.hint || 'The stock shows moderate risk.'}`;
            }
        }
        
        // Questions about if company is doing good right now
        if (lowerMessage.includes('doing good') || lowerMessage.includes('doing well') || lowerMessage.includes('company doing') || lowerMessage.includes('how is the company')) {
            // For Classroom page, use real-time data
            if (isClassroomPage && classroomStockData && askedSymbol && currentSymbol && askedSymbol.toUpperCase() === currentSymbol.toUpperCase()) {
                const price = classroomStockData.price;
                const change = classroomStockData.change || 0;
                const changePercent = classroomStockData.changePercent || 0;
                const changeSign = change >= 0 ? '+' : '';
                
                let assessment = '';
                if (changePercent > 2) {
                    assessment = '**The company is doing very well right now.** The stock is up significantly today, indicating strong investor confidence and positive market sentiment.';
                } else if (changePercent > 0.5) {
                    assessment = '**The company is doing well.** The stock is up today, showing positive momentum and investor confidence.';
                } else if (changePercent < -2) {
                    assessment = '**The company is facing challenges right now.** The stock is down significantly today, which may indicate concerns about the company\'s performance or market conditions.';
                } else if (changePercent < -0.5) {
                    assessment = '**The company is facing some headwinds.** The stock is down today, which could indicate temporary concerns or market volatility.';
                } else {
                    assessment = '**The company is performing neutrally.** The stock is relatively flat today, showing stable performance.';
                }
                
                return `${assessment}\n\n**Current Price (2026):** $${price.toFixed(2)}\n**Today's Change:** ${changeSign}$${Math.abs(change).toFixed(2)} (${changeSign}${Math.abs(changePercent).toFixed(2)}%)\n\nStock price movements in 2026 reflect investor sentiment about the company's current and future prospects.`;
            }
            
            // For Learn page
            if (expectedChange > 0.1) {
                return `**${askedStock.name}** is expected to perform well. ${askedStock.hint || 'Market conditions suggest positive performance.'}`;
            } else if (expectedChange < -0.1) {
                return `**${askedStock.name}** may face challenges. ${askedStock.hint || 'Market conditions suggest negative performance.'}`;
            } else {
                return `**${askedStock.name}** shows neutral performance expectations. ${askedStock.hint || 'The stock may have moderate movement.'}`;
            }
        }
        
        // Questions about recent company news/events
        if (lowerMessage.includes('recent') || lowerMessage.includes('news') || lowerMessage.includes('what has') || lowerMessage.includes('what did') || lowerMessage.includes('latest') || lowerMessage.includes('recently') || lowerMessage.includes('what has been') || lowerMessage.includes('what have they been') || lowerMessage.includes('company been doing') || lowerMessage.includes('been up to')) {
            const newsKey = symbol.toUpperCase();
            if (recentCompanyNews[newsKey]) {
                const companyName = askedStock ? askedStock.name : getStockName(symbol);
                return `**Recent Company News for ${companyName} (${symbol}):**\n\n${recentCompanyNews[newsKey]}\n\nThis information reflects recent company developments and market activities in 2026.`;
            } else {
                const companyName = askedStock ? askedStock.name : getStockName(symbol);
                return `I don't have specific recent news about ${companyName} (${symbol}) at the moment. However, you can check the company's current performance and stock price trends for insights into how the company is doing in 2026.`;
            }
        }
        
        // Questions about price prediction
        if (lowerMessage.includes('predict') || lowerMessage.includes('where is') || lowerMessage.includes('where will') || lowerMessage.includes('price going') || lowerMessage.includes('future price') || lowerMessage.includes('price direction')) {
            // For Classroom page, use real-time data and trends
            if (isClassroomPage && classroomStockData && askedSymbol && currentSymbol && askedSymbol.toUpperCase() === currentSymbol.toUpperCase()) {
                const price = classroomStockData.price;
                const change = classroomStockData.change || 0;
                const changePercent = classroomStockData.changePercent || 0;
                const changeSign = change >= 0 ? '+' : '';
                
                let prediction = '';
                let confidence = '';
                let reasoning = '';
                
                if (changePercent > 2) {
                    prediction = '**UPWARD TREND** - The price is likely to continue rising in the short term.';
                    confidence = 'Moderate to High';
                    reasoning = `Strong positive momentum (up ${changePercent.toFixed(2)}% today) suggests continued buying pressure. However, stocks that have risen significantly may experience profit-taking or pullbacks.`;
                } else if (changePercent > 0.5) {
                    prediction = '**UPWARD TREND** - The price may continue to rise.';
                    confidence = 'Moderate';
                    reasoning = `Positive momentum (up ${changePercent.toFixed(2)}% today) indicates investor confidence. However, market conditions can change quickly.`;
                } else if (changePercent < -2) {
                    prediction = '**DOWNWARD TREND** - The price may continue to decline.';
                    confidence = 'Moderate to High';
                    reasoning = `Negative momentum (down ${Math.abs(changePercent).toFixed(2)}% today) suggests selling pressure. However, stocks can recover quickly, especially if the decline is due to temporary factors.`;
                } else if (changePercent < -0.5) {
                    prediction = '**DOWNWARD TREND** - The price may continue to decline slightly.';
                    confidence = 'Low to Moderate';
                    reasoning = `Slight negative momentum (down ${Math.abs(changePercent).toFixed(2)}% today) suggests some selling pressure. The trend could reverse if market conditions improve.`;
                } else {
                    prediction = '**NEUTRAL/STABLE** - The price may remain relatively stable.';
                    confidence = 'Low';
                    reasoning = `The stock is relatively flat (${changeSign}${Math.abs(changePercent).toFixed(2)}% today), showing little directional momentum. The price could move in either direction depending on market news and conditions.`;
                }
                
                return `**Price Prediction for ${askedStock.name} (2026):**\n\n${prediction}\n\n**Confidence Level:** ${confidence}\n\n**Current Price (2026):** $${price.toFixed(2)}\n**Today's Change:** ${changeSign}$${Math.abs(change).toFixed(2)} (${changeSign}${Math.abs(changePercent).toFixed(2)}%)\n\n**Reasoning:** ${reasoning}\n\n**Important Disclaimer:** This is a short-term prediction based on current 2026 market trends. Stock prices are influenced by many factors including company earnings, market conditions, economic news, and investor sentiment. Past performance does not guarantee future results. Always do your own research and consider your risk tolerance.`;
            }
            
            // For Learn page
            if (expectedChange > 0.1) {
                return `Based on current market conditions, **${askedStock.name}** is expected to rise. ${askedStock.hint || 'Market analysis suggests positive price movement.'}`;
            } else if (expectedChange < -0.1) {
                return `Based on current market conditions, **${askedStock.name}** may decline. ${askedStock.hint || 'Market analysis suggests negative price movement.'}`;
            } else {
                return `**${askedStock.name}** shows neutral price expectations. ${askedStock.hint || 'The stock may have moderate price movement.'}`;
            }
        }
        
        // Performance/change questions - only performance
        if (lowerMessage.includes('performance') || lowerMessage.includes('change') || lowerMessage.includes('going up') || lowerMessage.includes('going down') || lowerMessage.includes('trend') || lowerMessage.includes('how well') || lowerMessage.includes('how is it doing')) {
            // For Classroom page, use real-time data
            if (isClassroomPage && classroomStockData && askedSymbol && currentSymbol && askedSymbol.toUpperCase() === currentSymbol.toUpperCase()) {
                const price = classroomStockData.price;
                const change = classroomStockData.change || 0;
                const changePercent = classroomStockData.changePercent || 0;
                const changeSign = change >= 0 ? '+' : '';
                const performance = change > 0 ? 'performing well' : change < 0 ? 'performing poorly' : 'performing neutrally';
                
                return `**${askedStock.name}** is currently ${performance}:\n\n**Current Price:** $${price.toFixed(2)}\n**Change:** ${changeSign}$${Math.abs(change).toFixed(2)} (${changeSign}${Math.abs(changePercent).toFixed(2)}%)\n\nThe stock is ${change > 0 ? 'up' : change < 0 ? 'down' : 'flat'} today. ${change > 0 ? 'This indicates positive momentum.' : change < 0 ? 'This indicates negative momentum.' : 'The stock is relatively stable.'}`;
            }
            
            // For Learn page, use scenario data
            if (expectedChange > 0.1) {
                return `${askedStock.name} is expected to perform well. ${askedStock.hint || 'Market conditions suggest positive performance.'}`;
            } else if (expectedChange < -0.1) {
                return `${askedStock.name} may decline. ${askedStock.hint || 'Market conditions suggest negative performance.'}`;
            } else {
                return `${askedStock.name} shows neutral performance expectations. ${askedStock.hint || 'The stock may have moderate movement.'}`;
            }
        }
        
        // Risk questions for specific stock - only risk
        if (lowerMessage.includes('risk')) {
            if (expectedChange < -0.1) {
                return `${askedStock.name} carries higher risk. ${askedStock.hint || 'Market conditions suggest significant downside potential.'}`;
            } else if (expectedChange > 0.1) {
                return `${askedStock.name} shows lower risk with positive potential. ${askedStock.hint || 'Market conditions are favorable.'}`;
            } else {
                return `${askedStock.name} has moderate risk. ${askedStock.hint || 'Consider your risk tolerance.'}`;
            }
        }
        
        // Hint/insight questions - only hint
        if (lowerMessage.includes('hint') || lowerMessage.includes('insight') || lowerMessage.includes('context') || lowerMessage.includes('market condition')) {
            return `${askedStock.hint || 'No specific market insight available for this stock in the current scenario.'}`;
        }
        
        // If no specific question type, ask what they want to know
        return `${askedStock.name} (${symbol}) is available in the current scenario. What would you like to know about it?`;
    }
    
    // General buy/invest questions - only if no specific stock mentioned
    if ((lowerMessage.includes('buy') || lowerMessage.includes('invest')) && !askedStock) {
        // For Classroom page, use current stock context if available
        if (isClassroomPage && currentSymbol && classroomStockData) {
            const price = classroomStockData.price;
            const change = classroomStockData.change || 0;
            const changePercent = classroomStockData.changePercent || 0;
            const changeSign = change >= 0 ? '+' : '';
            const stockName = getStockName(currentSymbol);
            
            let recommendation = '';
            let reasoning = '';
            
            if (changePercent > 2) {
                recommendation = '**STRONG BUY**';
                reasoning = `**${stockName} (${currentSymbol})** is up ${changePercent.toFixed(2)}% today, showing strong positive momentum. However, consider that stocks that have already risen significantly may be due for a pullback.`;
            } else if (changePercent > 0.5) {
                recommendation = '**BUY**';
                reasoning = `**${stockName} (${currentSymbol})** is up ${changePercent.toFixed(2)}% today, showing positive momentum. This could indicate continued strength, but always consider the broader market context.`;
            } else if (changePercent < -2) {
                recommendation = '**AVOID or CONSIDER SHORTING**';
                reasoning = `**${stockName} (${currentSymbol})** is down ${Math.abs(changePercent).toFixed(2)}% today, showing negative momentum. This could indicate further weakness, but be cautious as stocks can recover quickly.`;
            } else if (changePercent < -0.5) {
                recommendation = '**CAUTION**';
                reasoning = `**${stockName} (${currentSymbol})** is down ${Math.abs(changePercent).toFixed(2)}% today. Consider waiting for a better entry point or more clarity on the direction.`;
            } else {
                recommendation = '**NEUTRAL**';
                reasoning = `**${stockName} (${currentSymbol})** is relatively flat (${changeSign}${Math.abs(changePercent).toFixed(2)}%). Consider your investment goals and overall portfolio strategy.`;
            }
            
            return `${recommendation}\n\n**Current Price (2026):** $${price.toFixed(2)}\n**Today's Change:** ${changeSign}$${Math.abs(change).toFixed(2)} (${changeSign}${Math.abs(changePercent).toFixed(2)}%)\n\n${reasoning}\n\n**Additional Considerations:**\n- Review the company's fundamentals and recent news\n- Consider your risk tolerance and investment timeline\n- Diversify your portfolio across different stocks\n- Remember: Past performance doesn't guarantee future results\n\nThis analysis is based on current 2026 market data. Always do your own research before making investment decisions.`;
        }
        
        // For Learn page
        if (availableStocks.length > 0) {
            const bestStock = availableStocks.reduce((best, current) => {
                const bestChange = best.actualChange || 0;
                const currentChange = current.actualChange || 0;
                return currentChange > bestChange ? current : best;
            });
            
            return `I recommend **${bestStock.name}**. ${bestStock.hint || 'This stock shows potential based on current market analysis.'}`;
        }
        return 'Consider the company\'s fundamentals, market trends, and your risk tolerance. Always do your own research before investing.';
    }
    
    // Sell questions
    if (lowerMessage.includes('sell')) {
        if (availableStocks.length > 0) {
            const worstStock = availableStocks.reduce((worst, current) => {
                const worstChange = worst.actualChange || 0;
                const currentChange = current.actualChange || 0;
                return currentChange < worstChange ? current : worst;
            });
            
            if ((worstStock.actualChange || 0) < -0.1) {
                return `Based on market analysis, **${worstStock.name}** may be a candidate for selling or shorting. ${worstStock.hint || 'This stock shows signs of potential decline.'} Consider your investment goals and whether holding aligns with your strategy.`;
            }
        }
        return 'Consider your investment goals and whether the stock still aligns with your strategy. Don\'t let emotions drive your decisions.';
    }
    
    // Short questions
    if (lowerMessage.includes('short')) {
        if (availableStocks.length > 0) {
            const shortCandidate = availableStocks.reduce((worst, current) => {
                const worstChange = worst.actualChange || 0;
                const currentChange = current.actualChange || 0;
                return currentChange < worstChange ? current : worst;
            });
            
            if ((shortCandidate.actualChange || 0) < -0.1) {
                const symbolMatch = shortCandidate.name.match(/\(([^)]+)\)/);
                const symbol = symbolMatch ? symbolMatch[1] : shortCandidate.name;
                return `**${shortCandidate.name}** may be a shorting candidate. ${shortCandidate.hint || 'Market conditions suggest this stock may decline.'} However, shorting is risky - losses can be unlimited if the stock rises. Only short if you understand the risks.`;
            }
        }
        return 'Shorting is risky and requires careful analysis. You profit when the stock price goes down, but losses can be unlimited.';
    }
    
    // Price/value questions
    if (lowerMessage.includes('price') || lowerMessage.includes('value')) {
        if (currentChatbotContext.symbol && availableStocks.length > 0) {
            const stock = availableStocks.find(s => {
                const symbolMatch = s.name.match(/\(([^)]+)\)/);
                const symbol = symbolMatch ? symbolMatch[1] : s.name;
                return symbol === currentChatbotContext.symbol;
            });
            
            if (stock) {
                return `**${stock.name}** is currently priced at $${stock.price.toFixed(2)}. ${stock.hint || 'Stock prices reflect market sentiment and company performance.'}`;
            }
        }
        return 'Stock prices reflect market sentiment and company performance. Look at P/E ratios, earnings, and industry trends.';
    }
    
    // Risk questions
    if (lowerMessage.includes('risk')) {
        return 'All investments carry risk. Diversify your portfolio, understand your risk tolerance, and never invest more than you can afford to lose. In volatile markets, consider defensive stocks or reducing position sizes.';
    }
    
    // Questions about portfolio value or performance
    if (lowerMessage.includes('portfolio') || lowerMessage.includes('how am i doing') || lowerMessage.includes('my performance')) {
        if (gameState.gameActive) {
            const totalValue = Object.values(gameState.holdings).reduce((sum, h) => sum + (h.currentValue || h.totalCost), 0) + gameState.cash;
            const gainLoss = totalValue - 10000;
            const percentChange = (gainLoss / 10000) * 100;
            const sign = gainLoss >= 0 ? '+' : '';
            return `**Your Portfolio Performance:**\n\n**Total Value:** $${totalValue.toFixed(2)}\n\n**Gain/Loss:** ${sign}$${gainLoss.toFixed(2)} (${sign}${percentChange.toFixed(2)}%)\n\n**Cash:** $${gameState.cash.toFixed(2)}\n\nKeep monitoring your investments and adjust your strategy based on market conditions.`;
        }
        return 'You haven\'t started investing yet. Select a historical period and start making investment decisions to track your portfolio performance.';
    }
    
    // Questions with question words (what, why, how, when, where, who)
    if (lowerMessage.match(/^(what|why|how|when|where|who|can you|will you)/)) {
        // Try to provide helpful responses based on context
        if (lowerMessage.includes('stock') || lowerMessage.includes('invest') || lowerMessage.includes('market')) {
            return 'I can help you understand stocks and investing. Could you be more specific? For example:\n- "What is the best stock to buy?"\n- "How do I analyze a stock?"\n- "Why did the market crash?"';
        }
        return 'I\'m here to help! I can answer questions about:\n- Stock analysis and recommendations\n- Investment strategies\n- Financial market concepts\n- The current historical period\n- General investing questions\n\nWhat would you like to know?';
    }
    
    // General conversational responses
    if (lowerMessage.length < 10 || lowerMessage.match(/^(ok|okay|sure|alright|yes|no|maybe|hmm|interesting|cool|nice)\s*[!.]*$/i)) {
        return 'I\'m here to help! Ask me about stocks, investing, market conditions, or anything else related to finance. What would you like to know?';
    }
    
    // Default response - try to be helpful
    return 'I understand you\'re asking about something. I can help with:\n\n**Stock Analysis:** Ask me which stocks to buy, sell, or short\n\n**Investment Advice:** Get recommendations based on current market conditions\n\n**Financial Education:** Learn about investing, markets, and financial concepts\n\n**Historical Context:** Understand the period you\'re experiencing\n\nCould you rephrase your question? For example:\n- "What is the best stock to buy?"\n- "How does the stock market work?"\n- "What happened during this period?"\n- "Should I invest in this stock?"';
}

// Stock name to symbol mapping
const stockNameMap = {
    'apple': 'AAPL', 'microsoft': 'MSFT', 'google': 'GOOGL', 'alphabet': 'GOOGL',
    'amazon': 'AMZN', 'tesla': 'TSLA', 'meta': 'META', 'facebook': 'META',
    'nvidia': 'NVDA', 'netflix': 'NFLX', 'amd': 'AMD', 'intel': 'INTC',
    'salesforce': 'CRM', 'paypal': 'PYPL', 'uber': 'UBER', 'lyft': 'LYFT',
    'spotify': 'SPOT', 'jpmorgan': 'JPM', 'visa': 'V', 'mastercard': 'MA',
    'walmart': 'WMT', 'disney': 'DIS', 'bank of america': 'BAC', 'adobe': 'ADBE',
    'nike': 'NKE', 'coca cola': 'KO', 'pepsi': 'PEP', 'costco': 'COST',
    'home depot': 'HD', 'mcdonalds': 'MCD', 'starbucks': 'SBUX', 'boeing': 'BA',
    'goldman sachs': 'GS', 'morgan stanley': 'MS', 'wells fargo': 'WFC',
    'verizon': 'VZ', 'att': 'T', 'comcast': 'CMCSA', 'cisco': 'CSCO',
    'oracle': 'ORCL', 'ibm': 'IBM', 'dell': 'DELL', 'hp': 'HPQ'
};

function getSymbolFromName(input) {
    const normalized = input.trim().toLowerCase();
    
    // Check if it's already a symbol (all caps, 1-5 letters)
    if (/^[A-Z]{1,5}$/.test(input.trim().toUpperCase())) {
        return input.trim().toUpperCase();
    }
    
    // Check name mapping
    if (stockNameMap[normalized]) {
        return stockNameMap[normalized];
    }
    
    // Try partial match
    for (const [name, symbol] of Object.entries(stockNameMap)) {
        if (name.includes(normalized) || normalized.includes(name)) {
            return symbol;
        }
    }
    
    return null;
}

// Helper function to apply realistic portfolio value change limits
// Maximum increase: $2,234 per minute
function applyRealisticChangeLimit(newPortfolioValue, previousPortfolioValue, timeSinceLastUpdate) {
    if (!previousPortfolioValue) {
        return newPortfolioValue; // First calculation, no limit
    }
    
    // Calculate maximum allowed change per minute (2,234)
    const maxChangePerMinute = 2234;
    
    // Calculate time elapsed in minutes
    const timeElapsedMinutes = timeSinceLastUpdate / (1000 * 60);
    
    // Maximum allowed change for this time period
    const maxAllowedChange = maxChangePerMinute * timeElapsedMinutes;
    
    const change = newPortfolioValue - previousPortfolioValue;
    
    // If change exceeds the limit, cap it
    if (change > maxAllowedChange) {
        return previousPortfolioValue + maxAllowedChange;
    }
    
    // If decrease is too large (more than max allowed), also limit it (but less restrictive for decreases)
    if (change < -maxAllowedChange) {
        return previousPortfolioValue - maxAllowedChange;
    }
    
    return newPortfolioValue;
}

// Helper function to calculate portfolio value for a student
function calculateStudentPortfolioValue(student) {
    let portfolioValue = student.balance || 0;
    
    // Calculate value from long holdings
    if (student.holdings && Object.keys(student.holdings).length > 0) {
        Object.keys(student.holdings).forEach(symbol => {
            const holding = student.holdings[symbol];
            if (holding && holding.shares > 0) {
                // Get current price from classroomState
                const priceData = classroomState.stockPrices[symbol];
                if (priceData && priceData.price) {
                    portfolioValue += holding.shares * priceData.price;
                } else if (holding.avgPrice) {
                    // Fallback to avgPrice if current price not available
                    portfolioValue += holding.shares * holding.avgPrice;
                }
            }
        });
    }
    
    // Calculate value from short positions (for current user who has shorts tracked separately)
    // Note: Other students' shorts are not tracked, only current user's shorts are in classroomState.shorts
    if (student.isCurrentUser && classroomState.shorts) {
        Object.keys(classroomState.shorts).forEach(symbol => {
            const short = classroomState.shorts[symbol];
            if (short && short.shares > 0) {
                const priceData = classroomState.stockPrices[symbol];
                if (priceData && priceData.price) {
                    const shortValue = short.shares * priceData.price;
                    const gain = (short.avgPrice * short.shares) - shortValue;
                    // Return margin + gain (margin is 50% of short value, already deducted from cash)
                    portfolioValue += (short.avgPrice * short.shares * 0.5) + gain;
                }
            }
        });
    }
    
    // Ensure portfolio value is at least 7000, but allow values above 16000 (top performers can exceed)
    // For display purposes, only clamp the minimum
    portfolioValue = Math.max(7000, portfolioValue);
    
    // Apply realistic change limit
    const now = Date.now();
    const lastUpdateTime = student.lastPortfolioUpdateTime || now;
    const timeSinceLastUpdate = now - lastUpdateTime;
    
    portfolioValue = applyRealisticChangeLimit(portfolioValue, student.previousPortfolioValue, timeSinceLastUpdate);
    
    // Store for next update
    student.previousPortfolioValue = portfolioValue;
    student.lastPortfolioUpdateTime = now;
    
    return portfolioValue;
}

// Leaderboard functions
function updateClassroomLeaderboard() {
    const container = document.getElementById('leaderboardContainer');
    if (!container) return;
    
    // Calculate portfolio values for all students and create sorted array
    // For current user, use the stored portfolioValue if available (more accurate)
    // For other students, calculate it
    let studentsWithValues = leaderboardUsers.map(user => {
        let portfolioValue;
        if (user.isCurrentUser && user.portfolioValue !== undefined) {
            // Use the exact portfolio value stored when updating the portfolio
            portfolioValue = user.portfolioValue;
            
            // Apply realistic change limit to current user
            const now = Date.now();
            const lastUpdateTime = user.lastPortfolioUpdateTime || now;
            const timeSinceLastUpdate = now - lastUpdateTime;
            portfolioValue = applyRealisticChangeLimit(portfolioValue, user.previousPortfolioValue, timeSinceLastUpdate);
            
            // Store for next update
            user.previousPortfolioValue = portfolioValue;
            user.lastPortfolioUpdateTime = now;
        } else {
            // Calculate for other students (change limit applied inside calculateStudentPortfolioValue)
            portfolioValue = calculateStudentPortfolioValue(user);
        }
        // Ensure value is at least 7000, but allow values above 16000 for top performers
        portfolioValue = Math.max(7000, portfolioValue);
        return {
            ...user,
            portfolioValue: portfolioValue
        };
    });
    
    // Ensure at least 1-4 people have portfolio values below 10000
    const nonCurrentUsersList = studentsWithValues.filter(u => !u.isCurrentUser);
    const below10000Count = nonCurrentUsersList.filter(u => u.portfolioValue < 10000).length;
    const targetBelow10000 = Math.floor(Math.random() * 4) + 1; // 1-4 people
    
    if (below10000Count < targetBelow10000) {
        // Find users closest to 10000 and adjust their portfolio values to be below 10000
        const sortedByValue = [...nonCurrentUsersList].sort((a, b) => a.portfolioValue - b.portfolioValue);
        const needToLower = targetBelow10000 - below10000Count;
        
        for (let i = 0; i < needToLower && i < sortedByValue.length; i++) {
            const userToAdjust = sortedByValue[i];
            if (userToAdjust.portfolioValue >= 10000 && userToAdjust.portfolioValue < 11000) {
                // Adjust to be just below 10000
                userToAdjust.portfolioValue = 7000 + Math.random() * 2999; // Between 7000 and 9999
                // Also adjust the underlying balance to match
                const originalUser = leaderboardUsers.find(u => 
                    u.firstName === userToAdjust.firstName && u.lastName === userToAdjust.lastName
                );
                if (originalUser) {
                    originalUser.balance = Math.min(originalUser.balance, 9500);
                }
            }
        }
    }
    
    // Sort by portfolio value (descending)
    const sorted = studentsWithValues.sort((a, b) => b.portfolioValue - a.portfolioValue);
    
    // Assign ranks based on portfolio value
    sorted.forEach((user, index) => {
        const newRank = index + 1;
        // Store previous rank if not set
        if (user.previousRank === null) {
            user.previousRank = newRank;
        }
        // Update rank change
        user.rankChange = user.previousRank - newRank; // Positive = moved up, negative = moved down
        user.previousRank = newRank;
    });
    
    // Update the rank display in the portfolio panel
    if (currentUser && currentUser.firstName && currentUser.lastName) {
        const currentUserRank = sorted.findIndex(u => 
            u.firstName === currentUser.firstName && u.lastName === currentUser.lastName
        );
        if (currentUserRank >= 0) {
            const rank = currentUserRank + 1;
            document.getElementById('classroomRank').textContent = `#${rank}`;
        }
    }
    
    // Get top 5, but ensure current user is included if not in top 5
    let top5 = sorted.slice(0, 5);
    const currentUserEntry = currentUser ? sorted.find(u => 
        u.firstName === currentUser.firstName && u.lastName === currentUser.lastName
    ) : null;
    
    // If current user is not in top 5, add them at the end
    if (currentUserEntry && !top5.some(u => 
        u.firstName === currentUserEntry.firstName && u.lastName === currentUserEntry.lastName
    )) {
        top5.push(currentUserEntry);
    }
    
    container.innerHTML = '';
    
    top5.forEach((user) => {
        const rank = sorted.indexOf(user) + 1;
        const isCurrentUser = currentUser && 
                             user.firstName === currentUser.firstName && 
                             user.lastName === currentUser.lastName;
        
        const item = document.createElement('div');
        item.className = isCurrentUser ? 'leaderboard-item current-user' : 'leaderboard-item';
        item.style.cursor = 'pointer';
        
        // Show rank change indicator next to name if moved more than 3 spots
        let rankChangeHTML = '';
        if (Math.abs(user.rankChange) > 3) {
            const direction = user.rankChange > 0 ? 'up' : 'down';
            const arrow = user.rankChange > 0 ? '↑' : '↓';
            rankChangeHTML = `<span class="rank-change rank-change-${direction}">${arrow}${Math.abs(user.rankChange)}</span>`;
        }
        
        // Add "(You)" indicator for current user
        const nameSuffix = isCurrentUser ? ' <span class="current-user-indicator">(You)</span>' : '';
        
        item.innerHTML = `
            <span class="leaderboard-rank">#${rank}</span>
            <span class="leaderboard-name">${user.firstName} ${user.lastName}${nameSuffix}${rankChangeHTML}</span>
            <span class="leaderboard-balance">$${user.portfolioValue.toFixed(2)}</span>
        `;
        
        item.addEventListener('click', () => showStudentPortfolio(user));
        container.appendChild(item);
    });
}

function showStudentPortfolio(student) {
    const modal = document.getElementById('studentPortfolioModal');
    const title = document.getElementById('studentPortfolioTitle');
    const body = document.getElementById('studentPortfolioBody');
    
    if (!modal || !title || !body) return;
    
    const portfolioValue = calculateStudentPortfolioValue(student);
    const studentName = `${student.firstName} ${student.lastName}`;
    
    title.textContent = `${studentName}'s Portfolio`;
    
    let html = `
        <div class="student-portfolio-summary">
            <div class="summary-item">
                <span class="summary-label">Total Portfolio Value</span>
                <span class="summary-value">$${portfolioValue.toFixed(2)}</span>
            </div>
            <div class="summary-item">
                <span class="summary-label">Cash Balance</span>
                <span class="summary-value">$${(student.balance || 0).toFixed(2)}</span>
            </div>
        </div>
        <div class="student-holdings">
            <h4>Holdings</h4>
    `;
    
    if (student.holdings && Object.keys(student.holdings).length > 0) {
        html += '<div class="holdings-list">';
        Object.entries(student.holdings).forEach(([symbol, holding]) => {
            const priceData = classroomState.stockPrices[symbol];
            const currentValue = priceData ? holding.shares * priceData.price : holding.shares * holding.avgPrice;
            html += `
                <div class="investment-slot">
                    <div class="investment-slot-header">
                        <div class="investment-slot-name">${symbol}</div>
                        <div class="investment-slot-value">$${currentValue.toFixed(2)}</div>
                    </div>
                    <div class="investment-slot-details">
                        <div>Shares: ${holding.shares.toFixed(4)}</div>
                        <div>Avg Price: $${holding.avgPrice.toFixed(2)}</div>
                        ${priceData ? `<div>Current: $${priceData.price.toFixed(2)}</div>` : ''}
                    </div>
                </div>
            `;
        });
        html += '</div>';
    } else {
        html += '<p class="empty-state">No holdings</p>';
    }
    
    html += '</div>';
    body.innerHTML = html;
    modal.style.display = 'block';
}

function showFullLeaderboard() {
    const modal = document.getElementById('fullLeaderboardModal');
    const body = document.getElementById('fullLeaderboardBody');
    
    if (!modal || !body) return;
    
    // Calculate portfolio values for all students
    const studentsWithValues = leaderboardUsers.map(user => ({
        ...user,
        portfolioValue: calculateStudentPortfolioValue(user)
    }));
    
    // Sort by portfolio value (descending)
    const sorted = studentsWithValues.sort((a, b) => b.portfolioValue - a.portfolioValue);
    
    body.innerHTML = '';
    const listDiv = document.createElement('div');
    listDiv.className = 'full-leaderboard-list';
    
    sorted.forEach((user, index) => {
        const rank = index + 1;
        const isCurrentUser = currentUser && 
                             user.firstName === currentUser.firstName && 
                             user.lastName === currentUser.lastName;
        
        const item = document.createElement('div');
        item.className = isCurrentUser ? 'leaderboard-item current-user' : 'leaderboard-item';
        item.style.cursor = 'pointer';
        
        // Add "(You)" indicator for current user
        const nameSuffix = isCurrentUser ? ' <span class="current-user-indicator">(You)</span>' : '';
        
        item.innerHTML = `
            <span class="leaderboard-rank">#${rank}</span>
            <span class="leaderboard-name">${user.firstName} ${user.lastName}${nameSuffix}</span>
            <span class="leaderboard-balance">$${user.portfolioValue.toFixed(2)}</span>
        `;
        
        item.addEventListener('click', () => {
            modal.style.display = 'none';
            showStudentPortfolio(user);
        });
        
        listDiv.appendChild(item);
    });
    
    body.appendChild(listDiv);
    modal.style.display = 'block';
}

function setupLeaderboardModals() {
    const showMoreBtn = document.getElementById('showMoreLeaderboard');
    if (showMoreBtn) {
        showMoreBtn.addEventListener('click', showFullLeaderboard);
    }
    
    const studentPortfolioClose = document.getElementById('studentPortfolioClose');
    if (studentPortfolioClose) {
        studentPortfolioClose.addEventListener('click', () => {
            document.getElementById('studentPortfolioModal').style.display = 'none';
        });
    }
    
    const fullLeaderboardClose = document.getElementById('fullLeaderboardClose');
    if (fullLeaderboardClose) {
        fullLeaderboardClose.addEventListener('click', () => {
            document.getElementById('fullLeaderboardModal').style.display = 'none';
        });
    }
}

// Update event listeners for classroom
document.addEventListener('DOMContentLoaded', function() {
    const searchBtn = document.getElementById('searchStockBtn');
    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            const input = document.getElementById('classroomStockSearch').value;
            searchStock(input);
        });
    }
    
    const searchInput = document.getElementById('classroomStockSearch');
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                searchStock(e.target.value);
            }
        });
    }
});
