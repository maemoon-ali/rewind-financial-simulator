// Tab Management
function initializeTabs() {
    switchTab('learn');
}

function switchTab(tabName) {
    // Update tab buttons
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.classList.remove('active');
        if (tab.dataset.tab === tabName) {
            tab.classList.add('active');
        }
    });
    
    // Show/hide tab content
    document.getElementById('learnTab').classList.toggle('active', tabName === 'learn');
    document.getElementById('learnTab').style.display = tabName === 'learn' ? 'block' : 'none';
    document.getElementById('liveTab').classList.toggle('active', tabName === 'live');
    document.getElementById('liveTab').style.display = tabName === 'live' ? 'block' : 'none';
    
    if (tabName === 'live') {
        initializeLiveTab();
    }
}

// Live Tab Functions
function initializeLiveTab() {
    loadLiveStocks();
    updateLivePortfolio();
    startLiveUpdates();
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
    // Update cash
    document.getElementById('liveCash').textContent = `$${liveState.cash.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    
    // Calculate total invested value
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
    
    // Update holdings display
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
    // Update stock prices every 5 seconds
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
    
    // Update leaderboard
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

// Stock Chart Functions
async function showStockChart(symbol, mode = 'learn') {
    document.getElementById('stockChartTitle').textContent = `${symbol} - 3 Month Chart`;
    document.getElementById('stockChartModal').style.display = 'block';
    
    let chartData;
    const symbolOnly = extractSymbol(symbol);
    
    if (mode === 'live') {
        chartData = await STOCK_API.getHistoricalData(symbolOnly, 90);
    } else {
        // For learn tab, get data up to the current scenario date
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

// Leaderboard Functions
function initializeLeaderboard() {
    updateLeaderboard();
}

function updateLeaderboard() {
    // Simulate balance changes
    leaderboardUsers.forEach(user => {
        const change = (Math.random() - 0.5) * 200;
        user.balance = Math.max(5000, Math.min(15000, user.balance + change));
    });
    
    // Sort by balance
    leaderboardUsers.sort((a, b) => b.balance - a.balance);
    
    const tickerContent = document.getElementById('tickerContent');
    tickerContent.innerHTML = '';
    
    // Duplicate for seamless scrolling
    for (let i = 0; i < 2; i++) {
        leaderboardUsers.forEach(user => {
            const userDiv = document.createElement('div');
            userDiv.className = 'ticker-user';
            
            const prevBalance = user.balance - (Math.random() - 0.5) * 100;
            const changeClass = user.balance >= prevBalance ? 'positive' : 'negative';
            
            userDiv.innerHTML = `
                <span class="ticker-user-name">${user.name}</span>
                <span class="ticker-user-balance ${changeClass}">$${user.balance.toFixed(2)}</span>
            `;
            tickerContent.appendChild(userDiv);
        });
    }
}
