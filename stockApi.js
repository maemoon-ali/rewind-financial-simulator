// Stock API integration for real stock data
// Using Yahoo Finance API (unofficial but free and reliable)

const STOCK_API = {
    // Get current stock price with today's opening price
    async getCurrentPrice(symbol) {
        try {
            // Get intraday data to calculate change since market opened today
            const today = new Date();
            const marketOpenTime = new Date(today);
            marketOpenTime.setHours(9, 30, 0, 0); // Market opens at 9:30 AM EST (6:30 AM PST)
            
            // Use 1d interval to get today's data including opening price
            const endpoints = [
                `https://query1.finance.yahoo.com/v8/finance/chart/${symbol}?interval=1m&range=1d`,
                `https://query2.finance.yahoo.com/v8/finance/chart/${symbol}?interval=1m&range=1d`,
                `https://query1.finance.yahoo.com/v8/finance/chart/${symbol}?interval=1d&range=1d`,
                `https://query1.finance.yahoo.com/v7/finance/quote?symbols=${symbol}`
            ];
            
            for (const url of endpoints) {
                try {
                    const response = await fetch(url, {
                        method: 'GET',
                        headers: {
                            'Accept': 'application/json',
                        },
                        mode: 'cors'
                    });
                    
                    if (!response.ok) {
                        continue; // Try next endpoint
                    }
                    
                    const data = await response.json();
                    
                    // Try v8 format first
                    if (data.chart && data.chart.result && data.chart.result[0]) {
                        const result = data.chart.result[0];
                        const meta = result.meta;
                        const timestamps = result.timestamp || [];
                        const closes = result.indicators?.quote?.[0]?.close || [];
                        
                        if (meta.regularMarketPrice) {
                            // Get today's opening price
                            const opens = result.indicators?.quote?.[0]?.open || [];
                            let openingPrice = meta.regularMarketOpen || meta.previousClose || meta.regularMarketPrice;
                            
                            // Try to get actual opening price from intraday data
                            if (opens.length > 0) {
                                for (let i = 0; i < opens.length; i++) {
                                    if (opens[i] != null) {
                                        openingPrice = opens[i];
                                        break;
                                    }
                                }
                            }
                            
                            const currentPrice = meta.regularMarketPrice;
                            const change = currentPrice - openingPrice;
                            const changePercent = openingPrice ? (change / openingPrice) * 100 : 0;
                            
                            return {
                                price: currentPrice,
                                previousClose: meta.regularMarketPreviousClose || openingPrice,
                                openingPrice: openingPrice,
                                change: change,
                                changePercent: changePercent,
                                volume: meta.regularMarketVolume || 0,
                                marketTime: new Date((meta.regularMarketTime || Date.now() / 1000) * 1000)
                            };
                        }
                    }
                    
                    // Try v7 format
                    if (data.quoteResponse && data.quoteResponse.result && data.quoteResponse.result[0]) {
                        const result = data.quoteResponse.result[0];
                        if (result.regularMarketPrice) {
                            // Use regularMarketOpen if available, otherwise use previous close
                            const openingPrice = result.regularMarketOpen || result.regularMarketPreviousClose || result.regularMarketPrice;
                            const change = result.regularMarketPrice - openingPrice;
                            const changePercent = openingPrice ? (change / openingPrice) * 100 : 0;
                            
                            return {
                                price: result.regularMarketPrice,
                                previousClose: result.regularMarketPreviousClose || openingPrice,
                                openingPrice: openingPrice,
                                change: change,
                                changePercent: changePercent,
                                volume: result.regularMarketVolume || 0,
                                marketTime: new Date((result.regularMarketTime || Date.now() / 1000) * 1000)
                            };
                        }
                    }
                } catch (fetchError) {
                    console.warn(`Failed to fetch from ${url}:`, fetchError);
                    continue; // Try next endpoint
                }
            }
            
            // If all endpoints fail, try with a CORS proxy as fallback
            try {
                const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(`https://query1.finance.yahoo.com/v8/finance/chart/${symbol}?interval=1d&range=1d`)}`;
                const response = await fetch(proxyUrl);
                const proxyData = await response.json();
                const data = JSON.parse(proxyData.contents);
                
                if (data.chart && data.chart.result && data.chart.result[0]) {
                    const result = data.chart.result[0];
                    const meta = result.meta;
                    
                    if (meta.regularMarketPrice) {
                        const previousClose = meta.previousClose || meta.regularMarketPrice;
                        const change = meta.regularMarketPrice - previousClose;
                        const changePercent = previousClose ? (change / previousClose) * 100 : 0;
                        
                        return {
                            price: meta.regularMarketPrice,
                            previousClose: previousClose,
                            change: change,
                            changePercent: changePercent,
                            volume: meta.regularMarketVolume || 0,
                            marketTime: new Date((meta.regularMarketTime || Date.now() / 1000) * 1000)
                        };
                    }
                }
            } catch (proxyError) {
                console.warn('Proxy fallback also failed:', proxyError);
            }
            
            throw new Error('No data available from any endpoint');
        } catch (error) {
            console.error(`Error fetching price for ${symbol}:`, error);
            return null;
        }
    },

    // Get historical stock data (3 months)
    async getHistoricalData(symbol, days = 90) {
        try {
            const response = await fetch(`https://query1.finance.yahoo.com/v8/finance/chart/${symbol}?interval=1d&range=${days}d`);
            const data = await response.json();
            if (data.chart && data.chart.result && data.chart.result[0]) {
                const result = data.chart.result[0];
                const timestamps = result.timestamp;
                const closes = result.indicators.quote[0].close;
                
                const chartData = [];
                for (let i = 0; i < timestamps.length; i++) {
                    if (closes[i] !== null) {
                        chartData.push({
                            date: new Date(timestamps[i] * 1000),
                            price: closes[i]
                        });
                    }
                }
                return chartData;
            }
            throw new Error('No historical data available');
        } catch (error) {
            console.error(`Error fetching historical data for ${symbol}:`, error);
            return [];
        }
    },

    // Get historical data up to a specific date (for Learn tab)
    async getHistoricalDataToDate(symbol, endDate) {
        try {
            // Calculate days from endDate to 3 months before
            const end = new Date(endDate);
            const start = new Date(end);
            start.setDate(start.getDate() - 90);
            
            const startTimestamp = Math.floor(start.getTime() / 1000);
            const endTimestamp = Math.floor(end.getTime() / 1000);
            
            const response = await fetch(`https://query1.finance.yahoo.com/v8/finance/chart/${symbol}?period1=${startTimestamp}&period2=${endTimestamp}&interval=1d`);
            const data = await response.json();
            if (data.chart && data.chart.result && data.chart.result[0]) {
                const result = data.chart.result[0];
                const timestamps = result.timestamp;
                const closes = result.indicators.quote[0].close;
                
                const chartData = [];
                for (let i = 0; i < timestamps.length; i++) {
                    if (closes[i] !== null && timestamps[i] * 1000 <= end.getTime()) {
                        chartData.push({
                            date: new Date(timestamps[i] * 1000),
                            price: closes[i]
                        });
                    }
                }
                return chartData;
            }
            throw new Error('No historical data available');
        } catch (error) {
            console.error(`Error fetching historical data for ${symbol}:`, error);
            return [];
        }
    },

    // Get stock price from a week ago (7 days)
    async getPriceWeekAgo(symbol) {
        try {
            const today = new Date();
            const weekAgo = new Date(today);
            weekAgo.setDate(weekAgo.getDate() - 7);
            
            const weekAgoTimestamp = Math.floor(weekAgo.getTime() / 1000);
            const todayTimestamp = Math.floor(today.getTime() / 1000);
            
            const endpoints = [
                `https://query1.finance.yahoo.com/v8/finance/chart/${symbol}?period1=${weekAgoTimestamp}&period2=${todayTimestamp}&interval=1d`,
                `https://query2.finance.yahoo.com/v8/finance/chart/${symbol}?period1=${weekAgoTimestamp}&period2=${todayTimestamp}&interval=1d`
            ];
            
            for (const url of endpoints) {
                try {
                    const response = await fetch(url, {
                        method: 'GET',
                        headers: {
                            'Accept': 'application/json',
                        },
                        mode: 'cors'
                    });
                    
                    if (!response.ok) continue;
                    
                    const data = await response.json();
                    
                    if (data.chart && data.chart.result && data.chart.result[0]) {
                        const result = data.chart.result[0];
                        const timestamps = result.timestamp || [];
                        const closes = result.indicators?.quote?.[0]?.close || [];
                        
                        // Get the first available price (closest to a week ago)
                        if (closes.length > 0 && timestamps.length > 0) {
                            for (let i = 0; i < closes.length; i++) {
                                if (closes[i] != null) {
                                    return closes[i];
                                }
                            }
                        }
                    }
                } catch (fetchError) {
                    console.warn(`Failed to fetch week-ago price from ${url}:`, fetchError);
                    continue;
                }
            }
            
            return null;
        } catch (error) {
            console.error(`Error fetching week-ago price for ${symbol}:`, error);
            return null;
        }
    },

    // Get current price with week-ago comparison for Classroom page
    async getCurrentPriceWithWeekAgo(symbol) {
        try {
            const [currentData, weekAgoPrice] = await Promise.all([
                this.getCurrentPrice(symbol),
                this.getPriceWeekAgo(symbol)
            ]);
            
            if (!currentData) return null;
            
            // If we have week-ago price, use it for percentage calculation
            if (weekAgoPrice) {
                const change = currentData.price - weekAgoPrice;
                const changePercent = weekAgoPrice ? (change / weekAgoPrice) * 100 : 0;
                
                return {
                    ...currentData,
                    weekAgoPrice: weekAgoPrice,
                    change: change,
                    changePercent: changePercent
                };
            }
            
            // Fallback to current data if week-ago not available
            return currentData;
        } catch (error) {
            console.error(`Error fetching price with week-ago for ${symbol}:`, error);
            return null;
        }
    },

    // Get multiple stock prices at once
    async getMultiplePrices(symbols) {
        const prices = {};
        const promises = symbols.map(async (symbol) => {
            const data = await this.getCurrentPrice(symbol);
            if (data) {
                prices[symbol] = data;
            }
        });
        await Promise.all(promises);
        return prices;
    },

    // Get multiple stock prices with week-ago comparison for Classroom
    async getMultiplePricesWithWeekAgo(symbols) {
        const prices = {};
        const promises = symbols.map(async (symbol) => {
            const data = await this.getCurrentPriceWithWeekAgo(symbol);
            if (data) {
                prices[symbol] = data;
            }
        });
        await Promise.all(promises);
        return prices;
    },

    // Popular stocks list
    getPopularStocks() {
        return [
            'AAPL', 'MSFT', 'GOOGL', 'AMZN', 'TSLA', 'META', 'NVDA', 'JPM', 'V', 'JNJ',
            'WMT', 'PG', 'MA', 'UNH', 'HD', 'DIS', 'BAC', 'ADBE', 'NFLX', 'CRM',
            'PYPL', 'INTC', 'CMCSA', 'PEP', 'T', 'COST', 'ABBV', 'AVGO', 'CSCO', 'NKE',
            'MRK', 'TMO', 'ACN', 'QCOM', 'DHR', 'VZ', 'LIN', 'NEE', 'BMY', 'HON'
        ];
    }
};

// Extract stock symbol from stock name (e.g., "Apple (AAPL)" -> "AAPL")
function extractSymbol(stockName) {
    const match = stockName.match(/\(([A-Z]+)\)/);
    return match ? match[1] : stockName.split(' ')[0];
}
