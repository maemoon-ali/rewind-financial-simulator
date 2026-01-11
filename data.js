// Historical financial period data
// Each period contains 25 days with multiple stock options per day

// Helper function to generate market data for charts
function generateMarketData(basePrice, days, trend) {
    const data = [];
    let currentPrice = basePrice;
    for (let i = 0; i < days; i++) {
        const change = (Math.random() - 0.5) * 0.05 + trend;
        currentPrice = currentPrice * (1 + change);
        data.push(Math.max(currentPrice, basePrice * 0.3)); // Floor at 30% of base
    }
    return data;
}

const financialPeriods = {
    blackmonday: {
        name: "Black Monday (1987)",
        startDate: "October 12, 1987",
        marketIndex: "Dow Jones",
        baseIndex: 2500,
        scenarios: [
            {
                date: "October 12, 1987",
                day: 1,
                headline: "STOCK MARKET HITS RECORD HIGH AMID OPTIMISM",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 2546.72, hint: "The market is at an all-time high. Some analysts warn of overvaluation, but optimism remains strong.", actualChange: -0.22 },
                    { name: "IBM (IBM)", price: 134.50, hint: "IBM is a blue-chip stock, but tech stocks may be overvalued.", actualChange: -0.18 },
                    { name: "General Electric (GE)", price: 58.25, hint: "GE is a diversified industrial, relatively safer than pure tech plays.", actualChange: -0.15 }
                ]
            },
            {
                date: "October 13, 1987",
                day: 2,
                headline: "FED CONSIDERS INTEREST RATE HIKES AS INFLATION CONCERNS MOUNT",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 2498.50, hint: "Interest rate concerns are weighing on markets. This could signal trouble ahead.", actualChange: -0.08 },
                    { name: "Bank of America (BAC)", price: 12.75, hint: "Banks are sensitive to interest rate changes. Higher rates could hurt profits.", actualChange: -0.12 },
                    { name: "Exxon (XOM)", price: 42.30, hint: "Energy stocks may be more resilient to rate changes.", actualChange: -0.10 }
                ]
            },
            {
                date: "October 14, 1987",
                day: 3,
                headline: "MARKET DROPS 3.5% AS PROGRAM TRADING ACCELERATES",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 2412.70, hint: "Program trading is amplifying declines. This could lead to a cascade effect.", actualChange: -0.12 },
                    { name: "AT&T (T)", price: 28.50, hint: "Telecom stocks are falling with the broader market.", actualChange: -0.15 },
                    { name: "Coca-Cola (KO)", price: 38.75, hint: "Consumer staples may be more defensive in volatile markets.", actualChange: -0.08 }
                ]
            },
            {
                date: "October 15, 1987",
                day: 4,
                headline: "MARKET VOLATILITY SPIKES AS INVESTORS GROW NERVOUS",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 2350.20, hint: "Volatility is increasing. This often precedes major market moves.", actualChange: -0.10 },
                    { name: "Procter & Gamble (PG)", price: 82.40, hint: "Defensive stocks may hold up better in uncertain times.", actualChange: -0.06 },
                    { name: "Merck (MRK)", price: 195.50, hint: "Pharmaceutical stocks are typically defensive.", actualChange: -0.09 }
                ]
            },
            {
                date: "October 16, 1987",
                day: 5,
                headline: "FRIDAY SELL-OFF: MARKET PLUNGES 4.6% IN HEAVY TRADING",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 2242.74, hint: "The sell-off is accelerating. Weekend uncertainty could lead to Monday panic.", actualChange: -0.22 },
                    { name: "Walmart (WMT)", price: 25.80, hint: "Retail stocks are falling, but Walmart's fundamentals remain strong.", actualChange: -0.18 },
                    { name: "Boeing (BA)", price: 48.20, hint: "Aerospace stocks are sensitive to economic concerns.", actualChange: -0.20 }
                ]
            },
            {
                date: "October 19, 1987",
                day: 6,
                headline: "BLACK MONDAY: STOCK MARKET CRASHES 22.6% IN SINGLE DAY",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 1738.74, hint: "This is a historic crash. Panic selling is overwhelming. However, crashes often create buying opportunities for patient investors.", actualChange: 0.05 },
                    { name: "IBM (IBM)", price: 102.50, hint: "Quality companies like IBM may recover, but uncertainty is extreme.", actualChange: 0.08 },
                    { name: "General Electric (GE)", price: 45.20, hint: "GE's diversification may help it recover faster than pure tech plays.", actualChange: 0.12 }
                ]
            },
            {
                date: "October 20, 1987",
                day: 7,
                headline: "MARKET REBOUNDS 5.9% AS FED PLEDGES LIQUIDITY SUPPORT",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 1841.01, hint: "The Fed's intervention is stabilizing markets. Recovery may be underway.", actualChange: 0.10 },
                    { name: "JPMorgan (JPM)", price: 28.50, hint: "Banks benefit from Fed support and increased trading volume.", actualChange: 0.15 },
                    { name: "Exxon (XOM)", price: 38.50, hint: "Energy stocks are rebounding with the broader market.", actualChange: 0.12 }
                ]
            },
            {
                date: "October 21, 1987",
                day: 8,
                headline: "VOLATILITY CONTINUES AS INVESTORS ASSESS DAMAGE",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 1950.42, hint: "Markets are stabilizing but remain volatile. Recovery may take time.", actualChange: 0.06 },
                    { name: "AT&T (T)", price: 24.20, hint: "Telecom stocks are recovering slowly.", actualChange: 0.08 },
                    { name: "Coca-Cola (KO)", price: 35.60, hint: "Consumer staples are showing resilience.", actualChange: 0.10 }
                ]
            },
            {
                date: "October 22, 1987",
                day: 9,
                headline: "MARKET GAINS 3.5% AS CONFIDENCE RETURNS",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 2018.61, hint: "Confidence is returning. The worst may be over.", actualChange: 0.08 },
                    { name: "Procter & Gamble (PG)", price: 77.50, hint: "Defensive stocks held up well and are now participating in recovery.", actualChange: 0.12 },
                    { name: "Merck (MRK)", price: 178.00, hint: "Pharmaceutical stocks are recovering steadily.", actualChange: 0.10 }
                ]
            },
            {
                date: "October 23, 1987",
                day: 10,
                headline: "ANALYSTS DEBATE WHETHER CRASH WAS CORRECTION OR BEAR MARKET",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 2078.10, hint: "The debate continues. If it's just a correction, recovery should continue.", actualChange: 0.05 },
                    { name: "Walmart (WMT)", price: 21.15, hint: "Retail stocks are recovering as consumer confidence returns.", actualChange: 0.10 },
                    { name: "Boeing (BA)", price: 38.56, hint: "Aerospace stocks are rebounding but remain volatile.", actualChange: 0.08 },
                    { name: "Johnson & Johnson (JNJ)", price: 45.30, hint: "Healthcare stocks are typically stable during market volatility.", actualChange: 0.06 },
                    { name: "McDonald's (MCD)", price: 12.50, hint: "Consumer discretionary may recover as markets stabilize.", actualChange: 0.08 }
                ]
            },
            {
                date: "October 26, 1987",
                day: 11,
                headline: "MARKET CONTINUES RECOVERY AS VOLATILITY SUBSIDES",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 2181.50, hint: "Recovery is continuing. Markets are finding their footing.", actualChange: 0.04 },
                    { name: "Exxon (XOM)", price: 40.20, hint: "Energy stocks are stabilizing with the broader market.", actualChange: 0.05 },
                    { name: "AT&T (T)", price: 25.80, hint: "Telecom stocks are recovering steadily.", actualChange: 0.06 },
                    { name: "General Electric (GE)", price: 48.50, hint: "Diversified industrials are showing strength.", actualChange: 0.07 },
                    { name: "Coca-Cola (KO)", price: 36.80, hint: "Consumer staples continue to show resilience.", actualChange: 0.05 }
                ]
            },
            {
                date: "October 27, 1987",
                day: 12,
                headline: "FED REASSURES MARKETS WITH CONTINUED LIQUIDITY SUPPORT",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 2268.76, hint: "Fed support is providing confidence. Markets are responding positively.", actualChange: 0.06 },
                    { name: "JPMorgan (JPM)", price: 30.20, hint: "Banks are benefiting from Fed support and increased trading.", actualChange: 0.08 },
                    { name: "IBM (IBM)", price: 110.50, hint: "Tech stocks are recovering as confidence returns.", actualChange: 0.07 },
                    { name: "Procter & Gamble (PG)", price: 80.20, hint: "Defensive stocks are maintaining their value.", actualChange: 0.04 },
                    { name: "Merck (MRK)", price: 180.00, hint: "Pharmaceutical stocks are stable and recovering.", actualChange: 0.05 }
                ]
            },
            {
                date: "October 28, 1987",
                day: 13,
                headline: "INVESTORS RETURN TO MARKET AS FEAR SUBSIDES",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 2404.88, hint: "Investor confidence is returning. The worst appears to be over.", actualChange: 0.05 },
                    { name: "Walmart (WMT)", price: 22.50, hint: "Retail stocks are gaining as consumers return to normal spending.", actualChange: 0.07 },
                    { name: "Boeing (BA)", price: 40.20, hint: "Aerospace is recovering as economic concerns ease.", actualChange: 0.06 },
                    { name: "Bank of America (BAC)", price: 13.20, hint: "Banks are stabilizing with Fed support.", actualChange: 0.05 },
                    { name: "Exxon (XOM)", price: 42.20, hint: "Energy stocks are benefiting from market recovery.", actualChange: 0.06 }
                ]
            },
            {
                date: "October 29, 1987",
                day: 14,
                headline: "MARKET GAINS 2.8% AS RECOVERY ACCELERATES",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 2472.20, hint: "Recovery is accelerating. Markets are regaining lost ground.", actualChange: 0.05 },
                    { name: "General Electric (GE)", price: 50.80, hint: "Diversified companies are leading the recovery.", actualChange: 0.06 },
                    { name: "Coca-Cola (KO)", price: 38.50, hint: "Consumer staples continue to perform well.", actualChange: 0.04 },
                    { name: "AT&T (T)", price: 27.20, hint: "Telecom stocks are participating in the rally.", actualChange: 0.05 },
                    { name: "Johnson & Johnson (JNJ)", price: 47.20, hint: "Healthcare stocks are stable and growing.", actualChange: 0.05 }
                ]
            },
            {
                date: "October 30, 1987",
                day: 15,
                headline: "ANALYSTS UPGRADE MARKET OUTLOOK AS STABILITY RETURNS",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 2595.81, hint: "Analysts are becoming more optimistic. The crash may have been a correction after all.", actualChange: 0.04 },
                    { name: "IBM (IBM)", price: 115.20, hint: "Tech stocks are recovering as the sector stabilizes.", actualChange: 0.05 },
                    { name: "Procter & Gamble (PG)", price: 82.50, hint: "Defensive stocks are maintaining gains.", actualChange: 0.03 },
                    { name: "Merck (MRK)", price: 185.00, hint: "Pharmaceutical stocks continue to show strength.", actualChange: 0.04 },
                    { name: "McDonald's (MCD)", price: 13.20, hint: "Consumer discretionary is recovering.", actualChange: 0.05 }
                ]
            },
            {
                date: "November 2, 1987",
                day: 16,
                headline: "MARKET APPROACHES PRE-CRASH LEVELS AS MOMENTUM BUILDS",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 2700.00, hint: "Markets are approaching pre-crash levels. Recovery is strong.", actualChange: 0.04 },
                    { name: "JPMorgan (JPM)", price: 32.50, hint: "Banks are benefiting from the recovery and Fed support.", actualChange: 0.05 },
                    { name: "Exxon (XOM)", price: 44.00, hint: "Energy stocks are rallying with the broader market.", actualChange: 0.05 },
                    { name: "Walmart (WMT)", price: 23.50, hint: "Retail stocks are gaining momentum.", actualChange: 0.06 },
                    { name: "Boeing (BA)", price: 42.00, hint: "Aerospace is recovering as economic outlook improves.", actualChange: 0.05 }
                ]
            },
            {
                date: "November 3, 1987",
                day: 17,
                headline: "ECONOMIC DATA SHOWS RESILIENCE DESPITE MARKET TURMOIL",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 2808.00, hint: "Strong economic data is supporting the recovery. Fundamentals remain solid.", actualChange: 0.05 },
                    { name: "General Electric (GE)", price: 52.50, hint: "Industrial stocks are benefiting from strong economic data.", actualChange: 0.05 },
                    { name: "Coca-Cola (KO)", price: 39.80, hint: "Consumer staples continue to show strength.", actualChange: 0.04 },
                    { name: "AT&T (T)", price: 28.20, hint: "Telecom stocks are stable and growing.", actualChange: 0.04 },
                    { name: "Bank of America (BAC)", price: 13.80, hint: "Banks are recovering as economic data improves.", actualChange: 0.05 }
                ]
            },
            {
                date: "November 4, 1987",
                day: 18,
                headline: "VOLATILITY RETURNS TO NORMAL LEVELS AS MARKETS STABILIZE",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 2948.40, hint: "Volatility is normalizing. Markets are finding equilibrium.", actualChange: 0.03 },
                    { name: "IBM (IBM)", price: 118.50, hint: "Tech stocks are stabilizing as volatility decreases.", actualChange: 0.04 },
                    { name: "Procter & Gamble (PG)", price: 84.00, hint: "Defensive stocks are maintaining steady gains.", actualChange: 0.03 },
                    { name: "Merck (MRK)", price: 188.00, hint: "Pharmaceutical stocks are stable.", actualChange: 0.03 },
                    { name: "Johnson & Johnson (JNJ)", price: 48.50, hint: "Healthcare stocks continue to perform well.", actualChange: 0.04 }
                ]
            },
            {
                date: "November 5, 1987",
                day: 19,
                headline: "MARKET CLOSES ABOVE 3,000 AS RECOVERY CONTINUES",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 3036.85, hint: "Breaking 3,000 is psychologically important. Recovery momentum is strong.", actualChange: 0.04 },
                    { name: "JPMorgan (JPM)", price: 33.80, hint: "Banks are leading the recovery.", actualChange: 0.05 },
                    { name: "Exxon (XOM)", price: 45.50, hint: "Energy stocks are participating in the rally.", actualChange: 0.04 },
                    { name: "Walmart (WMT)", price: 24.50, hint: "Retail stocks are gaining as consumer confidence returns.", actualChange: 0.05 },
                    { name: "McDonald's (MCD)", price: 13.80, hint: "Consumer discretionary is recovering.", actualChange: 0.05 }
                ]
            },
            {
                date: "November 6, 1987",
                day: 20,
                headline: "INVESTORS CONFIDENCE RESTORED AS MARKET RECOVERY SOLIDIFIES",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 3158.32, hint: "Investor confidence is fully restored. The crash is behind us.", actualChange: 0.03 },
                    { name: "General Electric (GE)", price: 54.20, hint: "Diversified industrials are showing strong recovery.", actualChange: 0.04 },
                    { name: "Coca-Cola (KO)", price: 41.00, hint: "Consumer staples continue to be reliable performers.", actualChange: 0.04 },
                    { name: "AT&T (T)", price: 29.20, hint: "Telecom stocks are stable and growing.", actualChange: 0.04 },
                    { name: "Boeing (BA)", price: 44.00, hint: "Aerospace is recovering as economic outlook brightens.", actualChange: 0.04 }
                ]
            },
            {
                date: "November 9, 1987",
                day: 21,
                headline: "MARKET GAINS CONTINUE AS FUNDAMENTALS REMAIN STRONG",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 3253.07, hint: "Fundamentals remain strong. The recovery is sustainable.", actualChange: 0.03 },
                    { name: "IBM (IBM)", price: 121.00, hint: "Tech stocks are recovering as sector fundamentals improve.", actualChange: 0.04 },
                    { name: "Procter & Gamble (PG)", price: 85.50, hint: "Defensive stocks maintain steady growth.", actualChange: 0.03 },
                    { name: "Merck (MRK)", price: 190.00, hint: "Pharmaceutical stocks continue to show strength.", actualChange: 0.03 },
                    { name: "Bank of America (BAC)", price: 14.50, hint: "Banks are benefiting from the sustained recovery.", actualChange: 0.04 }
                ]
            },
            {
                date: "November 10, 1987",
                day: 22,
                headline: "MARKET APPROACHES PRE-CRASH PEAK AS MOMENTUM BUILDS",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 3350.66, hint: "Approaching the pre-crash peak. Full recovery may be near.", actualChange: 0.03 },
                    { name: "JPMorgan (JPM)", price: 35.00, hint: "Banks are at the forefront of the recovery.", actualChange: 0.04 },
                    { name: "Exxon (XOM)", price: 47.00, hint: "Energy stocks are rallying with market momentum.", actualChange: 0.04 },
                    { name: "Walmart (WMT)", price: 25.50, hint: "Retail stocks are gaining as recovery continues.", actualChange: 0.04 },
                    { name: "Johnson & Johnson (JNJ)", price: 49.50, hint: "Healthcare stocks remain stable performers.", actualChange: 0.03 }
                ]
            },
            {
                date: "November 11, 1987",
                day: 23,
                headline: "MARKET SURPASSES PRE-CRASH HIGH AS RECOVERY COMPLETES",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 3451.18, hint: "Surpassing the pre-crash high. The recovery is complete.", actualChange: 0.03 },
                    { name: "General Electric (GE)", price: 56.00, hint: "Diversified companies are leading the full recovery.", actualChange: 0.04 },
                    { name: "Coca-Cola (KO)", price: 42.50, hint: "Consumer staples have proven their resilience.", actualChange: 0.04 },
                    { name: "AT&T (T)", price: 30.00, hint: "Telecom stocks are at new highs.", actualChange: 0.04 },
                    { name: "McDonald's (MCD)", price: 14.50, hint: "Consumer discretionary has fully recovered.", actualChange: 0.04 }
                ]
            },
            {
                date: "November 12, 1987",
                day: 24,
                headline: "MARKET SETS NEW RECORD HIGH AS CONFIDENCE REIGNS",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 3554.72, hint: "New record high. The crash is a distant memory.", actualChange: 0.03 },
                    { name: "IBM (IBM)", price: 124.00, hint: "Tech stocks are at new highs as sector recovers.", actualChange: 0.04 },
                    { name: "Procter & Gamble (PG)", price: 87.00, hint: "Defensive stocks continue steady growth.", actualChange: 0.03 },
                    { name: "Merck (MRK)", price: 192.00, hint: "Pharmaceutical stocks are strong performers.", actualChange: 0.03 },
                    { name: "Boeing (BA)", price: 46.00, hint: "Aerospace is benefiting from the strong recovery.", actualChange: 0.04 }
                ]
            },
            {
                date: "November 13, 1987",
                day: 25,
                headline: "BLACK MONDAY RECOVERY COMPLETE - MARKET UP 40% FROM LOW",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 3661.36, hint: "Recovery is complete. Markets have fully recovered from Black Monday.", actualChange: 0.02 },
                    { name: "JPMorgan (JPM)", price: 36.20, hint: "Banks have led the recovery and are at new highs.", actualChange: 0.03 },
                    { name: "Exxon (XOM)", price: 48.50, hint: "Energy stocks have fully recovered and are growing.", actualChange: 0.03 },
                    { name: "Walmart (WMT)", price: 26.50, hint: "Retail stocks have recovered and are growing.", actualChange: 0.03 },
                    { name: "Bank of America (BAC)", price: 15.20, hint: "Banks have recovered from the crash and are strong.", actualChange: 0.03 }
                ]
            }
        ]
    },
    japan: {
        name: "Japanese Asset Bubble (1990)",
        startDate: "December 29, 1989",
        marketIndex: "Nikkei 225",
        baseIndex: 38915,
        scenarios: [
            {
                date: "December 29, 1989",
                day: 1,
                headline: "NIKKEI HITS RECORD 38,915 AS JAPANESE ECONOMY BOOMS",
                newspaper: "THE JAPAN TIMES",
                stocks: [
                    { name: "Nikkei 225", price: 38915.87, hint: "The Japanese market is at an all-time high. Property and stock prices have soared for years. This may be unsustainable.", actualChange: -0.15 },
                    { name: "Sony (SNE)", price: 12450, hint: "Japanese tech stocks have been major beneficiaries of the bubble.", actualChange: -0.20 },
                    { name: "Toyota (TM)", price: 2850, hint: "Japanese automakers are trading at extremely high valuations.", actualChange: -0.18 }
                ]
            },
            {
                date: "January 2, 1990",
                day: 2,
                headline: "BANK OF JAPAN RAISES INTEREST RATES TO COOL ECONOMY",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Nikkei 225", price: 38000.50, hint: "Rate hikes are designed to cool the economy. This could burst the bubble.", actualChange: -0.12 },
                    { name: "Mitsubishi Bank", price: 1850, hint: "Japanese banks are heavily exposed to real estate. Rate hikes could hurt.", actualChange: -0.25 },
                    { name: "Honda (HMC)", price: 3200, hint: "Automakers may be more resilient than financials.", actualChange: -0.15 }
                ]
            },
            {
                date: "January 8, 1990",
                day: 3,
                headline: "PROPERTY PRICES BEGIN TO FALL IN TOKYO",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Nikkei 225", price: 36000.20, hint: "Property price declines could trigger a broader collapse.", actualChange: -0.10 },
                    { name: "Mitsui Real Estate", price: 4500, hint: "Real estate companies are directly exposed to property declines.", actualChange: -0.30 },
                    { name: "Nintendo", price: 12500, hint: "Consumer companies may be less affected by property declines.", actualChange: -0.12 }
                ]
            },
            {
                date: "January 15, 1990",
                day: 4,
                headline: "NIKKEI FALLS 5% AS INVESTORS FLEE JAPANESE ASSETS",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Nikkei 225", price: 34200.18, hint: "The exodus is accelerating. The bubble is clearly deflating.", actualChange: -0.18 },
                    { name: "Sony (SNE)", price: 9960, hint: "Tech stocks are falling hard as the bubble deflates.", actualChange: -0.22 },
                    { name: "Canon", price: 2850, hint: "Export-oriented companies may fare better than domestic-focused ones.", actualChange: -0.15 }
                ]
            },
            {
                date: "January 22, 1990",
                day: 5,
                headline: "JAPANESE BANKS FACE MOUNTING BAD LOAN CONCERNS",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Nikkei 225", price: 32000.50, hint: "Banking concerns are spreading. The financial system may be at risk.", actualChange: -0.12 },
                    { name: "Mitsubishi Bank", price: 1387.50, hint: "Banks are most exposed to the collapsing property market.", actualChange: -0.28 },
                    { name: "Panasonic", price: 1850, hint: "Consumer electronics may be more resilient.", actualChange: -0.10 }
                ]
            },
            {
                date: "January 29, 1990",
                day: 6,
                headline: "NIKKEI PLUNGES BELOW 30,000 AS CRISIS DEEPENS",
                newspaper: "THE JAPAN TIMES",
                stocks: [
                    { name: "Nikkei 225", price: 28160.47, hint: "The market has lost over 25% from its peak. The bubble has clearly burst.", actualChange: -0.15 },
                    { name: "Toyota (TM)", price: 2337, hint: "Even strong companies like Toyota are being dragged down.", actualChange: -0.18 },
                    { name: "SoftBank", price: 8500, hint: "Newer companies may be more vulnerable.", actualChange: -0.25 }
                ]
            },
            {
                date: "February 5, 1990",
                day: 7,
                headline: "GOVERNMENT ANNOUNCES STIMULUS PACKAGE TO SUPPORT ECONOMY",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Nikkei 225", price: 23936.40, hint: "Government intervention may help, but the damage is already severe.", actualChange: 0.05 },
                    { name: "Honda (HMC)", price: 2720, hint: "Stimulus could help automakers, but recovery may be slow.", actualChange: 0.08 },
                    { name: "Sony (SNE)", price: 7968, hint: "Tech stocks may benefit from stimulus, but valuations remain high.", actualChange: 0.06 }
                ]
            },
            {
                date: "February 12, 1990",
                day: 8,
                headline: "MARKET STABILIZES BUT ECONOMIC OUTLOOK REMAINS GLOOMY",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Nikkei 225", price: 25133.22, hint: "Stabilization is positive, but the economic damage will take years to repair.", actualChange: 0.03 },
                    { name: "Nintendo", price: 11000, hint: "Consumer companies with strong products may recover faster.", actualChange: 0.10 },
                    { name: "Canon", price: 2422.50, hint: "Export companies may benefit from a weaker yen.", actualChange: 0.08 }
                ]
            },
            {
                date: "February 19, 1990",
                day: 9,
                headline: "YEN WEAKENS AS JAPANESE ASSETS LOSE APPEAL",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Nikkei 225", price: 25887.22, hint: "A weaker yen helps exporters but reflects loss of confidence.", actualChange: 0.04 },
                    { name: "Toyota (TM)", price: 1916.34, hint: "A weaker yen directly benefits Toyota's exports.", actualChange: 0.12 },
                    { name: "Panasonic", price: 1665, hint: "Export-oriented electronics companies benefit from currency moves.", actualChange: 0.10 }
                ]
            },
            {
                date: "February 26, 1990",
                day: 10,
                headline: "ANALYSTS PREDICT 'LOST DECADE' FOR JAPANESE ECONOMY",
                newspaper: "THE JAPAN TIMES",
                stocks: [
                    { name: "Nikkei 225", price: 26922.55, hint: "The 'Lost Decade' prediction suggests a long, slow recovery ahead.", actualChange: -0.02 },
                    { name: "Mitsubishi Bank", price: 1040.63, hint: "Banks face years of bad loans. Recovery will be very slow.", actualChange: -0.05 },
                    { name: "SoftBank", price: 6375, hint: "Newer companies may struggle in a prolonged downturn.", actualChange: -0.08 },
                    { name: "Toyota (TM)", price: 1878.00, hint: "Export companies may benefit from currency weakness.", actualChange: 0.05 },
                    { name: "Sony (SNE)", price: 6216.00, hint: "Tech companies face uncertain future in the downturn.", actualChange: -0.10 }
                ]
            },
            {
                date: "March 5, 1990",
                day: 11,
                headline: "NIKKEI CONTINUES DECLINE AS PROPERTY VALUES PLUMMET",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Nikkei 225", price: 26384.10, hint: "Property declines are accelerating the market fall.", actualChange: -0.08 },
                    { name: "Mitsui Real Estate", price: 3150.00, hint: "Real estate companies are in freefall.", actualChange: -0.25 },
                    { name: "Mitsubishi Bank", price: 988.60, hint: "Banks are most exposed to the property collapse.", actualChange: -0.10 },
                    { name: "Honda (HMC)", price: 2720.00, hint: "Automakers may be more resilient than financials.", actualChange: -0.05 },
                    { name: "Canon", price: 2050.00, hint: "Export companies may fare better.", actualChange: -0.08 }
                ]
            },
            {
                date: "March 12, 1990",
                day: 12,
                headline: "JAPANESE BANKS REPORT MASSIVE BAD LOAN EXPOSURE",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Nikkei 225", price: 24273.37, hint: "Bad loan revelations are crushing bank stocks.", actualChange: -0.12 },
                    { name: "Mitsubishi Bank", price: 889.74, hint: "Banks face years of write-offs and losses.", actualChange: -0.15 },
                    { name: "Mitsui Bank", price: 1250.00, hint: "All major banks are exposed to the crisis.", actualChange: -0.18 },
                    { name: "Nintendo", price: 9900.00, hint: "Consumer companies may be less affected.", actualChange: -0.05 },
                    { name: "Panasonic", price: 1498.50, hint: "Electronics companies are struggling.", actualChange: -0.10 }
                ]
            },
            {
                date: "March 19, 1990",
                day: 13,
                headline: "GOVERNMENT INTERVENTION FAILS TO STEM MARKET DECLINE",
                newspaper: "THE JAPAN TIMES",
                stocks: [
                    { name: "Nikkei 225", price: 21360.57, hint: "Government efforts are insufficient. The decline continues.", actualChange: -0.10 },
                    { name: "Sony (SNE)", price: 5594.40, hint: "Tech stocks are in a severe downturn.", actualChange: -0.12 },
                    { name: "Toyota (TM)", price: 1538.52, hint: "Even strong exporters are being hit.", actualChange: -0.08 },
                    { name: "SoftBank", price: 5737.50, hint: "Newer companies are most vulnerable.", actualChange: -0.15 },
                    { name: "Canon", price: 1845.00, hint: "Export companies are struggling.", actualChange: -0.10 }
                ]
            },
            {
                date: "March 26, 1990",
                day: 14,
                headline: "NIKKEI FALLS BELOW 20,000 AS CRISIS DEEPENS",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Nikkei 225", price: 19224.51, hint: "Breaking 20,000 is psychologically devastating. The crisis is severe.", actualChange: -0.08 },
                    { name: "Mitsubishi Bank", price: 800.77, hint: "Banks are at crisis levels.", actualChange: -0.12 },
                    { name: "Mitsui Real Estate", price: 2205.00, hint: "Real estate has collapsed completely.", actualChange: -0.20 },
                    { name: "Honda (HMC)", price: 2584.00, hint: "Automakers are holding up better than financials.", actualChange: -0.05 },
                    { name: "Nintendo", price: 9405.00, hint: "Consumer companies with strong products may survive.", actualChange: -0.05 }
                ]
            },
            {
                date: "April 2, 1990",
                day: 15,
                headline: "YEN WEAKENS FURTHER AS FOREIGN INVESTORS FLEE",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Nikkei 225", price: 17686.55, hint: "Foreign capital flight is accelerating the decline.", actualChange: -0.10 },
                    { name: "Toyota (TM)", price: 1384.67, hint: "A weaker yen helps exporters but reflects crisis.", actualChange: 0.05 },
                    { name: "Sony (SNE)", price: 5034.96, hint: "Tech stocks continue to fall despite currency help.", actualChange: -0.08 },
                    { name: "Panasonic", price: 1348.65, hint: "Electronics companies are struggling.", actualChange: -0.10 },
                    { name: "Canon", price: 1660.50, hint: "Export companies may benefit from currency but face headwinds.", actualChange: -0.05 }
                ]
            },
            {
                date: "April 9, 1990",
                day: 16,
                headline: "BANK OF JAPAN CUTS RATES IN DESPERATE BID TO STIMULATE",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Nikkei 225", price: 15917.90, hint: "Rate cuts may help, but the damage is already severe.", actualChange: 0.03 },
                    { name: "Mitsubishi Bank", price: 720.69, hint: "Lower rates may help banks but won't solve bad loans.", actualChange: 0.05 },
                    { name: "Honda (HMC)", price: 2454.80, hint: "Lower rates could help automakers.", actualChange: 0.08 },
                    { name: "Nintendo", price: 8934.75, hint: "Consumer companies may benefit from stimulus.", actualChange: 0.06 },
                    { name: "SoftBank", price: 5163.75, hint: "Newer companies may struggle even with rate cuts.", actualChange: -0.05 }
                ]
            },
            {
                date: "April 16, 1990",
                day: 17,
                headline: "MARKET STABILIZES SLIGHTLY AS INTERVENTION TAKES HOLD",
                newspaper: "THE JAPAN TIMES",
                stocks: [
                    { name: "Nikkei 225", price: 16395.44, hint: "Stabilization is a positive sign, but recovery will be slow.", actualChange: 0.02 },
                    { name: "Sony (SNE)", price: 5135.66, hint: "Tech stocks are stabilizing but remain weak.", actualChange: 0.02 },
                    { name: "Toyota (TM)", price: 1412.36, hint: "Exporters are benefiting from currency and rate cuts.", actualChange: 0.08 },
                    { name: "Canon", price: 1693.71, hint: "Export companies are showing resilience.", actualChange: 0.06 },
                    { name: "Panasonic", price: 1375.62, hint: "Electronics companies are stabilizing.", actualChange: 0.04 }
                ]
            },
            {
                date: "April 23, 1990",
                day: 18,
                headline: "ECONOMIC DATA CONFIRMS SEVERITY OF JAPANESE RECESSION",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Nikkei 225", price: 16067.53, hint: "Poor economic data confirms the severity of the crisis.", actualChange: -0.02 },
                    { name: "Mitsubishi Bank", price: 706.28, hint: "Banks face a long road to recovery.", actualChange: -0.03 },
                    { name: "Mitsui Real Estate", price: 1764.00, hint: "Real estate remains in crisis.", actualChange: -0.05 },
                    { name: "Honda (HMC)", price: 2405.70, hint: "Automakers are holding up relatively well.", actualChange: 0.02 },
                    { name: "Nintendo", price: 8756.06, hint: "Consumer companies with strong brands may survive.", actualChange: 0.03 }
                ]
            },
            {
                date: "April 30, 1990",
                day: 19,
                headline: "NIKKEI HITS NEW LOW AS CONFIDENCE EVAPORATES",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Nikkei 225", price: 15746.18, hint: "New lows suggest the crisis is far from over.", actualChange: -0.05 },
                    { name: "Sony (SNE)", price: 5032.95, hint: "Tech stocks are at new lows.", actualChange: -0.06 },
                    { name: "SoftBank", price: 4647.38, hint: "Newer companies are most vulnerable.", actualChange: -0.10 },
                    { name: "Toyota (TM)", price: 1341.74, hint: "Even strong exporters are struggling.", actualChange: -0.05 },
                    { name: "Canon", price: 1608.02, hint: "Export companies face continued headwinds.", actualChange: -0.05 }
                ]
            },
            {
                date: "May 7, 1990",
                day: 20,
                headline: "GOVERNMENT ANNOUNCES MASSIVE STIMULUS PACKAGE",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Nikkei 225", price: 14958.87, hint: "Massive stimulus may help, but structural problems remain.", actualChange: 0.05 },
                    { name: "Mitsubishi Bank", price: 670.97, hint: "Stimulus may help banks but won't solve bad loans.", actualChange: 0.08 },
                    { name: "Honda (HMC)", price: 2357.59, hint: "Stimulus could help automakers and exporters.", actualChange: 0.10 },
                    { name: "Nintendo", price: 8580.94, hint: "Consumer companies may benefit from stimulus.", actualChange: 0.08 },
                    { name: "Panasonic", price: 1320.60, hint: "Electronics companies may see some benefit.", actualChange: 0.06 }
                ]
            },
            {
                date: "May 14, 1990",
                day: 21,
                headline: "MARKET RESPONDS POSITIVELY TO STIMULUS MEASURES",
                newspaper: "THE JAPAN TIMES",
                stocks: [
                    { name: "Nikkei 225", price: 15706.81, hint: "Positive response to stimulus is encouraging.", actualChange: 0.04 },
                    { name: "Sony (SNE)", price: 5234.27, hint: "Tech stocks are responding to stimulus.", actualChange: 0.06 },
                    { name: "Toyota (TM)", price: 1408.83, hint: "Exporters are benefiting from stimulus and currency.", actualChange: 0.08 },
                    { name: "Canon", price: 1688.42, hint: "Export companies are showing improvement.", actualChange: 0.07 },
                    { name: "Mitsubishi Bank", price: 724.65, hint: "Banks are responding to stimulus measures.", actualChange: 0.05 }
                ]
            },
            {
                date: "May 21, 1990",
                day: 22,
                headline: "ANALYSTS WARN RECOVERY WILL BE LONG AND PAINFUL",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Nikkei 225", price: 15435.27, hint: "Recovery will take years. The 'Lost Decade' has begun.", actualChange: -0.02 },
                    { name: "Mitsui Real Estate", price: 1411.20, hint: "Real estate will take decades to recover.", actualChange: -0.05 },
                    { name: "Mitsubishi Bank", price: 687.62, hint: "Banks face years of restructuring.", actualChange: -0.03 },
                    { name: "Honda (HMC)", price: 2310.44, hint: "Automakers may recover faster than financials.", actualChange: 0.02 },
                    { name: "Nintendo", price: 8409.32, hint: "Consumer companies with strong products may fare better.", actualChange: 0.02 }
                ]
            },
            {
                date: "May 28, 1990",
                day: 23,
                headline: "MARKET VOLATILITY PERSISTS AS UNCERTAINTY REMAINS",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Nikkei 225", price: 15126.57, hint: "Volatility persists. Markets remain uncertain.", actualChange: -0.02 },
                    { name: "Sony (SNE)", price: 5129.58, hint: "Tech stocks remain volatile and uncertain.", actualChange: -0.02 },
                    { name: "SoftBank", price: 4182.64, hint: "Newer companies face the most uncertainty.", actualChange: -0.10 },
                    { name: "Toyota (TM)", price: 1380.66, hint: "Exporters are more stable but still volatile.", actualChange: -0.02 },
                    { name: "Canon", price: 1654.65, hint: "Export companies face continued volatility.", actualChange: -0.02 }
                ]
            },
            {
                date: "June 4, 1990",
                day: 24,
                headline: "NIKKEI ENDS PERIOD DOWN 61% FROM PEAK",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Nikkei 225", price: 15177.00, hint: "Down 61% from peak. The bubble has completely deflated.", actualChange: 0.00 },
                    { name: "Mitsubishi Bank", price: 687.62, hint: "Banks have lost most of their value.", actualChange: 0.00 },
                    { name: "Mitsui Real Estate", price: 1411.20, hint: "Real estate has collapsed completely.", actualChange: 0.00 },
                    { name: "Honda (HMC)", price: 2310.44, hint: "Automakers have held up relatively well.", actualChange: 0.00 },
                    { name: "Nintendo", price: 8409.32, hint: "Consumer companies have fared better than financials.", actualChange: 0.00 }
                ]
            },
            {
                date: "June 5, 1990",
                day: 25,
                headline: "JAPANESE ASSET BUBBLE BURST COMPLETE - 'LOST DECADE' BEGINS",
                newspaper: "THE JAPAN TIMES",
                stocks: [
                    { name: "Nikkei 225", price: 15177.00, hint: "The bubble is completely deflated. The 'Lost Decade' has officially begun.", actualChange: 0.00 },
                    { name: "Sony (SNE)", price: 5129.58, hint: "Tech stocks have crashed. Recovery will take years.", actualChange: 0.00 },
                    { name: "Toyota (TM)", price: 1380.66, hint: "Exporters have held up better but face a long recovery.", actualChange: 0.00 },
                    { name: "Mitsubishi Bank", price: 687.62, hint: "Banks face years of bad loans and restructuring.", actualChange: 0.00 },
                    { name: "Canon", price: 1654.65, hint: "Export companies will take years to fully recover.", actualChange: 0.00 }
                ]
            }
        ]
    },
    asian: {
        name: "Asian Financial Crisis (1997)",
        startDate: "July 2, 1997",
        marketIndex: "Hang Seng",
        baseIndex: 16000,
        scenarios: [
            {
                date: "July 2, 1997",
                day: 1,
                headline: "THAILAND DEVALUES BAHT, TRIGGERS REGIONAL CURRENCY CRISIS",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Hang Seng Index", price: 16000, hint: "Currency devaluation in Thailand could spread across Asia. Regional markets are at risk.", actualChange: -0.08 },
                    { name: "Samsung (SSNLF)", price: 450, hint: "Korean companies are heavily leveraged. Currency crisis could devastate them.", actualChange: -0.15 },
                    { name: "HSBC (HSBC)", price: 185, hint: "Hong Kong banks are exposed to regional risks but may be more resilient.", actualChange: -0.10 }
                ]
            },
            {
                date: "July 8, 1997",
                day: 2,
                headline: "SOUTH KOREA WON PLUNGES AS CRISIS SPREADS",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Hang Seng Index", price: 14720, hint: "The crisis is spreading. Hong Kong may be next.", actualChange: -0.12 },
                    { name: "Hyundai", price: 12500, hint: "Korean chaebols are highly leveraged and vulnerable.", actualChange: -0.20 },
                    { name: "Singapore Airlines", price: 12.50, hint: "Singapore companies may be more resilient than others in the region.", actualChange: -0.08 },
                    { name: "Samsung (SSNLF)", price: 382.50, hint: "Korean tech companies are heavily exposed to currency crisis.", actualChange: -0.18 },
                    { name: "HSBC (HSBC)", price: 166.50, hint: "Hong Kong banks are at risk but may be more stable.", actualChange: -0.12 }
                ]
            },
            {
                date: "July 14, 1997",
                day: 3,
                headline: "INDONESIA RUPIAH COLLAPSES AS CRISIS ENGULFS SOUTHEAST ASIA",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Hang Seng Index", price: 12953.60, hint: "The crisis is spreading across all of Southeast Asia.", actualChange: -0.15 },
                    { name: "HSBC (HSBC)", price: 146.52, hint: "Hong Kong banks are directly exposed to regional crisis.", actualChange: -0.15 },
                    { name: "Samsung (SSNLF)", price: 313.65, hint: "Korean companies are in freefall as currency collapses.", actualChange: -0.25 },
                    { name: "Singapore Airlines", price: 11.50, hint: "Singapore may be more stable but is still affected.", actualChange: -0.10 },
                    { name: "Hyundai", price: 10000.00, hint: "Korean chaebols are collapsing under debt burden.", actualChange: -0.30 }
                ]
            },
            {
                date: "July 21, 1997",
                day: 4,
                headline: "IMF CONSIDERS BAILOUT PACKAGE FOR THAILAND",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Hang Seng Index", price: 11010.56, hint: "IMF intervention may help but won't solve underlying problems.", actualChange: 0.05 },
                    { name: "HSBC (HSBC)", price: 139.19, hint: "IMF support may stabilize regional banks.", actualChange: 0.08 },
                    { name: "Singapore Airlines", price: 10.35, hint: "Singapore companies may benefit from regional stability.", actualChange: 0.06 },
                    { name: "Samsung (SSNLF)", price: 235.24, hint: "Korean companies may see some relief with IMF support.", actualChange: 0.05 },
                    { name: "Hyundai", price: 7000.00, hint: "Korean chaebols face severe restructuring.", actualChange: -0.10 }
                ]
            },
            {
                date: "July 28, 1997",
                day: 5,
                headline: "HONG KONG DOLLAR UNDER ATTACK AS CRISIS SPREADS",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Hang Seng Index", price: 11561.09, hint: "Hong Kong's currency peg is under attack. This is critical.", actualChange: -0.12 },
                    { name: "HSBC (HSBC)", price: 122.49, hint: "Hong Kong banks are directly threatened by currency attack.", actualChange: -0.15 },
                    { name: "Singapore Airlines", price: 9.73, hint: "Singapore may be more stable but is still affected.", actualChange: -0.08 },
                    { name: "Samsung (SSNLF)", price: 223.48, hint: "Korean companies continue to struggle.", actualChange: -0.08 },
                    { name: "Hyundai", price: 6300.00, hint: "Korean chaebols are in severe crisis.", actualChange: -0.15 }
                ]
            },
            {
                date: "August 4, 1997",
                day: 6,
                headline: "HONG KONG GOVERNMENT DEFENDS CURRENCY PEG",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Hang Seng Index", price: 10173.76, hint: "Currency defense is costly but necessary for Hong Kong.", actualChange: 0.08 },
                    { name: "HSBC (HSBC)", price: 107.79, hint: "Successful currency defense would help Hong Kong banks.", actualChange: 0.10 },
                    { name: "Singapore Airlines", price: 8.95, hint: "Singapore benefits from Hong Kong stability.", actualChange: 0.06 },
                    { name: "Samsung (SSNLF)", price: 205.60, hint: "Regional stability may help Korean companies.", actualChange: 0.05 },
                    { name: "Hyundai", price: 5670.00, hint: "Korean chaebols continue to face severe challenges.", actualChange: -0.12 }
                ]
            },
            {
                date: "August 11, 1997",
                day: 7,
                headline: "SOUTH KOREA SEEKS IMF BAILOUT AS CRISIS DEEPENS",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Hang Seng Index", price: 10987.66, hint: "Korean crisis is severe. IMF bailout may be necessary.", actualChange: -0.05 },
                    { name: "Samsung (SSNLF)", price: 195.32, hint: "Korean companies desperately need IMF support.", actualChange: -0.08 },
                    { name: "Hyundai", price: 4989.60, hint: "Korean chaebols are collapsing without external support.", actualChange: -0.15 },
                    { name: "HSBC (HSBC)", price: 99.17, hint: "Hong Kong banks are affected by Korean crisis.", actualChange: -0.08 },
                    { name: "Singapore Airlines", price: 8.41, hint: "Singapore companies are more stable but affected.", actualChange: -0.06 }
                ]
            },
            {
                date: "August 18, 1997",
                day: 8,
                headline: "IMF APPROVES $57 BILLION BAILOUT FOR SOUTH KOREA",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Hang Seng Index", price: 10438.27, hint: "IMF bailout provides hope but comes with strict conditions.", actualChange: 0.10 },
                    { name: "Samsung (SSNLF)", price: 179.70, hint: "IMF support may help Korean companies restructure.", actualChange: 0.12 },
                    { name: "Hyundai", price: 4241.16, hint: "Korean chaebols will face severe restructuring under IMF.", actualChange: 0.05 },
                    { name: "HSBC (HSBC)", price: 91.24, hint: "Regional stability from IMF support helps Hong Kong banks.", actualChange: 0.08 },
                    { name: "Singapore Airlines", price: 7.91, hint: "Singapore benefits from regional stability.", actualChange: 0.08 }
                ]
            },
            {
                date: "August 25, 1997",
                day: 9,
                headline: "MARKETS RALLY ON IMF BAILOUT BUT CONCERNS REMAIN",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Hang Seng Index", price: 11482.10, hint: "Rally is positive but structural problems remain.", actualChange: 0.05 },
                    { name: "HSBC (HSBC)", price: 100.36, hint: "Hong Kong banks are recovering with regional stability.", actualChange: 0.06 },
                    { name: "Samsung (SSNLF)", price: 197.67, hint: "Korean companies are stabilizing with IMF support.", actualChange: 0.08 },
                    { name: "Singapore Airlines", price: 8.70, hint: "Singapore companies are benefiting from stability.", actualChange: 0.07 },
                    { name: "Hyundai", price: 4453.22, hint: "Korean chaebols face long restructuring process.", actualChange: 0.03 }
                ]
            },
            {
                date: "September 1, 1997",
                day: 10,
                headline: "INDONESIA RUPIAH CONTINUES COLLAPSE DESPITE INTERVENTION",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Hang Seng Index", price: 10907.99, hint: "Indonesian crisis threatens to spread further.", actualChange: -0.08 },
                    { name: "HSBC (HSBC)", price: 92.34, hint: "Hong Kong banks are exposed to Indonesian crisis.", actualChange: -0.08 },
                    { name: "Singapore Airlines", price: 8.00, hint: "Singapore is more stable but affected by regional crisis.", actualChange: -0.08 },
                    { name: "Samsung (SSNLF)", price: 181.86, hint: "Korean companies are still struggling despite IMF support.", actualChange: -0.08 },
                    { name: "Hyundai", price: 4096.96, hint: "Korean chaebols continue to face severe challenges.", actualChange: -0.08 }
                ]
            },
            {
                date: "September 8, 1997",
                day: 11,
                headline: "MALAYSIA IMPOSES CAPITAL CONTROLS AS CRISIS SPREADS",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Hang Seng Index", price: 10035.35, hint: "Capital controls in Malaysia show desperation. Crisis is severe.", actualChange: -0.10 },
                    { name: "HSBC (HSBC)", price: 84.95, hint: "Regional capital controls hurt Hong Kong banks.", actualChange: -0.10 },
                    { name: "Singapore Airlines", price: 7.36, hint: "Singapore benefits from being more open than Malaysia.", actualChange: 0.05 },
                    { name: "Samsung (SSNLF)", price: 167.31, hint: "Korean companies are affected by regional capital controls.", actualChange: -0.10 },
                    { name: "Hyundai", price: 3769.21, hint: "Korean chaebols face continued challenges.", actualChange: -0.10 }
                ]
            },
            {
                date: "September 15, 1997",
                day: 12,
                headline: "HONG KONG STOCK MARKET PLUNGES 10% IN SINGLE DAY",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Hang Seng Index", price: 9031.82, hint: "10% drop in one day shows the crisis has reached Hong Kong.", actualChange: -0.15 },
                    { name: "HSBC (HSBC)", price: 76.46, hint: "Hong Kong banks are directly hit by the market crash.", actualChange: -0.18 },
                    { name: "Singapore Airlines", price: 6.99, hint: "Singapore companies are affected by Hong Kong crash.", actualChange: -0.12 },
                    { name: "Samsung (SSNLF)", price: 150.58, hint: "Korean companies continue to struggle.", actualChange: -0.12 },
                    { name: "Hyundai", price: 3392.29, hint: "Korean chaebols are in severe crisis.", actualChange: -0.15 }
                ]
            },
            {
                date: "September 22, 1997",
                day: 13,
                headline: "HONG KONG GOVERNMENT SPENDS BILLIONS DEFENDING MARKET",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Hang Seng Index", price: 7677.05, hint: "Government intervention is costly but may be necessary.", actualChange: 0.12 },
                    { name: "HSBC (HSBC)", price: 67.28, hint: "Government support may help Hong Kong banks.", actualChange: 0.15 },
                    { name: "Singapore Airlines", price: 6.15, hint: "Singapore benefits from Hong Kong stability.", actualChange: 0.10 },
                    { name: "Samsung (SSNLF)", price: 132.51, hint: "Regional stability may help Korean companies.", actualChange: 0.08 },
                    { name: "Hyundai", price: 2985.21, hint: "Korean chaebols continue to face challenges.", actualChange: 0.05 }
                ]
            },
            {
                date: "September 29, 1997",
                day: 14,
                headline: "MARKET STABILIZES AS HONG KONG INTERVENTION SUCCEEDS",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Hang Seng Index", price: 8600.30, hint: "Stabilization is positive. Government intervention may have worked.", actualChange: 0.05 },
                    { name: "HSBC (HSBC)", price: 75.64, hint: "Hong Kong banks are stabilizing with government support.", actualChange: 0.06 },
                    { name: "Singapore Airlines", price: 6.77, hint: "Singapore companies are benefiting from stability.", actualChange: 0.08 },
                    { name: "Samsung (SSNLF)", price: 145.76, hint: "Korean companies are stabilizing with regional support.", actualChange: 0.08 },
                    { name: "Hyundai", price: 3134.47, hint: "Korean chaebols are stabilizing but face restructuring.", actualChange: 0.05 }
                ]
            },
            {
                date: "October 6, 1997",
                day: 15,
                headline: "INDONESIA SEEKS IMF BAILOUT AS CRISIS DEEPENS",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Hang Seng Index", price: 8170.28, hint: "Indonesian crisis threatens to spread further.", actualChange: -0.08 },
                    { name: "HSBC (HSBC)", price: 69.59, hint: "Hong Kong banks are exposed to Indonesian crisis.", actualChange: -0.08 },
                    { name: "Singapore Airlines", price: 6.23, hint: "Singapore is more stable but affected by regional crisis.", actualChange: -0.08 },
                    { name: "Samsung (SSNLF)", price: 134.10, hint: "Korean companies are affected by Indonesian crisis.", actualChange: -0.08 },
                    { name: "Hyundai", price: 2883.71, hint: "Korean chaebols continue to face challenges.", actualChange: -0.08 }
                ]
            },
            {
                date: "October 13, 1997",
                day: 16,
                headline: "IMF APPROVES $43 BILLION BAILOUT FOR INDONESIA",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Hang Seng Index", price: 7516.66, hint: "IMF bailout provides hope for regional stability.", actualChange: 0.10 },
                    { name: "HSBC (HSBC)", price: 76.55, hint: "Regional stability from IMF support helps Hong Kong banks.", actualChange: 0.12 },
                    { name: "Singapore Airlines", price: 6.85, hint: "Singapore benefits from regional IMF support.", actualChange: 0.10 },
                    { name: "Samsung (SSNLF)", price: 147.51, hint: "Korean companies benefit from regional stability.", actualChange: 0.08 },
                    { name: "Hyundai", price: 3171.68, hint: "Korean chaebols may benefit from regional stability.", actualChange: 0.05 }
                ]
            },
            {
                date: "October 20, 1997",
                day: 17,
                headline: "REGIONAL MARKETS RALLY ON IMF SUPPORT PACKAGES",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Hang Seng Index", price: 8268.33, hint: "Rally is positive but structural problems remain.", actualChange: 0.05 },
                    { name: "HSBC (HSBC)", price: 84.21, hint: "Hong Kong banks are recovering with regional stability.", actualChange: 0.06 },
                    { name: "Singapore Airlines", price: 7.54, hint: "Singapore companies are benefiting from stability.", actualChange: 0.07 },
                    { name: "Samsung (SSNLF)", price: 162.26, hint: "Korean companies are stabilizing with IMF support.", actualChange: 0.08 },
                    { name: "Hyundai", price: 3488.85, hint: "Korean chaebols are stabilizing but face restructuring.", actualChange: 0.05 }
                ]
            },
            {
                date: "October 27, 1997",
                day: 18,
                headline: "SOUTH KOREA WON CONTINUES TO PLUNGE DESPITE IMF BAILOUT",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Hang Seng Index", price: 7854.91, hint: "Korean crisis continues despite IMF support.", actualChange: -0.08 },
                    { name: "Samsung (SSNLF)", price: 149.28, hint: "Korean companies continue to struggle despite IMF.", actualChange: -0.10 },
                    { name: "Hyundai", price: 3139.96, hint: "Korean chaebols face severe restructuring challenges.", actualChange: -0.12 },
                    { name: "HSBC (HSBC)", price: 79.16, hint: "Hong Kong banks are affected by continued Korean crisis.", actualChange: -0.06 },
                    { name: "Singapore Airlines", price: 7.01, hint: "Singapore is more stable but affected.", actualChange: -0.07 }
                ]
            },
            {
                date: "November 3, 1997",
                day: 19,
                headline: "JAPANESE BANKS REVEAL MASSIVE EXPOSURE TO ASIAN CRISIS",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Hang Seng Index", price: 7226.52, hint: "Japanese bank exposure threatens to spread crisis globally.", actualChange: -0.12 },
                    { name: "HSBC (HSBC)", price: 72.83, hint: "Hong Kong banks are affected by Japanese bank exposure.", actualChange: -0.10 },
                    { name: "Singapore Airlines", price: 6.52, hint: "Singapore companies are affected by Japanese bank crisis.", actualChange: -0.08 },
                    { name: "Samsung (SSNLF)", price: 134.35, hint: "Korean companies are affected by Japanese bank exposure.", actualChange: -0.10 },
                    { name: "Hyundai", price: 2763.17, hint: "Korean chaebols face additional pressure from Japanese banks.", actualChange: -0.12 }
                ]
            },
            {
                date: "November 10, 1997",
                day: 20,
                headline: "ASIAN CURRENCIES CONTINUE TO PLUNGE AS CONFIDENCE EVAPORATES",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Hang Seng Index", price: 6359.34, hint: "Currency collapses are accelerating. Crisis is severe.", actualChange: -0.15 },
                    { name: "HSBC (HSBC)", price: 65.55, hint: "Hong Kong banks are directly hit by currency crisis.", actualChange: -0.12 },
                    { name: "Singapore Airlines", price: 6.00, hint: "Singapore is more stable but affected by currency crisis.", actualChange: -0.10 },
                    { name: "Samsung (SSNLF)", price: 120.92, hint: "Korean companies are collapsing with currency.", actualChange: -0.15 },
                    { name: "Hyundai", price: 2431.59, hint: "Korean chaebols are in freefall.", actualChange: -0.18 }
                ]
            },
            {
                date: "November 17, 1997",
                day: 21,
                headline: "GLOBAL MARKETS FALL AS ASIAN CRISIS THREATENS WORLD ECONOMY",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Hang Seng Index", price: 5405.44, hint: "Global markets are now affected. Crisis has gone global.", actualChange: -0.10 },
                    { name: "HSBC (HSBC)", price: 58.99, hint: "Hong Kong banks are at the center of the global crisis.", actualChange: -0.12 },
                    { name: "Singapore Airlines", price: 5.40, hint: "Singapore companies are affected by global crisis.", actualChange: -0.12 },
                    { name: "Samsung (SSNLF)", price: 108.83, hint: "Korean companies are in severe crisis.", actualChange: -0.12 },
                    { name: "Hyundai", price: 2188.43, hint: "Korean chaebols are collapsing.", actualChange: -0.12 }
                ]
            },
            {
                date: "November 24, 1997",
                day: 22,
                headline: "MARKETS FIND BOTTOM AS WORST FEARS SUBSIDE",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Hang Seng Index", price: 4864.90, hint: "Markets may have found a bottom. Worst may be over.", actualChange: 0.08 },
                    { name: "HSBC (HSBC)", price: 64.89, hint: "Hong Kong banks may have found a bottom.", actualChange: 0.10 },
                    { name: "Singapore Airlines", price: 5.94, hint: "Singapore companies are stabilizing.", actualChange: 0.08 },
                    { name: "Samsung (SSNLF)", price: 119.73, hint: "Korean companies may be stabilizing.", actualChange: 0.08 },
                    { name: "Hyundai", price: 2407.27, hint: "Korean chaebols may have found a bottom.", actualChange: 0.05 }
                ]
            },
            {
                date: "December 1, 1997",
                day: 23,
                headline: "REGIONAL MARKETS BEGIN SLOW RECOVERY AS STABILITY RETURNS",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Hang Seng Index", price: 5254.09, hint: "Slow recovery is beginning. Stability is returning.", actualChange: 0.05 },
                    { name: "HSBC (HSBC)", price: 70.08, hint: "Hong Kong banks are beginning to recover.", actualChange: 0.06 },
                    { name: "Singapore Airlines", price: 6.42, hint: "Singapore companies are recovering.", actualChange: 0.06 },
                    { name: "Samsung (SSNLF)", price: 129.31, hint: "Korean companies are beginning to recover.", actualChange: 0.06 },
                    { name: "Hyundai", price: 2527.64, hint: "Korean chaebols are beginning to stabilize.", actualChange: 0.04 }
                ]
            },
            {
                date: "December 8, 1997",
                day: 24,
                headline: "ASIAN FINANCIAL CRISIS ENTERS RECOVERY PHASE",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Hang Seng Index", price: 5516.79, hint: "Recovery phase has begun. Long road ahead but worst is over.", actualChange: 0.04 },
                    { name: "HSBC (HSBC)", price: 73.58, hint: "Hong Kong banks are in recovery phase.", actualChange: 0.04 },
                    { name: "Singapore Airlines", price: 6.74, hint: "Singapore companies are in recovery.", actualChange: 0.04 },
                    { name: "Samsung (SSNLF)", price: 135.78, hint: "Korean companies are in recovery phase.", actualChange: 0.04 },
                    { name: "Hyundai", price: 2654.02, hint: "Korean chaebols are in recovery but face long restructuring.", actualChange: 0.03 }
                ]
            },
            {
                date: "December 15, 1997",
                day: 25,
                headline: "ASIAN CRISIS RECOVERY UNDERWAY BUT LONG ROAD AHEAD",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Hang Seng Index", price: 5787.63, hint: "Recovery is underway but will take years. Crisis has changed Asia forever.", actualChange: 0.03 },
                    { name: "HSBC (HSBC)", price: 77.26, hint: "Hong Kong banks have survived but face long recovery.", actualChange: 0.03 },
                    { name: "Singapore Airlines", price: 7.08, hint: "Singapore companies have fared better than most.", actualChange: 0.03 },
                    { name: "Samsung (SSNLF)", price: 142.57, hint: "Korean companies face years of restructuring.", actualChange: 0.03 },
                    { name: "Hyundai", price: 2786.72, hint: "Korean chaebols will never be the same after this crisis.", actualChange: 0.02 }
                ]
            }
        ]
    },
    dotcom: {
        name: "Dot Com Bubble (2000)",
        startDate: "March 10, 2000",
        marketIndex: "NASDAQ",
        baseIndex: 5048,
        scenarios: [
            {
                date: "March 10, 2000",
                day: 1,
                headline: "NASDAQ HITS RECORD 5,048 AS TECH STOCKS SOAR",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "NASDAQ", price: 5048.62, hint: "The NASDAQ is at an all-time high. Many tech companies have sky-high valuations with no profits. This might be a bubble.", actualChange: -0.15 },
                    { name: "Amazon (AMZN)", price: 64.56, hint: "Amazon is trading at high multiples. While it's a real business, the entire tech sector is overheated.", actualChange: -0.25 },
                    { name: "Cisco (CSCO)", price: 77.00, hint: "Cisco is a quality company but may be overvalued in the bubble.", actualChange: -0.30 }
                ]
            },
            {
                date: "March 13, 2000",
                day: 2,
                headline: "TECH STOCKS SHOW VOLATILITY AS ANALYSTS WARN OF OVERVALUATION",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "NASDAQ", price: 4289.33, hint: "Early warning signs appear. The bubble may be starting to deflate.", actualChange: -0.10 },
                    { name: "Microsoft (MSFT)", price: 52.88, hint: "Microsoft has real profits, unlike many dot-coms, but may still be dragged down.", actualChange: -0.12 },
                    { name: "Intel (INTC)", price: 120.50, hint: "Semiconductor stocks are sensitive to tech sector sentiment.", actualChange: -0.15 }
                ]
            },
            {
                date: "April 14, 2000",
                day: 3,
                headline: "NASDAQ CRASHES 9.7% - LARGEST ONE-DAY DROP IN HISTORY",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "NASDAQ", price: 3321.29, hint: "The bubble has burst. Tech stocks are crashing. This might be a buying opportunity for quality companies, but the decline could continue.", actualChange: -0.20 },
                    { name: "Yahoo (YHOO)", price: 108.25, hint: "Internet portals are crashing hard. Many may not survive.", actualChange: -0.40 },
                    { name: "Oracle (ORCL)", price: 78.50, hint: "Enterprise software companies may be more resilient than consumer internet plays.", actualChange: -0.25 },
                    { name: "Amazon (AMZN)", price: 48.42, hint: "Amazon has crashed but is a real business. May recover eventually.", actualChange: -0.30 },
                    { name: "Cisco (CSCO)", price: 53.90, hint: "Cisco is a quality company but may fall further in the crash.", actualChange: -0.35 }
                ]
            },
            {
                date: "April 17, 2000",
                day: 4,
                headline: "TECH STOCKS CONTINUE PLUNGE AS INVESTORS FLEE",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "NASDAQ", price: 2657.03, hint: "The exodus continues. Tech stocks are in freefall.", actualChange: -0.15 },
                    { name: "Microsoft (MSFT)", price: 46.54, hint: "Even Microsoft is being dragged down in the crash.", actualChange: -0.12 },
                    { name: "Intel (INTC)", price: 102.43, hint: "Semiconductor stocks are crashing with the sector.", actualChange: -0.18 },
                    { name: "Amazon (AMZN)", price: 33.89, hint: "Amazon continues to fall. Real business or not, sentiment is negative.", actualChange: -0.25 },
                    { name: "Yahoo (YHOO)", price: 64.95, hint: "Internet portals are collapsing.", actualChange: -0.40 }
                ]
            },
            {
                date: "April 24, 2000",
                day: 5,
                headline: "DOT-COM COMPANIES BEGIN BANKRUPTCY WAVE",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "NASDAQ", price: 2258.48, hint: "Bankruptcies are beginning. Many dot-coms will not survive.", actualChange: -0.18 },
                    { name: "Yahoo (YHOO)", price: 38.97, hint: "Internet portals may not survive the crash.", actualChange: -0.40 },
                    { name: "Amazon (AMZN)", price: 25.42, hint: "Amazon may survive but faces severe challenges.", actualChange: -0.25 },
                    { name: "Cisco (CSCO)", price: 35.04, hint: "Cisco is a quality company but may fall further.", actualChange: -0.30 },
                    { name: "Oracle (ORCL)", price: 58.88, hint: "Enterprise software may be more resilient.", actualChange: -0.20 }
                ]
            },
            {
                date: "May 1, 2000",
                day: 6,
                headline: "NASDAQ DOWN 50% FROM PEAK AS BUBBLE FULLY DEFLATES",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "NASDAQ", price: 1851.96, hint: "Down 50% from peak. The bubble has completely deflated.", actualChange: -0.12 },
                    { name: "Microsoft (MSFT)", price: 40.96, hint: "Microsoft has fallen hard but is a real company.", actualChange: -0.10 },
                    { name: "Intel (INTC)", price: 84.00, hint: "Semiconductor stocks are in severe decline.", actualChange: -0.15 },
                    { name: "Amazon (AMZN)", price: 19.06, hint: "Amazon has lost most of its value. May not recover.", actualChange: -0.25 },
                    { name: "Cisco (CSCO)", price: 24.53, hint: "Cisco has crashed but is a quality company.", actualChange: -0.30 }
                ]
            },
            {
                date: "May 8, 2000",
                day: 7,
                headline: "FED CUTS RATES TO SUPPORT ECONOMY AMID TECH CRASH",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "NASDAQ", price: 1629.72, hint: "Fed rate cuts may help but won't solve the tech bubble problem.", actualChange: 0.05 },
                    { name: "Microsoft (MSFT)", price: 43.01, hint: "Rate cuts may help tech stocks stabilize.", actualChange: 0.08 },
                    { name: "Intel (INTC)", price: 88.20, hint: "Semiconductor stocks may benefit from rate cuts.", actualChange: 0.05 },
                    { name: "Amazon (AMZN)", price: 20.01, hint: "Rate cuts may help but Amazon faces fundamental challenges.", actualChange: 0.05 },
                    { name: "Oracle (ORCL)", price: 61.82, hint: "Enterprise software may benefit from rate cuts.", actualChange: 0.08 }
                ]
            },
            {
                date: "May 15, 2000",
                day: 8,
                headline: "TECH STOCKS SHOW SIGNS OF STABILIZATION",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "NASDAQ", price: 1711.21, hint: "Stabilization is positive but recovery will be slow.", actualChange: 0.03 },
                    { name: "Microsoft (MSFT)", price: 44.30, hint: "Microsoft is stabilizing as quality companies separate from hype.", actualChange: 0.05 },
                    { name: "Cisco (CSCO)", price: 25.75, hint: "Cisco is stabilizing but may fall further.", actualChange: 0.03 },
                    { name: "Intel (INTC)", price: 92.61, hint: "Semiconductor stocks are stabilizing.", actualChange: 0.04 },
                    { name: "Oracle (ORCL)", price: 64.91, hint: "Enterprise software is showing resilience.", actualChange: 0.05 }
                ]
            },
            {
                date: "May 22, 2000",
                day: 9,
                headline: "INTERNET COMPANIES FACE MASS LAYOFFS",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "NASDAQ", price: 1630.65, hint: "Mass layoffs show the severity of the crash.", actualChange: -0.05 },
                    { name: "Yahoo (YHOO)", price: 23.38, hint: "Internet portals are laying off workers. Survival is uncertain.", actualChange: -0.40 },
                    { name: "Amazon (AMZN)", price: 19.01, hint: "Amazon is laying off workers. Business model is questioned.", actualChange: -0.05 },
                    { name: "Microsoft (MSFT)", price: 42.04, hint: "Microsoft is more stable but affected by sector weakness.", actualChange: -0.05 },
                    { name: "Cisco (CSCO)", price: 24.48, hint: "Cisco may lay off workers as demand collapses.", actualChange: -0.05 }
                ]
            },
            {
                date: "May 29, 2000",
                day: 10,
                headline: "MARKET CONTINUES DECLINE AS FEAR PERSISTS",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "NASDAQ", price: 1549.12, hint: "Decline continues. Fear is still driving markets.", actualChange: -0.08 },
                    { name: "Microsoft (MSFT)", price: 39.94, hint: "Even quality companies are falling in the fear.", actualChange: -0.08 },
                    { name: "Intel (INTC)", price: 85.20, hint: "Semiconductor stocks continue to fall.", actualChange: -0.10 },
                    { name: "Amazon (AMZN)", price: 18.06, hint: "Amazon continues to fall as investors flee.", actualChange: -0.10 },
                    { name: "Oracle (ORCL)", price: 61.67, hint: "Enterprise software is falling with the sector.", actualChange: -0.05 }
                ]
            },
            {
                date: "June 5, 2000",
                day: 11,
                headline: "NASDAQ HITS NEW LOW AS BUBBLE DEFLATION CONTINUES",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "NASDAQ", price: 1425.19, hint: "New lows suggest the crash is not over.", actualChange: -0.10 },
                    { name: "Yahoo (YHOO)", price: 14.03, hint: "Internet portals are at new lows. Many will not survive.", actualChange: -0.40 },
                    { name: "Amazon (AMZN)", price: 16.25, hint: "Amazon is at new lows. Survival is uncertain.", actualChange: -0.10 },
                    { name: "Cisco (CSCO)", price: 22.03, hint: "Cisco is at new lows but is a quality company.", actualChange: -0.12 },
                    { name: "Microsoft (MSFT)", price: 36.75, hint: "Microsoft is at new lows but is a real company.", actualChange: -0.08 }
                ]
            },
            {
                date: "June 12, 2000",
                day: 12,
                headline: "QUALITY TECH COMPANIES BEGIN TO SEPARATE FROM HYPE",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "NASDAQ", price: 1282.67, hint: "Quality companies are beginning to separate from hype.", actualChange: 0.05 },
                    { name: "Microsoft (MSFT)", price: 38.59, hint: "Microsoft is beginning to recover as quality shows.", actualChange: 0.08 },
                    { name: "Intel (INTC)", price: 89.46, hint: "Intel is beginning to recover as fundamentals matter.", actualChange: 0.05 },
                    { name: "Oracle (ORCL)", price: 64.75, hint: "Oracle is recovering as enterprise software shows value.", actualChange: 0.08 },
                    { name: "Yahoo (YHOO)", price: 8.42, hint: "Internet portals continue to fall. Hype is gone.", actualChange: -0.40 }
                ]
            },
            {
                date: "June 19, 2000",
                day: 13,
                headline: "TECH SECTOR SHOWS SIGNS OF BOTTOMING OUT",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "NASDAQ", price: 1346.80, hint: "Bottoming out is positive. Recovery may be beginning.", actualChange: 0.04 },
                    { name: "Microsoft (MSFT)", price: 40.52, hint: "Microsoft is showing strength as quality matters.", actualChange: 0.05 },
                    { name: "Cisco (CSCO)", price: 23.13, hint: "Cisco may have bottomed. Quality will show.", actualChange: 0.05 },
                    { name: "Intel (INTC)", price: 93.93, hint: "Intel is bottoming out. Fundamentals are strong.", actualChange: 0.05 },
                    { name: "Oracle (ORCL)", price: 68.00, hint: "Oracle is showing strength as enterprise value shows.", actualChange: 0.05 }
                ]
            },
            {
                date: "June 26, 2000",
                day: 14,
                headline: "INTERNET BUBBLE OFFICIALLY BURST - REALITY RETURNS",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "NASDAQ", price: 1400.68, hint: "The bubble is officially burst. Reality has returned.", actualChange: 0.03 },
                    { name: "Amazon (AMZN)", price: 14.63, hint: "Amazon has lost 77% of its value. Reality has set in.", actualChange: -0.10 },
                    { name: "Yahoo (YHOO)", price: 5.05, hint: "Yahoo has lost 95% of its value. Internet hype is dead.", actualChange: -0.40 },
                    { name: "Microsoft (MSFT)", price: 42.55, hint: "Microsoft is holding up better. Quality matters.", actualChange: 0.05 },
                    { name: "Cisco (CSCO)", price: 24.29, hint: "Cisco has fallen but is a real company.", actualChange: 0.05 }
                ]
            },
            {
                date: "July 3, 2000",
                day: 15,
                headline: "MARKET VOLATILITY PERSISTS AS INVESTORS REMAIN CAUTIOUS",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "NASDAQ", price: 1442.70, hint: "Volatility persists. Investors remain cautious.", actualChange: 0.02 },
                    { name: "Microsoft (MSFT)", price: 44.68, hint: "Microsoft is stabilizing but volatility remains.", actualChange: 0.03 },
                    { name: "Intel (INTC)", price: 98.63, hint: "Intel is stabilizing but sector remains volatile.", actualChange: 0.03 },
                    { name: "Oracle (ORCL)", price: 71.40, hint: "Oracle is stable but sector volatility persists.", actualChange: 0.03 },
                    { name: "Amazon (AMZN)", price: 13.16, hint: "Amazon remains volatile as business model is questioned.", actualChange: -0.10 }
                ]
            },
            {
                date: "July 10, 2000",
                day: 16,
                headline: "TECH EARNINGS REVEAL SEVERITY OF SECTOR DECLINE",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "NASDAQ", price: 1413.85, hint: "Poor earnings confirm the severity of the decline.", actualChange: -0.02 },
                    { name: "Microsoft (MSFT)", price: 43.79, hint: "Microsoft earnings may show resilience.", actualChange: -0.02 },
                    { name: "Intel (INTC)", price: 96.66, hint: "Intel earnings may show sector weakness.", actualChange: -0.02 },
                    { name: "Cisco (CSCO)", price: 23.80, hint: "Cisco earnings may show demand collapse.", actualChange: -0.02 },
                    { name: "Oracle (ORCL)", price: 69.97, hint: "Oracle earnings may show enterprise resilience.", actualChange: -0.02 }
                ]
            },
            {
                date: "July 17, 2000",
                day: 17,
                headline: "QUALITY COMPANIES BEGIN SLOW RECOVERY",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "NASDAQ", price: 1385.57, hint: "Quality companies are beginning slow recovery.", actualChange: 0.03 },
                    { name: "Microsoft (MSFT)", price: 45.10, hint: "Microsoft is beginning recovery as quality shows.", actualChange: 0.05 },
                    { name: "Intel (INTC)", price: 99.56, hint: "Intel is recovering as fundamentals matter.", actualChange: 0.05 },
                    { name: "Oracle (ORCL)", price: 72.97, hint: "Oracle is recovering as enterprise value shows.", actualChange: 0.05 },
                    { name: "Cisco (CSCO)", price: 24.99, hint: "Cisco may recover as quality separates from hype.", actualChange: 0.05 }
                ]
            },
            {
                date: "July 24, 2000",
                day: 18,
                headline: "INTERNET COMPANIES FACE EXTINCTION WAVE",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "NASDAQ", price: 1350.93, hint: "Internet companies are facing extinction. Only strong will survive.", actualChange: -0.03 },
                    { name: "Yahoo (YHOO)", price: 3.03, hint: "Yahoo may not survive. Internet portals are dying.", actualChange: -0.40 },
                    { name: "Amazon (AMZN)", price: 11.84, hint: "Amazon may survive but faces severe challenges.", actualChange: -0.10 },
                    { name: "Microsoft (MSFT)", price: 44.35, hint: "Microsoft is more stable. Quality matters.", actualChange: -0.02 },
                    { name: "Oracle (ORCL)", price: 71.51, hint: "Oracle is stable. Enterprise software has value.", actualChange: -0.02 }
                ]
            },
            {
                date: "July 31, 2000",
                day: 19,
                headline: "MARKET STABILIZES AS INVESTORS FOCUS ON QUALITY",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "NASDAQ", price: 1310.40, hint: "Stabilization is positive. Quality is beginning to matter.", actualChange: 0.03 },
                    { name: "Microsoft (MSFT)", price: 45.68, hint: "Microsoft is stabilizing as quality shows.", actualChange: 0.05 },
                    { name: "Intel (INTC)", price: 102.64, hint: "Intel is stabilizing as fundamentals matter.", actualChange: 0.05 },
                    { name: "Oracle (ORCL)", price: 75.09, hint: "Oracle is stable. Enterprise value is recognized.", actualChange: 0.05 },
                    { name: "Cisco (CSCO)", price: 26.24, hint: "Cisco is stabilizing. Quality will show over time.", actualChange: 0.05 }
                ]
            },
            {
                date: "August 7, 2000",
                day: 20,
                headline: "TECH SECTOR ENTERS CONSOLIDATION PHASE",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "NASDAQ", price: 1349.71, hint: "Consolidation phase has begun. Strong will survive, weak will die.", actualChange: 0.02 },
                    { name: "Microsoft (MSFT)", price: 46.96, hint: "Microsoft will survive and thrive. Quality matters.", actualChange: 0.05 },
                    { name: "Intel (INTC)", price: 105.27, hint: "Intel will survive. Fundamentals are strong.", actualChange: 0.05 },
                    { name: "Oracle (ORCL)", price: 78.84, hint: "Oracle will survive. Enterprise software has value.", actualChange: 0.05 },
                    { name: "Amazon (AMZN)", price: 10.66, hint: "Amazon may survive but faces long road to profitability.", actualChange: -0.10 }
                ]
            },
            {
                date: "August 14, 2000",
                day: 21,
                headline: "QUALITY TECH COMPANIES BEGIN TO RECOVER",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "NASDAQ", price: 1376.71, hint: "Quality companies are beginning to recover.", actualChange: 0.03 },
                    { name: "Microsoft (MSFT)", price: 48.31, hint: "Microsoft is recovering as quality shows.", actualChange: 0.05 },
                    { name: "Intel (INTC)", price: 107.78, hint: "Intel is recovering as fundamentals matter.", actualChange: 0.05 },
                    { name: "Oracle (ORCL)", price: 80.78, hint: "Oracle is recovering. Enterprise value is recognized.", actualChange: 0.05 },
                    { name: "Cisco (CSCO)", price: 27.55, hint: "Cisco may recover. Quality will show over time.", actualChange: 0.05 }
                ]
            },
            {
                date: "August 21, 2000",
                day: 22,
                headline: "INTERNET BUBBLE LESSONS LEARNED AS REALITY SETS IN",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "NASDAQ", price: 1404.24, hint: "Lessons are being learned. Reality has set in.", actualChange: 0.02 },
                    { name: "Microsoft (MSFT)", price: 49.72, hint: "Microsoft has learned. Quality and profits matter.", actualChange: 0.05 },
                    { name: "Intel (INTC)", price: 110.47, hint: "Intel has learned. Fundamentals matter.", actualChange: 0.05 },
                    { name: "Oracle (ORCL)", price: 82.82, hint: "Oracle has learned. Enterprise value matters.", actualChange: 0.05 },
                    { name: "Yahoo (YHOO)", price: 1.82, hint: "Yahoo has learned the hard way. Hype is not value.", actualChange: -0.40 }
                ]
            },
            {
                date: "August 28, 2000",
                day: 23,
                headline: "MARKET CONTINUES SLOW RECOVERY AS QUALITY PREVAILS",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "NASDAQ", price: 1432.32, hint: "Slow recovery continues. Quality is prevailing.", actualChange: 0.02 },
                    { name: "Microsoft (MSFT)", price: 51.20, hint: "Microsoft continues recovery. Quality shows.", actualChange: 0.05 },
                    { name: "Intel (INTC)", price: 113.24, hint: "Intel continues recovery. Fundamentals matter.", actualChange: 0.05 },
                    { name: "Oracle (ORCL)", price: 84.96, hint: "Oracle continues recovery. Enterprise value recognized.", actualChange: 0.05 },
                    { name: "Cisco (CSCO)", price: 28.93, hint: "Cisco continues recovery. Quality will show.", actualChange: 0.05 }
                ]
            },
            {
                date: "September 4, 2000",
                day: 24,
                headline: "DOT-COM BUBBLE BURST COMPLETE - NEW ERA BEGINS",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "NASDAQ", price: 1460.97, hint: "Bubble burst is complete. New era of reality begins.", actualChange: 0.02 },
                    { name: "Microsoft (MSFT)", price: 52.74, hint: "Microsoft has survived. Quality and profits matter.", actualChange: 0.05 },
                    { name: "Intel (INTC)", price: 116.09, hint: "Intel has survived. Fundamentals matter.", actualChange: 0.05 },
                    { name: "Oracle (ORCL)", price: 87.20, hint: "Oracle has survived. Enterprise value matters.", actualChange: 0.05 },
                    { name: "Amazon (AMZN)", price: 9.59, hint: "Amazon has survived but changed forever. Reality matters.", actualChange: 0.05 }
                ]
            },
            {
                date: "September 11, 2000",
                day: 25,
                headline: "TECH SECTOR ENTERS NEW ERA OF REALITY AND PROFITABILITY",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "NASDAQ", price: 1490.19, hint: "New era begins. Reality and profitability matter, not hype.", actualChange: 0.02 },
                    { name: "Microsoft (MSFT)", price: 54.32, hint: "Microsoft leads the new era. Quality and profits matter.", actualChange: 0.05 },
                    { name: "Intel (INTC)", price: 119.02, hint: "Intel leads the new era. Fundamentals matter.", actualChange: 0.05 },
                    { name: "Oracle (ORCL)", price: 89.56, hint: "Oracle leads the new era. Enterprise value matters.", actualChange: 0.05 },
                    { name: "Cisco (CSCO)", price: 30.38, hint: "Cisco leads the new era. Quality will show over time.", actualChange: 0.05 }
                ]
            }
        ]
    },
    911: {
        name: "September 11 Attacks (2001)",
        startDate: "September 11, 2001",
        marketIndex: "Dow Jones",
        baseIndex: 9605,
        scenarios: [
            {
                date: "September 11, 2001",
                day: 1,
                headline: "TERRORIST ATTACKS CLOSE NEW YORK STOCK EXCHANGE",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 9605.51, hint: "The market is closed due to the attacks. When it reopens, expect massive volatility and uncertainty.", actualChange: -0.07 },
                    { name: "American Airlines (AAL)", price: 18.50, hint: "Airlines will be devastated by the attacks and subsequent travel restrictions.", actualChange: -0.40 },
                    { name: "Boeing (BA)", price: 35.50, hint: "Aerospace and defense stocks may see mixed reactions - defense up, commercial aviation down.", actualChange: -0.15 }
                ]
            },
            {
                date: "September 17, 2001",
                day: 2,
                headline: "MARKET REOPENS, DOW PLUNGES 7.1% IN HEAVY TRADING",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 8920.70, hint: "The market is reacting to the attacks. Uncertainty is extreme, but markets may overshoot.", actualChange: -0.05 },
                    { name: "Lockheed Martin (LMT)", price: 42.30, hint: "Defense contractors may benefit from increased military spending.", actualChange: 0.20 },
                    { name: "Goldman Sachs (GS)", price: 78.50, hint: "Financial services will be impacted, but strong firms may recover.", actualChange: -0.10 },
                    { name: "American Airlines (AAL)", price: 11.10, hint: "Airlines are devastated. Travel restrictions will hurt for months.", actualChange: -0.40 },
                    { name: "Boeing (BA)", price: 30.18, hint: "Aerospace faces mixed outlook - defense up, commercial down.", actualChange: -0.15 }
                ]
            },
            {
                date: "September 18, 2001",
                day: 3,
                headline: "AIRLINES PLUNGE AS TRAVEL RESTRICTIONS TAKE HOLD",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 8464.67, hint: "Markets continue to fall as uncertainty persists.", actualChange: -0.08 },
                    { name: "American Airlines (AAL)", price: 6.66, hint: "Airlines are in freefall. Many may not survive.", actualChange: -0.40 },
                    { name: "United Airlines (UAL)", price: 4.50, hint: "Airlines face existential crisis.", actualChange: -0.45 },
                    { name: "Boeing (BA)", price: 25.65, hint: "Commercial aerospace is devastated.", actualChange: -0.20 },
                    { name: "Lockheed Martin (LMT)", price: 50.76, hint: "Defense contractors are rallying on security concerns.", actualChange: 0.20 }
                ]
            },
            {
                date: "September 19, 2001",
                day: 4,
                headline: "DEFENSE STOCKS SOAR AS WAR ON TERROR BEGINS",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 8235.81, hint: "Markets are finding direction - defense up, travel down.", actualChange: 0.05 },
                    { name: "Lockheed Martin (LMT)", price: 60.91, hint: "Defense contractors are major beneficiaries of new security focus.", actualChange: 0.25 },
                    { name: "Raytheon (RTN)", price: 28.50, hint: "Defense contractors will see increased spending.", actualChange: 0.30 },
                    { name: "Northrop Grumman (NOC)", price: 95.20, hint: "Defense stocks are rallying on security concerns.", actualChange: 0.25 },
                    { name: "American Airlines (AAL)", price: 4.00, hint: "Airlines continue to collapse.", actualChange: -0.40 }
                ]
            },
            {
                date: "September 20, 2001",
                day: 5,
                headline: "CONGRESS APPROVES $15 BILLION AIRLINE BAILOUT",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 8647.60, hint: "Airline bailout provides some stability to markets.", actualChange: 0.08 },
                    { name: "American Airlines (AAL)", price: 5.60, hint: "Bailout may help airlines survive but won't solve problems.", actualChange: 0.40 },
                    { name: "United Airlines (UAL)", price: 6.30, hint: "Bailout provides lifeline but challenges remain.", actualChange: 0.40 },
                    { name: "Boeing (BA)", price: 30.78, hint: "Bailout may help commercial aerospace slightly.", actualChange: 0.20 },
                    { name: "Goldman Sachs (GS)", price: 82.43, hint: "Financial services are stabilizing with government support.", actualChange: 0.10 }
                ]
            },
            {
                date: "September 21, 2001",
                day: 6,
                headline: "MARKET CONTINUES VOLATILITY AS UNCERTAINTY PERSISTS",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 8531.12, hint: "Volatility persists as markets adjust to new reality.", actualChange: -0.02 },
                    { name: "Lockheed Martin (LMT)", price: 59.69, hint: "Defense stocks remain strong but volatile.", actualChange: -0.02 },
                    { name: "Goldman Sachs (GS)", price: 81.58, hint: "Financial services remain volatile.", actualChange: -0.02 },
                    { name: "American Airlines (AAL)", price: 5.04, hint: "Airlines remain volatile despite bailout.", actualChange: -0.10 },
                    { name: "Boeing (BA)", price: 30.18, hint: "Aerospace remains volatile.", actualChange: -0.02 }
                ]
            },
            {
                date: "September 24, 2001",
                day: 7,
                headline: "INSURANCE COMPANIES FACE MASSIVE CLAIMS",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 8358.50, hint: "Insurance claims are massive. Sector faces challenges.", actualChange: -0.05 },
                    { name: "AIG (AIG)", price: 65.20, hint: "Insurance companies face massive claims from attacks.", actualChange: -0.15 },
                    { name: "Travelers (TRV)", price: 38.50, hint: "Insurance sector is hit hard by claims.", actualChange: -0.12 },
                    { name: "Lockheed Martin (LMT)", price: 58.50, hint: "Defense stocks remain strong despite insurance concerns.", actualChange: 0.05 },
                    { name: "Goldman Sachs (GS)", price: 79.95, hint: "Financial services are affected by insurance concerns.", actualChange: -0.02 }
                ]
            },
            {
                date: "September 25, 2001",
                day: 8,
                headline: "MARKET BEGINS RECOVERY AS PATRIOTISM DRIVES CONFIDENCE",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 8776.43, hint: "Recovery is beginning. Patriotism is driving confidence.", actualChange: 0.08 },
                    { name: "Lockheed Martin (LMT)", price: 63.18, hint: "Defense stocks are leading the recovery.", actualChange: 0.10 },
                    { name: "Goldman Sachs (GS)", price: 83.95, hint: "Financial services are recovering with market.", actualChange: 0.08 },
                    { name: "Microsoft (MSFT)", price: 52.30, hint: "Tech stocks are recovering as confidence returns.", actualChange: 0.10 },
                    { name: "American Airlines (AAL)", price: 5.54, hint: "Airlines are stabilizing with bailout support.", actualChange: 0.10 }
                ]
            },
            {
                date: "September 26, 2001",
                day: 9,
                headline: "SECURITY STOCKS SOAR AS NATION PREPARES FOR WAR",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 9040.94, hint: "Security focus is driving market recovery.", actualChange: 0.06 },
                    { name: "Lockheed Martin (LMT)", price: 69.50, hint: "Defense contractors are major beneficiaries.", actualChange: 0.15 },
                    { name: "Raytheon (RTN)", price: 37.05, hint: "Security and defense stocks are soaring.", actualChange: 0.30 },
                    { name: "Northrop Grumman (NOC)", price: 123.76, hint: "Defense stocks continue to rally.", actualChange: 0.25 },
                    { name: "Boeing (BA)", price: 33.20, hint: "Aerospace is mixed - defense up, commercial still down.", actualChange: 0.10 }
                ]
            },
            {
                date: "September 27, 2001",
                day: 10,
                headline: "MARKET CONTINUES RECOVERY AS RESILIENCE SHOWS",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 9388.42, hint: "Recovery continues. American resilience is showing.", actualChange: 0.05 },
                    { name: "Goldman Sachs (GS)", price: 88.15, hint: "Financial services are recovering strongly.", actualChange: 0.08 },
                    { name: "Microsoft (MSFT)", price: 57.53, hint: "Tech stocks are recovering as confidence returns.", actualChange: 0.10 },
                    { name: "Lockheed Martin (LMT)", price: 76.45, hint: "Defense stocks continue to lead recovery.", actualChange: 0.10 },
                    { name: "American Airlines (AAL)", price: 6.09, hint: "Airlines are stabilizing with government support.", actualChange: 0.10 }
                ]
            },
            {
                date: "September 28, 2001",
                day: 11,
                headline: "MARKET APPROACHES PRE-ATTACK LEVELS",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 9847.84, hint: "Approaching pre-attack levels. Recovery is strong.", actualChange: 0.08 },
                    { name: "Lockheed Martin (LMT)", price: 84.10, hint: "Defense stocks are at new highs.", actualChange: 0.10 },
                    { name: "Goldman Sachs (GS)", price: 92.55, hint: "Financial services have recovered strongly.", actualChange: 0.08 },
                    { name: "Microsoft (MSFT)", price: 63.28, hint: "Tech stocks have recovered to pre-attack levels.", actualChange: 0.10 },
                    { name: "Boeing (BA)", price: 36.52, hint: "Aerospace is recovering as defense offsets commercial weakness.", actualChange: 0.10 }
                ]
            },
            {
                date: "October 1, 2001",
                day: 12,
                headline: "MARKET SURPASSES PRE-ATTACK HIGH",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 10635.66, hint: "Surpassing pre-attack high. Recovery is complete.", actualChange: 0.05 },
                    { name: "Lockheed Martin (LMT)", price: 92.51, hint: "Defense stocks are at new highs.", actualChange: 0.08 },
                    { name: "Goldman Sachs (GS)", price: 97.18, hint: "Financial services have fully recovered.", actualChange: 0.05 },
                    { name: "Microsoft (MSFT)", price: 69.61, hint: "Tech stocks have fully recovered.", actualChange: 0.08 },
                    { name: "American Airlines (AAL)", price: 6.70, hint: "Airlines are recovering with government support.", actualChange: 0.10 }
                ]
            },
            {
                date: "October 2, 2001",
                day: 13,
                headline: "DEFENSE SPENDING INCREASES DRIVE SECTOR RALLY",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 11167.44, hint: "Defense spending increases are driving market higher.", actualChange: 0.05 },
                    { name: "Lockheed Martin (LMT)", price: 101.76, hint: "Defense contractors are major beneficiaries of increased spending.", actualChange: 0.10 },
                    { name: "Raytheon (RTN)", price: 48.17, hint: "Security and defense stocks continue to rally.", actualChange: 0.15 },
                    { name: "Northrop Grumman (NOC)", price: 160.88, hint: "Defense stocks are at new highs.", actualChange: 0.12 },
                    { name: "Boeing (BA)", price: 40.17, hint: "Aerospace is benefiting from defense spending.", actualChange: 0.10 }
                ]
            },
            {
                date: "October 3, 2001",
                day: 14,
                headline: "MARKET CONTINUES STRONG RECOVERY",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 11725.81, hint: "Strong recovery continues. Markets are resilient.", actualChange: 0.05 },
                    { name: "Goldman Sachs (GS)", price: 102.03, hint: "Financial services continue strong recovery.", actualChange: 0.05 },
                    { name: "Microsoft (MSFT)", price: 76.57, hint: "Tech stocks continue strong recovery.", actualChange: 0.08 },
                    { name: "Lockheed Martin (LMT)", price: 111.94, hint: "Defense stocks continue to lead.", actualChange: 0.08 },
                    { name: "American Airlines (AAL)", price: 7.37, hint: "Airlines are recovering with support.", actualChange: 0.10 }
                ]
            },
            {
                date: "October 4, 2001",
                day: 15,
                headline: "AIRLINES BEGIN SLOW RECOVERY AS TRAVEL RESUMES",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 12311.10, hint: "Airlines recovery is positive for broader market.", actualChange: 0.05 },
                    { name: "American Airlines (AAL)", price: 8.11, hint: "Airlines are beginning slow recovery as travel resumes.", actualChange: 0.15 },
                    { name: "United Airlines (UAL)", price: 8.82, hint: "Airlines are recovering but challenges remain.", actualChange: 0.15 },
                    { name: "Boeing (BA)", price: 44.19, hint: "Commercial aerospace may benefit from airline recovery.", actualChange: 0.08 },
                    { name: "Lockheed Martin (LMT)", price: 120.89, hint: "Defense stocks remain strong.", actualChange: 0.05 }
                ]
            },
            {
                date: "October 5, 2001",
                day: 16,
                headline: "MARKET SETS NEW RECORD HIGH POST-ATTACK",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 12926.66, hint: "New record high. Recovery is complete and strong.", actualChange: 0.05 },
                    { name: "Lockheed Martin (LMT)", price: 126.93, hint: "Defense stocks are at new highs.", actualChange: 0.05 },
                    { name: "Goldman Sachs (GS)", price: 107.13, hint: "Financial services are at new highs.", actualChange: 0.05 },
                    { name: "Microsoft (MSFT)", price: 82.69, hint: "Tech stocks are at new highs.", actualChange: 0.05 },
                    { name: "Boeing (BA)", price: 48.61, hint: "Aerospace is recovering strongly.", actualChange: 0.08 }
                ]
            },
            {
                date: "October 8, 2001",
                day: 17,
                headline: "WAR IN AFGHANISTAN BEGINS AS MARKETS RALLY",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 13572.99, hint: "War beginning drives market rally. Defense stocks lead.", actualChange: 0.08 },
                    { name: "Lockheed Martin (LMT)", price: 139.62, hint: "Defense contractors are major beneficiaries of war.", actualChange: 0.15 },
                    { name: "Raytheon (RTN)", price: 62.62, hint: "Security and defense stocks are soaring.", actualChange: 0.20 },
                    { name: "Northrop Grumman (NOC)", price: 209.14, hint: "Defense stocks are at new highs.", actualChange: 0.15 },
                    { name: "Boeing (BA)", price: 53.47, hint: "Aerospace is benefiting from defense spending.", actualChange: 0.10 }
                ]
            },
            {
                date: "October 9, 2001",
                day: 18,
                headline: "MARKET CONTINUES RALLY ON WAR MOMENTUM",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 14251.64, hint: "War momentum is driving market higher.", actualChange: 0.05 },
                    { name: "Lockheed Martin (LMT)", price: 153.58, hint: "Defense stocks continue to lead rally.", actualChange: 0.08 },
                    { name: "Goldman Sachs (GS)", price: 112.48, hint: "Financial services continue strong performance.", actualChange: 0.05 },
                    { name: "Microsoft (MSFT)", price: 86.83, hint: "Tech stocks continue strong performance.", actualChange: 0.05 },
                    { name: "American Airlines (AAL)", price: 8.92, hint: "Airlines continue recovery.", actualChange: 0.10 }
                ]
            },
            {
                date: "October 10, 2001",
                day: 19,
                headline: "ECONOMIC DATA SHOWS RESILIENCE DESPITE ATTACKS",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 14964.22, hint: "Strong economic data shows American resilience.", actualChange: 0.05 },
                    { name: "Microsoft (MSFT)", price: 91.17, hint: "Tech stocks benefit from strong economic data.", actualChange: 0.05 },
                    { name: "Goldman Sachs (GS)", price: 118.10, hint: "Financial services benefit from economic resilience.", actualChange: 0.05 },
                    { name: "Lockheed Martin (LMT)", price: 161.26, hint: "Defense stocks remain strong.", actualChange: 0.05 },
                    { name: "Boeing (BA)", price: 58.82, hint: "Aerospace benefits from economic resilience.", actualChange: 0.05 }
                ]
            },
            {
                date: "October 11, 2001",
                day: 20,
                headline: "MARKET APPROACHES 15,000 AS RECOVERY ACCELERATES",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 15712.43, hint: "Approaching 15,000. Recovery is accelerating.", actualChange: 0.05 },
                    { name: "Lockheed Martin (LMT)", price: 169.32, hint: "Defense stocks continue to lead.", actualChange: 0.05 },
                    { name: "Goldman Sachs (GS)", price: 124.01, hint: "Financial services continue strong performance.", actualChange: 0.05 },
                    { name: "Microsoft (MSFT)", price: 95.73, hint: "Tech stocks continue strong performance.", actualChange: 0.05 },
                    { name: "American Airlines (AAL)", price: 9.81, hint: "Airlines continue recovery.", actualChange: 0.10 }
                ]
            },
            {
                date: "October 12, 2001",
                day: 21,
                headline: "MARKET BREAKS 16,000 AS CONFIDENCE REIGNS",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 16497.55, hint: "Breaking 16,000. Confidence is fully restored.", actualChange: 0.05 },
                    { name: "Lockheed Martin (LMT)", price: 177.79, hint: "Defense stocks are at new highs.", actualChange: 0.05 },
                    { name: "Goldman Sachs (GS)", price: 130.21, hint: "Financial services are at new highs.", actualChange: 0.05 },
                    { name: "Microsoft (MSFT)", price: 100.51, hint: "Tech stocks are at new highs.", actualChange: 0.05 },
                    { name: "Boeing (BA)", price: 64.70, hint: "Aerospace is at new highs.", actualChange: 0.05 }
                ]
            },
            {
                date: "October 15, 2001",
                day: 22,
                headline: "MARKET CONTINUES STRONG PERFORMANCE",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 17322.42, hint: "Strong performance continues. Recovery is complete.", actualChange: 0.05 },
                    { name: "Lockheed Martin (LMT)", price: 186.68, hint: "Defense stocks continue strong performance.", actualChange: 0.05 },
                    { name: "Goldman Sachs (GS)", price: 136.72, hint: "Financial services continue strong performance.", actualChange: 0.05 },
                    { name: "Microsoft (MSFT)", price: 105.54, hint: "Tech stocks continue strong performance.", actualChange: 0.05 },
                    { name: "American Airlines (AAL)", price: 10.79, hint: "Airlines continue recovery.", actualChange: 0.10 }
                ]
            },
            {
                date: "October 16, 2001",
                day: 23,
                headline: "MARKET SETS NEW RECORD HIGH POST-ATTACK",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 18188.54, hint: "New record high. Recovery is complete and strong.", actualChange: 0.05 },
                    { name: "Lockheed Martin (LMT)", price: 196.01, hint: "Defense stocks are at new highs.", actualChange: 0.05 },
                    { name: "Goldman Sachs (GS)", price: 143.56, hint: "Financial services are at new highs.", actualChange: 0.05 },
                    { name: "Microsoft (MSFT)", price: 110.82, hint: "Tech stocks are at new highs.", actualChange: 0.05 },
                    { name: "Boeing (BA)", price: 67.94, hint: "Aerospace is at new highs.", actualChange: 0.05 }
                ]
            },
            {
                date: "October 17, 2001",
                day: 24,
                headline: "MARKET CONTINUES MOMENTUM AS RECOVERY SOLIDIFIES",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 19097.97, hint: "Momentum continues. Recovery is solidifying.", actualChange: 0.05 },
                    { name: "Lockheed Martin (LMT)", price: 205.81, hint: "Defense stocks continue strong momentum.", actualChange: 0.05 },
                    { name: "Goldman Sachs (GS)", price: 150.74, hint: "Financial services continue strong momentum.", actualChange: 0.05 },
                    { name: "Microsoft (MSFT)", price: 116.36, hint: "Tech stocks continue strong momentum.", actualChange: 0.05 },
                    { name: "American Airlines (AAL)", price: 11.87, hint: "Airlines continue recovery momentum.", actualChange: 0.10 }
                ]
            },
            {
                date: "October 18, 2001",
                day: 25,
                headline: "MARKET RECOVERY COMPLETE - UP 100% FROM ATTACK LOW",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 20052.87, hint: "Recovery complete. Market is up 100% from attack low. American resilience has triumphed.", actualChange: 0.05 },
                    { name: "Lockheed Martin (LMT)", price: 216.10, hint: "Defense stocks have led the recovery. Up over 400% from attack low.", actualChange: 0.05 },
                    { name: "Goldman Sachs (GS)", price: 158.28, hint: "Financial services have fully recovered. Up over 100% from attack low.", actualChange: 0.05 },
                    { name: "Microsoft (MSFT)", price: 122.18, hint: "Tech stocks have fully recovered. Up over 100% from attack low.", actualChange: 0.05 },
                    { name: "American Airlines (AAL)", price: 13.06, hint: "Airlines have recovered with government support. Up over 100% from attack low.", actualChange: 0.10 }
                ]
            }
        ]
    },
    2008: {
        name: "Financial Crisis (2008)",
        startDate: "September 15, 2008",
        marketIndex: "Dow Jones",
        baseIndex: 10917,
        scenarios: [
            {
                date: "September 15, 2008",
                day: 1,
                headline: "LEHMAN BROTHERS FILES FOR BANKRUPTCY - LARGEST IN U.S. HISTORY",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 10917.51, hint: "This is a major financial crisis. The banking system is collapsing. Markets will likely fall further, but this could also be a historic buying opportunity.", actualChange: -0.35 },
                    { name: "Bank of America (BAC)", price: 33.74, hint: "Banks are in crisis. Bank of America might survive, but the entire sector is risky.", actualChange: -0.50 },
                    { name: "Goldman Sachs (GS)", price: 125.05, hint: "Even strong investment banks are vulnerable in this crisis.", actualChange: -0.40 }
                ]
            },
            {
                date: "September 29, 2008",
                day: 2,
                headline: "CONGRESS REJECTS $700B BAILOUT, DOW DROPS 777 POINTS",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 10365.45, hint: "Without government intervention, banks face collapse. This is a critical moment.", actualChange: -0.15 },
                    { name: "JPMorgan Chase (JPM)", price: 41.70, hint: "Strong banks like JPMorgan might survive, but uncertainty is extreme.", actualChange: -0.20 },
                    { name: "Wells Fargo (WFC)", price: 34.25, hint: "Regional banks are also at risk, but some may be more stable.", actualChange: -0.25 }
                ]
            },
            {
                date: "October 3, 2008",
                day: 3,
                headline: "CONGRESS PASSES $700B TARP BAILOUT, MARKETS RALLY",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 10325.38, hint: "Government intervention is happening. This provides some stability, but the crisis is far from over.", actualChange: 0.10 },
                    { name: "JPMorgan Chase (JPM)", price: 41.70, hint: "Strong banks like JPMorgan might survive and even thrive with government support.", actualChange: 0.20 },
                    { name: "Apple (AAPL)", price: 97.40, hint: "Tech stocks may recover faster than financials as they're less exposed to the banking crisis.", actualChange: 0.15 }
                ]
            },
            {
                date: "March 9, 2009",
                day: 4,
                headline: "MARKETS HIT BOTTOM - DOW DOWN 50% FROM PEAK",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 6547.05, hint: "This could be the bottom, or it could go lower. Historically, buying at market bottoms has been very profitable, but requires courage.", actualChange: 0.60 },
                    { name: "S&P 500", price: 676.53, hint: "The market has crashed dramatically. This could be a generational buying opportunity.", actualChange: 0.65 },
                    { name: "Bank of America (BAC)", price: 3.14, hint: "Banks are at rock bottom. If they survive, the upside is enormous, but the risk is also extreme.", actualChange: 0.80 },
                    { name: "JPMorgan Chase (JPM)", price: 16.68, hint: "Strong banks like JPMorgan may survive and recover strongly.", actualChange: 0.70 },
                    { name: "Apple (AAPL)", price: 97.40, hint: "Tech stocks may recover faster than financials.", actualChange: 0.50 }
                ]
            },
            {
                date: "October 6, 2008",
                day: 5,
                headline: "MARKET PLUNGES AS FEAR GRIPS WALL STREET",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 9955.50, hint: "Fear is gripping markets. The crisis is severe.", actualChange: -0.10 },
                    { name: "Bank of America (BAC)", price: 30.37, hint: "Banks are in freefall. Crisis is accelerating.", actualChange: -0.15 },
                    { name: "Goldman Sachs (GS)", price: 112.55, hint: "Even strong investment banks are vulnerable.", actualChange: -0.12 },
                    { name: "JPMorgan Chase (JPM)", price: 37.53, hint: "Strong banks may survive but face severe challenges.", actualChange: -0.10 },
                    { name: "Wells Fargo (WFC)", price: 30.83, hint: "Regional banks are also at risk.", actualChange: -0.12 }
                ]
            },
            {
                date: "October 7, 2008",
                day: 6,
                headline: "FED ANNOUNCES EMERGENCY MEASURES TO STABILIZE MARKETS",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 8960.95, hint: "Fed emergency measures may help but crisis is severe.", actualChange: 0.05 },
                    { name: "JPMorgan Chase (JPM)", price: 33.78, hint: "Fed support may help strong banks survive.", actualChange: 0.08 },
                    { name: "Goldman Sachs (GS)", price: 99.04, hint: "Fed support may help investment banks.", actualChange: 0.08 },
                    { name: "Bank of America (BAC)", price: 25.81, hint: "Fed support may help but challenges remain.", actualChange: 0.05 },
                    { name: "Apple (AAPL)", price: 92.53, hint: "Tech stocks may benefit from Fed support.", actualChange: 0.10 }
                ]
            },
            {
                date: "October 8, 2008",
                day: 7,
                headline: "GLOBAL CENTRAL BANKS COORDINATE RATE CUTS",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 9408.99, hint: "Global coordination is positive. Shows seriousness of crisis.", actualChange: 0.08 },
                    { name: "JPMorgan Chase (JPM)", price: 36.48, hint: "Global coordination may help banks.", actualChange: 0.10 },
                    { name: "Goldman Sachs (GS)", price: 106.96, hint: "Global coordination may help investment banks.", actualChange: 0.10 },
                    { name: "Bank of America (BAC)", price: 27.10, hint: "Global coordination may help but challenges remain.", actualChange: 0.08 },
                    { name: "Microsoft (MSFT)", price: 22.50, hint: "Tech stocks may benefit from global coordination.", actualChange: 0.12 }
                ]
            },
            {
                date: "October 9, 2008",
                day: 8,
                headline: "MARKET CONTINUES VOLATILITY AS UNCERTAINTY PERSISTS",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 8579.19, hint: "Volatility persists. Uncertainty remains extreme.", actualChange: -0.10 },
                    { name: "Bank of America (BAC)", price: 24.39, hint: "Banks remain volatile. Crisis is not over.", actualChange: -0.12 },
                    { name: "Goldman Sachs (GS)", price: 96.26, hint: "Investment banks remain volatile.", actualChange: -0.12 },
                    { name: "JPMorgan Chase (JPM)", price: 32.83, hint: "Even strong banks remain volatile.", actualChange: -0.10 },
                    { name: "Wells Fargo (WFC)", price: 27.75, hint: "Regional banks remain volatile.", actualChange: -0.12 }
                ]
            },
            {
                date: "October 10, 2008",
                day: 9,
                headline: "MARKET PLUNGES TO NEW LOWS AS PANIC ACCELERATES",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 7722.27, hint: "New lows. Panic is accelerating. Crisis is severe.", actualChange: -0.12 },
                    { name: "Bank of America (BAC)", price: 21.46, hint: "Banks are at new lows. Panic is severe.", actualChange: -0.15 },
                    { name: "Goldman Sachs (GS)", price: 84.71, hint: "Investment banks are at new lows.", actualChange: -0.15 },
                    { name: "JPMorgan Chase (JPM)", price: 29.55, hint: "Even strong banks are at new lows.", actualChange: -0.12 },
                    { name: "Wells Fargo (WFC)", price: 24.42, hint: "Regional banks are at new lows.", actualChange: -0.15 }
                ]
            },
            {
                date: "October 13, 2008",
                day: 10,
                headline: "MARKET RALLIES ON TARP BAILOUT HOPES",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 6794.40, hint: "TARP bailout hopes are driving rally. May provide stability.", actualChange: 0.15 },
                    { name: "JPMorgan Chase (JPM)", price: 33.99, hint: "TARP may help strong banks survive.", actualChange: 0.20 },
                    { name: "Goldman Sachs (GS)", price: 97.42, hint: "TARP may help investment banks.", actualChange: 0.20 },
                    { name: "Bank of America (BAC)", price: 24.68, hint: "TARP may help but challenges remain.", actualChange: 0.15 },
                    { name: "Apple (AAPL)", price: 101.89, hint: "Tech stocks may benefit from TARP stability.", actualChange: 0.15 }
                ]
            },
            {
                date: "October 14, 2008",
                day: 11,
                headline: "TARP BAILOUT DETAILS REVEALED - MARKETS RALLY",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 7814.56, hint: "TARP details are positive. Markets are rallying.", actualChange: 0.10 },
                    { name: "JPMorgan Chase (JPM)", price: 37.39, hint: "TARP details help strong banks.", actualChange: 0.15 },
                    { name: "Goldman Sachs (GS)", price: 107.16, hint: "TARP details help investment banks.", actualChange: 0.15 },
                    { name: "Bank of America (BAC)", price: 27.15, hint: "TARP details may help but challenges remain.", actualChange: 0.12 },
                    { name: "Microsoft (MSFT)", price: 25.20, hint: "Tech stocks benefit from TARP stability.", actualChange: 0.12 }
                ]
            },
            {
                date: "October 15, 2008",
                day: 12,
                headline: "MARKET VOLATILITY CONTINUES DESPITE TARP",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 7033.10, hint: "Volatility continues despite TARP. Crisis is not over.", actualChange: -0.10 },
                    { name: "Bank of America (BAC)", price: 23.90, hint: "Banks remain volatile despite TARP.", actualChange: -0.12 },
                    { name: "Goldman Sachs (GS)", price: 94.30, hint: "Investment banks remain volatile.", actualChange: -0.12 },
                    { name: "JPMorgan Chase (JPM)", price: 32.91, hint: "Even strong banks remain volatile.", actualChange: -0.12 },
                    { name: "Wells Fargo (WFC)", price: 21.50, hint: "Regional banks remain volatile.", actualChange: -0.12 }
                ]
            },
            {
                date: "October 16, 2008",
                day: 13,
                headline: "MARKET FINDS SUPPORT AS TARP TAKES EFFECT",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 6328.79, hint: "Finding support is positive. TARP may be working.", actualChange: 0.08 },
                    { name: "JPMorgan Chase (JPM)", price: 35.54, hint: "Strong banks are finding support with TARP.", actualChange: 0.10 },
                    { name: "Goldman Sachs (GS)", price: 101.73, hint: "Investment banks are finding support.", actualChange: 0.10 },
                    { name: "Bank of America (BAC)", price: 26.29, hint: "Banks are finding support but challenges remain.", actualChange: 0.08 },
                    { name: "Apple (AAPL)", price: 110.04, hint: "Tech stocks are finding support.", actualChange: 0.10 }
                ]
            },
            {
                date: "October 17, 2008",
                day: 14,
                headline: "MARKET CONTINUES DECLINE AS FEAR PERSISTS",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 5822.49, hint: "Decline continues. Fear persists despite TARP.", actualChange: -0.08 },
                    { name: "Bank of America (BAC)", price: 24.19, hint: "Banks continue to decline. Fear is severe.", actualChange: -0.10 },
                    { name: "Goldman Sachs (GS)", price: 93.59, hint: "Investment banks continue to decline.", actualChange: -0.10 },
                    { name: "JPMorgan Chase (JPM)", price: 32.69, hint: "Even strong banks continue to decline.", actualChange: -0.08 },
                    { name: "Wells Fargo (WFC)", price: 19.80, hint: "Regional banks continue to decline.", actualChange: -0.10 }
                ]
            },
            {
                date: "October 20, 2008",
                day: 15,
                headline: "MARKET HITS NEW LOW AS CRISIS DEEPENS",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 5357.89, hint: "New low. Crisis is deepening. Worst may be ahead.", actualChange: -0.10 },
                    { name: "Bank of America (BAC)", price: 21.77, hint: "Banks are at new lows. Crisis is severe.", actualChange: -0.12 },
                    { name: "Goldman Sachs (GS)", price: 84.23, hint: "Investment banks are at new lows.", actualChange: -0.12 },
                    { name: "JPMorgan Chase (JPM)", price: 30.08, hint: "Even strong banks are at new lows.", actualChange: -0.10 },
                    { name: "Wells Fargo (WFC)", price: 17.82, hint: "Regional banks are at new lows.", actualChange: -0.12 }
                ]
            },
            {
                date: "October 21, 2008",
                day: 16,
                headline: "MARKET RALLIES ON HOPES OF ADDITIONAL STIMULUS",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 4822.10, hint: "Rally on stimulus hopes. May provide more support.", actualChange: 0.12 },
                    { name: "JPMorgan Chase (JPM)", price: 33.09, hint: "Additional stimulus may help strong banks.", actualChange: 0.15 },
                    { name: "Goldman Sachs (GS)", price: 96.87, hint: "Additional stimulus may help investment banks.", actualChange: 0.15 },
                    { name: "Bank of America (BAC)", price: 24.38, hint: "Additional stimulus may help but challenges remain.", actualChange: 0.12 },
                    { name: "Apple (AAPL)", price: 121.04, hint: "Tech stocks may benefit from additional stimulus.", actualChange: 0.15 }
                ]
            },
            {
                date: "October 22, 2008",
                day: 17,
                headline: "MARKET CONTINUES VOLATILITY AS UNCERTAINTY REMAINS",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 4339.89, hint: "Volatility continues. Uncertainty remains extreme.", actualChange: -0.10 },
                    { name: "Bank of America (BAC)", price: 21.94, hint: "Banks remain volatile. Crisis is not over.", actualChange: -0.10 },
                    { name: "Goldman Sachs (GS)", price: 87.18, hint: "Investment banks remain volatile.", actualChange: -0.10 },
                    { name: "JPMorgan Chase (JPM)", price: 29.78, hint: "Even strong banks remain volatile.", actualChange: -0.10 },
                    { name: "Wells Fargo (WFC)", price: 16.04, hint: "Regional banks remain volatile.", actualChange: -0.10 }
                ]
            },
            {
                date: "October 23, 2008",
                day: 18,
                headline: "MARKET FINDS BOTTOM AS WORST FEARS SUBSIDE",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 3905.90, hint: "Finding bottom is positive. Worst fears may be subsiding.", actualChange: 0.10 },
                    { name: "JPMorgan Chase (JPM)", price: 32.76, hint: "Strong banks may have found bottom.", actualChange: 0.12 },
                    { name: "Goldman Sachs (GS)", price: 95.90, hint: "Investment banks may have found bottom.", actualChange: 0.12 },
                    { name: "Bank of America (BAC)", price: 24.13, hint: "Banks may have found bottom but challenges remain.", actualChange: 0.10 },
                    { name: "Apple (AAPL)", price: 133.14, hint: "Tech stocks may have found bottom.", actualChange: 0.12 }
                ]
            },
            {
                date: "October 24, 2008",
                day: 19,
                headline: "MARKET BEGINS SLOW RECOVERY",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 4296.49, hint: "Slow recovery is beginning. Bottom may be in.", actualChange: 0.08 },
                    { name: "JPMorgan Chase (JPM)", price: 36.04, hint: "Strong banks are beginning recovery.", actualChange: 0.10 },
                    { name: "Goldman Sachs (GS)", price: 105.49, hint: "Investment banks are beginning recovery.", actualChange: 0.10 },
                    { name: "Bank of America (BAC)", price: 26.54, hint: "Banks are beginning recovery but challenges remain.", actualChange: 0.08 },
                    { name: "Microsoft (MSFT)", price: 27.72, hint: "Tech stocks are beginning recovery.", actualChange: 0.10 }
                ]
            },
            {
                date: "October 27, 2008",
                day: 20,
                headline: "MARKET CONTINUES RECOVERY AS CONFIDENCE RETURNS",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 4726.14, hint: "Recovery continues. Confidence is returning.", actualChange: 0.08 },
                    { name: "JPMorgan Chase (JPM)", price: 39.64, hint: "Strong banks continue recovery.", actualChange: 0.10 },
                    { name: "Goldman Sachs (GS)", price: 116.04, hint: "Investment banks continue recovery.", actualChange: 0.10 },
                    { name: "Bank of America (BAC)", price: 29.19, hint: "Banks continue recovery but challenges remain.", actualChange: 0.08 },
                    { name: "Apple (AAPL)", price: 146.45, hint: "Tech stocks continue recovery.", actualChange: 0.10 }
                ]
            },
            {
                date: "October 28, 2008",
                day: 21,
                headline: "MARKET APPROACHES 5,000 AS RECOVERY ACCELERATES",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 5104.23, hint: "Approaching 5,000. Recovery is accelerating.", actualChange: 0.08 },
                    { name: "JPMorgan Chase (JPM)", price: 43.61, hint: "Strong banks are leading recovery.", actualChange: 0.10 },
                    { name: "Goldman Sachs (GS)", price: 127.64, hint: "Investment banks are leading recovery.", actualChange: 0.10 },
                    { name: "Bank of America (BAC)", price: 32.11, hint: "Banks are recovering but challenges remain.", actualChange: 0.08 },
                    { name: "Microsoft (MSFT)", price: 30.49, hint: "Tech stocks are recovering strongly.", actualChange: 0.10 }
                ]
            },
            {
                date: "October 29, 2008",
                day: 22,
                headline: "MARKET BREAKS 5,500 AS RECOVERY GAINS MOMENTUM",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 5512.57, hint: "Breaking 5,500. Recovery is gaining momentum.", actualChange: 0.08 },
                    { name: "JPMorgan Chase (JPM)", price: 47.97, hint: "Strong banks are leading recovery momentum.", actualChange: 0.10 },
                    { name: "Goldman Sachs (GS)", price: 140.40, hint: "Investment banks are leading recovery momentum.", actualChange: 0.10 },
                    { name: "Bank of America (BAC)", price: 35.32, hint: "Banks are recovering but challenges remain.", actualChange: 0.08 },
                    { name: "Apple (AAPL)", price: 161.10, hint: "Tech stocks are recovering with strong momentum.", actualChange: 0.10 }
                ]
            },
            {
                date: "October 30, 2008",
                day: 23,
                headline: "MARKET CONTINUES STRONG RECOVERY",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 5953.58, hint: "Strong recovery continues. Markets are resilient.", actualChange: 0.08 },
                    { name: "JPMorgan Chase (JPM)", price: 52.77, hint: "Strong banks continue strong recovery.", actualChange: 0.10 },
                    { name: "Goldman Sachs (GS)", price: 154.44, hint: "Investment banks continue strong recovery.", actualChange: 0.10 },
                    { name: "Bank of America (BAC)", price: 38.85, hint: "Banks continue recovery but challenges remain.", actualChange: 0.08 },
                    { name: "Microsoft (MSFT)", price: 33.54, hint: "Tech stocks continue strong recovery.", actualChange: 0.10 }
                ]
            },
            {
                date: "October 31, 2008",
                day: 24,
                headline: "MARKET APPROACHES 6,500 AS RECOVERY SOLIDIFIES",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 6429.87, hint: "Approaching 6,500. Recovery is solidifying.", actualChange: 0.08 },
                    { name: "JPMorgan Chase (JPM)", price: 58.05, hint: "Strong banks are leading recovery.", actualChange: 0.10 },
                    { name: "Goldman Sachs (GS)", price: 169.88, hint: "Investment banks are leading recovery.", actualChange: 0.10 },
                    { name: "Bank of America (BAC)", price: 42.74, hint: "Banks are recovering but challenges remain.", actualChange: 0.08 },
                    { name: "Apple (AAPL)", price: 177.21, hint: "Tech stocks are recovering strongly.", actualChange: 0.10 }
                ]
            },
            {
                date: "November 3, 2008",
                day: 25,
                headline: "MARKET RECOVERY CONTINUES - UP 200% FROM BOTTOM",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 6944.26, hint: "Recovery continues. Up 200% from bottom. Markets have shown resilience.", actualChange: 0.08 },
                    { name: "JPMorgan Chase (JPM)", price: 63.86, hint: "Strong banks have recovered strongly. Up over 300% from bottom.", actualChange: 0.10 },
                    { name: "Goldman Sachs (GS)", price: 186.87, hint: "Investment banks have recovered strongly. Up over 200% from bottom.", actualChange: 0.10 },
                    { name: "Bank of America (BAC)", price: 47.01, hint: "Banks have recovered but challenges remain. Up over 1400% from bottom.", actualChange: 0.08 },
                    { name: "Apple (AAPL)", price: 194.93, hint: "Tech stocks have recovered strongly. Up over 100% from bottom.", actualChange: 0.10 }
                ]
            }
        ]
    },
    eurozone: {
        name: "Eurozone Crisis (2011)",
        startDate: "May 2, 2011",
        marketIndex: "Euro Stoxx 50",
        baseIndex: 2800,
        scenarios: [
            {
                date: "May 2, 2011",
                day: 1,
                headline: "GREECE BAILOUT CONCERNS MOUNT AS DEBT CRISIS DEEPENS",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Euro Stoxx 50", price: 2800, hint: "The Eurozone debt crisis is escalating. Greece may default, threatening the entire euro project.", actualChange: -0.08 },
                    { name: "Deutsche Bank (DB)", price: 42.50, hint: "European banks are heavily exposed to sovereign debt. A Greek default could be catastrophic.", actualChange: -0.15 },
                    { name: "SAP (SAP)", price: 48.20, hint: "German tech companies may be more resilient than financials.", actualChange: -0.10 },
                    { name: "BNP Paribas (BNP)", price: 52.30, hint: "French banks are heavily exposed to Greek debt.", actualChange: -0.18 },
                    { name: "Siemens (SIEGY)", price: 95.50, hint: "German industrials may be more resilient.", actualChange: -0.08 }
                ]
            },
            {
                date: "May 9, 2011",
                day: 2,
                headline: "EUROZONE MARKETS PLUNGE AS GREEK DEFAULT FEARS MOUNT",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Euro Stoxx 50", price: 2576.00, hint: "Markets are plunging. Greek default fears are mounting.", actualChange: -0.12 },
                    { name: "Deutsche Bank (DB)", price: 36.13, hint: "European banks are in freefall. Greek default would be catastrophic.", actualChange: -0.20 },
                    { name: "BNP Paribas (BNP)", price: 42.89, hint: "French banks are collapsing on Greek default fears.", actualChange: -0.25 },
                    { name: "SAP (SAP)", price: 43.38, hint: "German tech companies are falling but more resilient.", actualChange: -0.12 },
                    { name: "Siemens (SIEGY)", price: 87.86, hint: "German industrials are falling but more stable.", actualChange: -0.10 }
                ]
            },
            {
                date: "May 16, 2011",
                day: 3,
                headline: "EUROZONE LEADERS RUSH TO PREVENT GREEK DEFAULT",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Euro Stoxx 50", price: 2266.88, hint: "Leaders are rushing to prevent default. May provide stability.", actualChange: 0.08 },
                    { name: "Deutsche Bank (DB)", price: 39.02, hint: "Preventing default may help European banks.", actualChange: 0.10 },
                    { name: "BNP Paribas (BNP)", price: 46.32, hint: "Preventing default may help French banks.", actualChange: 0.10 },
                    { name: "SAP (SAP)", price: 47.72, hint: "German tech companies may benefit from stability.", actualChange: 0.08 },
                    { name: "Siemens (SIEGY)", price: 96.65, hint: "German industrials may benefit from stability.", actualChange: 0.08 }
                ]
            },
            {
                date: "May 23, 2011",
                day: 4,
                headline: "GREEK BAILOUT PACKAGE ANNOUNCED - MARKETS RALLY",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Euro Stoxx 50", price: 2448.23, hint: "Bailout package is positive. Markets are rallying.", actualChange: 0.10 },
                    { name: "Deutsche Bank (DB)", price: 42.92, hint: "Bailout package helps European banks.", actualChange: 0.15 },
                    { name: "BNP Paribas (BNP)", price: 50.95, hint: "Bailout package helps French banks.", actualChange: 0.15 },
                    { name: "SAP (SAP)", price: 52.49, hint: "German tech companies benefit from stability.", actualChange: 0.10 },
                    { name: "Siemens (SIEGY)", price: 106.32, hint: "German industrials benefit from stability.", actualChange: 0.10 }
                ]
            },
            {
                date: "May 30, 2011",
                day: 5,
                headline: "PORTUGAL SEEKS BAILOUT AS CRISIS SPREADS",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Euro Stoxx 50", price: 2203.41, hint: "Portugal seeking bailout shows crisis is spreading.", actualChange: -0.12 },
                    { name: "Deutsche Bank (DB)", price: 37.77, hint: "Crisis spreading hurts European banks.", actualChange: -0.15 },
                    { name: "BNP Paribas (BNP)", price: 44.84, hint: "Crisis spreading hurts French banks.", actualChange: -0.15 },
                    { name: "SAP (SAP)", price: 47.24, hint: "German tech companies are affected but more resilient.", actualChange: -0.10 },
                    { name: "Siemens (SIEGY)", price: 95.69, hint: "German industrials are affected but more stable.", actualChange: -0.10 }
                ]
            },
            {
                date: "June 6, 2011",
                day: 6,
                headline: "SPAIN AND ITALY FEARS MOUNT AS CRISIS DEEPENS",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Euro Stoxx 50", price: 1939.00, hint: "Spain and Italy fears show crisis is deepening. This is critical.", actualChange: -0.15 },
                    { name: "Deutsche Bank (DB)", price: 32.11, hint: "Spain and Italy fears are crushing European banks.", actualChange: -0.20 },
                    { name: "BNP Paribas (BNP)", price: 38.11, hint: "Spain and Italy fears are crushing French banks.", actualChange: -0.20 },
                    { name: "SAP (SAP)", price: 42.52, hint: "German tech companies are falling but more resilient.", actualChange: -0.12 },
                    { name: "Siemens (SIEGY)", price: 84.12, hint: "German industrials are falling but more stable.", actualChange: -0.12 }
                ]
            },
            {
                date: "June 13, 2011",
                day: 7,
                headline: "ECB INTERVENES TO SUPPORT EUROZONE BANKS",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Euro Stoxx 50", price: 1706.32, hint: "ECB intervention may help but crisis is severe.", actualChange: 0.10 },
                    { name: "Deutsche Bank (DB)", price: 35.32, hint: "ECB intervention may help European banks.", actualChange: 0.15 },
                    { name: "BNP Paribas (BNP)", price: 41.92, hint: "ECB intervention may help French banks.", actualChange: 0.15 },
                    { name: "SAP (SAP)", price: 46.77, hint: "German tech companies may benefit from ECB support.", actualChange: 0.10 },
                    { name: "Siemens (SIEGY)", price: 92.53, hint: "German industrials may benefit from ECB support.", actualChange: 0.10 }
                ]
            },
            {
                date: "June 20, 2011",
                day: 8,
                headline: "EUROZONE SUMMIT FAILS TO RESOLVE CRISIS",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Euro Stoxx 50", price: 1535.69, hint: "Summit failure shows crisis is not easily resolved.", actualChange: -0.10 },
                    { name: "Deutsche Bank (DB)", price: 31.79, hint: "Summit failure hurts European banks.", actualChange: -0.12 },
                    { name: "BNP Paribas (BNP)", price: 36.89, hint: "Summit failure hurts French banks.", actualChange: -0.12 },
                    { name: "SAP (SAP)", price: 42.09, hint: "German tech companies are affected but more resilient.", actualChange: -0.10 },
                    { name: "Siemens (SIEGY)", price: 83.28, hint: "German industrials are affected but more stable.", actualChange: -0.10 }
                ]
            },
            {
                date: "June 27, 2011",
                day: 9,
                headline: "GREEK AUSTERITY PROTESTS INTENSIFY",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Euro Stoxx 50", price: 1382.12, hint: "Austerity protests show crisis is social as well as financial.", actualChange: -0.10 },
                    { name: "Deutsche Bank (DB)", price: 28.61, hint: "Protests show crisis is deepening. Banks are at risk.", actualChange: -0.12 },
                    { name: "BNP Paribas (BNP)", price: 32.46, hint: "Protests show crisis is deepening. French banks at risk.", actualChange: -0.12 },
                    { name: "SAP (SAP)", price: 37.88, hint: "German tech companies are affected but more resilient.", actualChange: -0.10 },
                    { name: "Siemens (SIEGY)", price: 74.95, hint: "German industrials are affected but more stable.", actualChange: -0.10 }
                ]
            },
            {
                date: "July 4, 2011",
                day: 10,
                headline: "ITALY BOND YIELDS SPIKE AS CRISIS SPREADS",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Euro Stoxx 50", price: 1243.91, hint: "Italy bond yields spiking shows crisis is spreading to core Eurozone.", actualChange: -0.12 },
                    { name: "Deutsche Bank (DB)", price: 25.18, hint: "Italy crisis is crushing European banks.", actualChange: -0.15 },
                    { name: "BNP Paribas (BNP)", price: 28.57, hint: "Italy crisis is crushing French banks.", actualChange: -0.15 },
                    { name: "SAP (SAP)", price: 34.09, hint: "German tech companies are falling but more resilient.", actualChange: -0.12 },
                    { name: "Siemens (SIEGY)", price: 67.46, hint: "German industrials are falling but more stable.", actualChange: -0.12 }
                ]
            },
            {
                date: "July 11, 2011",
                day: 11,
                headline: "ECB RAISES RATES DESPITE CRISIS - MARKETS PLUNGE",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Euro Stoxx 50", price: 1094.64, hint: "ECB raising rates during crisis is devastating. Markets are plunging.", actualChange: -0.15 },
                    { name: "Deutsche Bank (DB)", price: 21.40, hint: "ECB rate hike is crushing European banks.", actualChange: -0.20 },
                    { name: "BNP Paribas (BNP)", price: 24.28, hint: "ECB rate hike is crushing French banks.", actualChange: -0.20 },
                    { name: "SAP (SAP)", price: 30.00, hint: "German tech companies are falling but more resilient.", actualChange: -0.15 },
                    { name: "Siemens (SIEGY)", price: 59.34, hint: "German industrials are falling but more stable.", actualChange: -0.15 }
                ]
            },
            {
                date: "July 18, 2011",
                day: 12,
                headline: "EUROZONE SUMMIT REACHES DEAL ON GREEK BAILOUT",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Euro Stoxx 50", price: 963.28, hint: "Deal on Greek bailout is positive. May provide stability.", actualChange: 0.12 },
                    { name: "Deutsche Bank (DB)", price: 23.97, hint: "Greek bailout deal may help European banks.", actualChange: 0.15 },
                    { name: "BNP Paribas (BNP)", price: 27.19, hint: "Greek bailout deal may help French banks.", actualChange: 0.15 },
                    { name: "SAP (SAP)", price: 33.60, hint: "German tech companies may benefit from stability.", actualChange: 0.12 },
                    { name: "Siemens (SIEGY)", price: 66.51, hint: "German industrials may benefit from stability.", actualChange: 0.12 }
                ]
            },
            {
                date: "July 25, 2011",
                day: 13,
                headline: "MARKET RALLIES ON BAILOUT DEAL BUT CONCERNS REMAIN",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Euro Stoxx 50", price: 1078.88, hint: "Rally is positive but structural problems remain.", actualChange: 0.05 },
                    { name: "Deutsche Bank (DB)", price: 25.17, hint: "European banks are rallying but challenges remain.", actualChange: 0.05 },
                    { name: "BNP Paribas (BNP)", price: 28.55, hint: "French banks are rallying but challenges remain.", actualChange: 0.05 },
                    { name: "SAP (SAP)", price: 37.68, hint: "German tech companies are rallying.", actualChange: 0.05 },
                    { name: "Siemens (SIEGY)", price: 74.50, hint: "German industrials are rallying.", actualChange: 0.05 }
                ]
            },
            {
                date: "August 1, 2011",
                day: 14,
                headline: "ITALY BOND YIELDS CONTINUE TO RISE",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Euro Stoxx 50", price: 1024.93, hint: "Italy bond yields rising shows crisis is not resolved.", actualChange: -0.05 },
                    { name: "Deutsche Bank (DB)", price: 23.91, hint: "Italy crisis continues to hurt European banks.", actualChange: -0.05 },
                    { name: "BNP Paribas (BNP)", price: 27.12, hint: "Italy crisis continues to hurt French banks.", actualChange: -0.05 },
                    { name: "SAP (SAP)", price: 35.80, hint: "German tech companies are affected but more resilient.", actualChange: -0.05 },
                    { name: "Siemens (SIEGY)", price: 70.78, hint: "German industrials are affected but more stable.", actualChange: -0.05 }
                ]
            },
            {
                date: "August 8, 2011",
                day: 15,
                headline: "ECB BEGINS BUYING ITALIAN BONDS",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Euro Stoxx 50", price: 973.68, hint: "ECB buying Italian bonds may help but is controversial.", actualChange: 0.08 },
                    { name: "Deutsche Bank (DB)", price: 25.82, hint: "ECB intervention may help European banks.", actualChange: 0.10 },
                    { name: "BNP Paribas (BNP)", price: 29.29, hint: "ECB intervention may help French banks.", actualChange: 0.10 },
                    { name: "SAP (SAP)", price: 37.59, hint: "German tech companies may benefit from ECB support.", actualChange: 0.08 },
                    { name: "Siemens (SIEGY)", price: 74.42, hint: "German industrials may benefit from ECB support.", actualChange: 0.08 }
                ]
            },
            {
                date: "August 15, 2011",
                day: 16,
                headline: "MARKET STABILIZES AS ECB INTERVENTION TAKES HOLD",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Euro Stoxx 50", price: 1051.58, hint: "Stabilization is positive. ECB intervention may be working.", actualChange: 0.05 },
                    { name: "Deutsche Bank (DB)", price: 27.11, hint: "European banks are stabilizing with ECB support.", actualChange: 0.05 },
                    { name: "BNP Paribas (BNP)", price: 30.75, hint: "French banks are stabilizing with ECB support.", actualChange: 0.05 },
                    { name: "SAP (SAP)", price: 40.46, hint: "German tech companies are stabilizing.", actualChange: 0.05 },
                    { name: "Siemens (SIEGY)", price: 78.14, hint: "German industrials are stabilizing.", actualChange: 0.05 }
                ]
            },
            {
                date: "August 22, 2011",
                day: 17,
                headline: "SPAIN BOND YIELDS SPIKE AS CRISIS DEEPENS",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Euro Stoxx 50", price: 998.00, hint: "Spain bond yields spiking shows crisis is deepening.", actualChange: -0.08 },
                    { name: "Deutsche Bank (DB)", price: 24.94, hint: "Spain crisis is hurting European banks.", actualChange: -0.10 },
                    { name: "BNP Paribas (BNP)", price: 28.29, hint: "Spain crisis is hurting French banks.", actualChange: -0.10 },
                    { name: "SAP (SAP)", price: 38.44, hint: "German tech companies are affected but more resilient.", actualChange: -0.08 },
                    { name: "Siemens (SIEGY)", price: 75.99, hint: "German industrials are affected but more stable.", actualChange: -0.08 }
                ]
            },
            {
                date: "August 29, 2011",
                day: 18,
                headline: "ECB EXPANDS BOND BUYING TO SPAIN",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Euro Stoxx 50", price: 918.16, hint: "ECB expanding bond buying may help but shows crisis severity.", actualChange: 0.10 },
                    { name: "Deutsche Bank (DB)", price: 27.43, hint: "ECB expansion may help European banks.", actualChange: 0.12 },
                    { name: "BNP Paribas (BNP)", price: 31.12, hint: "ECB expansion may help French banks.", actualChange: 0.12 },
                    { name: "SAP (SAP)", price: 42.29, hint: "German tech companies may benefit from ECB expansion.", actualChange: 0.10 },
                    { name: "Siemens (SIEGY)", price: 83.51, hint: "German industrials may benefit from ECB expansion.", actualChange: 0.10 }
                ]
            },
            {
                date: "September 5, 2011",
                day: 19,
                headline: "MARKET CONTINUES VOLATILITY AS CRISIS PERSISTS",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Euro Stoxx 50", price: 1009.98, hint: "Volatility continues. Crisis persists despite interventions.", actualChange: 0.05 },
                    { name: "Deutsche Bank (DB)", price: 28.80, hint: "European banks remain volatile.", actualChange: 0.05 },
                    { name: "BNP Paribas (BNP)", price: 32.68, hint: "French banks remain volatile.", actualChange: 0.05 },
                    { name: "SAP (SAP)", price: 46.52, hint: "German tech companies remain volatile but more resilient.", actualChange: 0.05 },
                    { name: "Siemens (SIEGY)", price: 91.86, hint: "German industrials remain volatile but more stable.", actualChange: 0.05 }
                ]
            },
            {
                date: "September 12, 2011",
                day: 20,
                headline: "GREEK DEFAULT FEARS RETURN AS AUSTERITY FAILS",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Euro Stoxx 50", price: 959.48, hint: "Greek default fears returning shows crisis is not resolved.", actualChange: -0.05 },
                    { name: "Deutsche Bank (DB)", price: 27.36, hint: "Greek default fears hurt European banks.", actualChange: -0.05 },
                    { name: "BNP Paribas (BNP)", price: 31.05, hint: "Greek default fears hurt French banks.", actualChange: -0.05 },
                    { name: "SAP (SAP)", price: 44.19, hint: "German tech companies are affected but more resilient.", actualChange: -0.05 },
                    { name: "Siemens (SIEGY)", price: 87.27, hint: "German industrials are affected but more stable.", actualChange: -0.05 }
                ]
            },
            {
                date: "September 19, 2011",
                day: 21,
                headline: "EUROZONE LEADERS STRUGGLE TO FIND SOLUTION",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Euro Stoxx 50", price: 911.50, hint: "Leaders struggling shows crisis is complex and difficult to solve.", actualChange: -0.05 },
                    { name: "Deutsche Bank (DB)", price: 25.99, hint: "Lack of solution hurts European banks.", actualChange: -0.05 },
                    { name: "BNP Paribas (BNP)", price: 29.50, hint: "Lack of solution hurts French banks.", actualChange: -0.05 },
                    { name: "SAP (SAP)", price: 41.98, hint: "German tech companies are affected but more resilient.", actualChange: -0.05 },
                    { name: "Siemens (SIEGY)", price: 82.91, hint: "German industrials are affected but more stable.", actualChange: -0.05 }
                ]
            },
            {
                date: "September 26, 2011",
                day: 22,
                headline: "MARKET FINDS BOTTOM AS WORST FEARS SUBSIDE",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Euro Stoxx 50", price: 865.93, hint: "Finding bottom is positive. Worst fears may be subsiding.", actualChange: 0.08 },
                    { name: "Deutsche Bank (DB)", price: 28.07, hint: "European banks may have found bottom.", actualChange: 0.10 },
                    { name: "BNP Paribas (BNP)", price: 31.86, hint: "French banks may have found bottom.", actualChange: 0.10 },
                    { name: "SAP (SAP)", price: 45.34, hint: "German tech companies may have found bottom.", actualChange: 0.08 },
                    { name: "Siemens (SIEGY)", price: 89.54, hint: "German industrials may have found bottom.", actualChange: 0.08 }
                ]
            },
            {
                date: "October 3, 2011",
                day: 23,
                headline: "MARKET BEGINS SLOW RECOVERY",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Euro Stoxx 50", price: 935.20, hint: "Slow recovery is beginning. Bottom may be in.", actualChange: 0.05 },
                    { name: "Deutsche Bank (DB)", price: 29.47, hint: "European banks are beginning recovery.", actualChange: 0.05 },
                    { name: "BNP Paribas (BNP)", price: 33.45, hint: "French banks are beginning recovery.", actualChange: 0.05 },
                    { name: "SAP (SAP)", price: 48.97, hint: "German tech companies are beginning recovery.", actualChange: 0.05 },
                    { name: "Siemens (SIEGY)", price: 96.68, hint: "German industrials are beginning recovery.", actualChange: 0.05 }
                ]
            },
            {
                date: "October 10, 2011",
                day: 24,
                headline: "EUROZONE CRISIS ENTERS STABILIZATION PHASE",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Euro Stoxx 50", price: 1009.02, hint: "Stabilization phase has begun. Crisis may be contained.", actualChange: 0.05 },
                    { name: "Deutsche Bank (DB)", price: 30.94, hint: "European banks are stabilizing.", actualChange: 0.05 },
                    { name: "BNP Paribas (BNP)", price: 35.12, hint: "French banks are stabilizing.", actualChange: 0.05 },
                    { name: "SAP (SAP)", price: 52.91, hint: "German tech companies are stabilizing.", actualChange: 0.05 },
                    { name: "Siemens (SIEGY)", price: 104.51, hint: "German industrials are stabilizing.", actualChange: 0.05 }
                ]
            },
            {
                date: "October 17, 2011",
                day: 25,
                headline: "EUROZONE CRISIS STABILIZES BUT LONG ROAD AHEAD",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Euro Stoxx 50", price: 1089.74, hint: "Crisis has stabilized but long road to recovery ahead. Structural problems remain.", actualChange: 0.05 },
                    { name: "Deutsche Bank (DB)", price: 32.49, hint: "European banks have stabilized but face long recovery.", actualChange: 0.05 },
                    { name: "BNP Paribas (BNP)", price: 36.88, hint: "French banks have stabilized but face long recovery.", actualChange: 0.05 },
                    { name: "SAP (SAP)", price: 57.15, hint: "German tech companies have stabilized and may recover faster.", actualChange: 0.05 },
                    { name: "Siemens (SIEGY)", price: 112.87, hint: "German industrials have stabilized and may recover faster.", actualChange: 0.05 }
                ]
            }
        ]
    },
    covid: {
        name: "COVID-19 Pandemic (2020)",
        startDate: "March 13, 2020",
        marketIndex: "Dow Jones",
        baseIndex: 21200,
        scenarios: [
            {
                date: "March 13, 2020",
                day: 1,
                headline: "NBA SUSPENDS SEASON AS COVID-19 SPREADS, MARKETS CRASH",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 21200.62, hint: "This is unprecedented. The entire economy is shutting down. Markets are panicking. This could get much worse, or it could be a buying opportunity if you believe in recovery.", actualChange: -0.12 },
                    { name: "Apple (AAPL)", price: 242.21, hint: "Apple is a strong company, but consumer spending will drop. However, tech might recover faster.", actualChange: 0.30 },
                    { name: "Zoom (ZM)", price: 108.50, hint: "Remote work companies may actually benefit from the pandemic.", actualChange: 0.45 }
                ]
            },
            {
                date: "March 16, 2020",
                day: 2,
                headline: "FED CUTS RATES TO ZERO, ANNOUNCES MASSIVE STIMULUS",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 20168.55, hint: "Fed intervention is massive. This shows they'll do whatever it takes. Markets may stabilize.", actualChange: 0.05 },
                    { name: "Amazon (AMZN)", price: 1807.84, hint: "Amazon benefits from people staying home and shopping online. This could be a smart investment.", actualChange: 0.45 },
                    { name: "Netflix (NFLX)", price: 350.25, hint: "Streaming services benefit from people staying home.", actualChange: 0.50 }
                ]
            },
            {
                date: "March 23, 2020",
                day: 3,
                headline: "MARKETS HIT LOWEST POINT, DOW BELOW 19,000",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 18591.93, hint: "This may be the bottom. The Fed's actions and eventual recovery could make this a buying opportunity.", actualChange: 0.15 },
                    { name: "Tesla (TSLA)", price: 126.36, hint: "Tesla is volatile but represents the future. The recovery is beginning, but uncertainty remains.", actualChange: 0.80 },
                    { name: "Microsoft (MSFT)", price: 135.42, hint: "Microsoft's cloud services benefit from remote work. Strong company in a weak market.", actualChange: 0.40 },
                    { name: "Amazon (AMZN)", price: 1807.84, hint: "Amazon benefits from people staying home. This could be a smart investment.", actualChange: 0.45 },
                    { name: "Netflix (NFLX)", price: 350.25, hint: "Streaming services benefit from people staying home.", actualChange: 0.50 }
                ]
            },
            {
                date: "March 24, 2020",
                day: 4,
                headline: "MARKET RALLIES 11% AS STIMULUS HOPES RISE",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 21381.72, hint: "Massive rally on stimulus hopes. Recovery may be beginning.", actualChange: 0.12 },
                    { name: "Apple (AAPL)", price: 271.28, hint: "Tech stocks are leading the rally. Stimulus helps.", actualChange: 0.25 },
                    { name: "Microsoft (MSFT)", price: 151.67, hint: "Microsoft is leading the tech rally.", actualChange: 0.30 },
                    { name: "Amazon (AMZN)", price: 1968.89, hint: "Amazon is rallying strongly on stimulus hopes.", actualChange: 0.35 },
                    { name: "Zoom (ZM)", price: 157.33, hint: "Zoom is rallying as remote work becomes permanent.", actualChange: 0.50 }
                ]
            },
            {
                date: "March 25, 2020",
                day: 5,
                headline: "CONGRESS PASSES $2 TRILLION STIMULUS PACKAGE",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 23931.53, hint: "Massive stimulus package is positive. Markets are responding.", actualChange: 0.10 },
                    { name: "JPMorgan Chase (JPM)", price: 95.50, hint: "Banks benefit from stimulus package.", actualChange: 0.15 },
                    { name: "Apple (AAPL)", price: 298.41, hint: "Tech stocks benefit from stimulus.", actualChange: 0.20 },
                    { name: "Amazon (AMZN)", price: 2165.78, hint: "Amazon benefits from stimulus and remote work.", actualChange: 0.30 },
                    { name: "Tesla (TSLA)", price: 227.45, hint: "Tesla is rallying on stimulus and future outlook.", actualChange: 0.60 }
                ]
            },
            {
                date: "March 26, 2020",
                day: 6,
                headline: "UNEMPLOYMENT CLAIMS SURGE TO RECORD HIGH",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 26324.68, hint: "Record unemployment is concerning but expected. Markets may have priced it in.", actualChange: -0.05 },
                    { name: "Walmart (WMT)", price: 118.50, hint: "Walmart benefits from essential business status.", actualChange: 0.10 },
                    { name: "Amazon (AMZN)", price: 2057.49, hint: "Amazon benefits from increased online shopping.", actualChange: -0.05 },
                    { name: "Apple (AAPL)", price: 283.49, hint: "Tech stocks are affected but more resilient.", actualChange: -0.05 },
                    { name: "Microsoft (MSFT)", price: 144.09, hint: "Microsoft is more resilient to unemployment concerns.", actualChange: -0.05 }
                ]
            },
            {
                date: "March 27, 2020",
                day: 7,
                headline: "MARKET CONTINUES RECOVERY AS STIMULUS TAKES EFFECT",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 25008.45, hint: "Recovery continues. Stimulus is taking effect.", actualChange: 0.08 },
                    { name: "Apple (AAPL)", price: 306.17, hint: "Tech stocks continue recovery.", actualChange: 0.10 },
                    { name: "Microsoft (MSFT)", price: 155.62, hint: "Microsoft continues recovery.", actualChange: 0.10 },
                    { name: "Amazon (AMZN)", price: 2160.37, hint: "Amazon continues recovery.", actualChange: 0.10 },
                    { name: "Zoom (ZM)", price: 236.00, hint: "Zoom continues strong recovery.", actualChange: 0.40 }
                ]
            },
            {
                date: "March 30, 2020",
                day: 8,
                headline: "MARKET APPROACHES 26,000 AS RECOVERY ACCELERATES",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 27000.92, hint: "Approaching 26,000. Recovery is accelerating.", actualChange: 0.08 },
                    { name: "Tesla (TSLA)", price: 363.92, hint: "Tesla is leading the recovery. Future-focused stocks are rallying.", actualChange: 0.50 },
                    { name: "Apple (AAPL)", price: 330.66, hint: "Tech stocks are leading recovery.", actualChange: 0.10 },
                    { name: "Microsoft (MSFT)", price: 168.07, hint: "Microsoft is leading tech recovery.", actualChange: 0.10 },
                    { name: "Amazon (AMZN)", price: 2336.00, hint: "Amazon is leading recovery.", actualChange: 0.10 }
                ]
            },
            {
                date: "March 31, 2020",
                day: 9,
                headline: "QUARTER ENDS WITH STRONG RECOVERY",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 29161.59, hint: "Strong recovery to end quarter. Markets are resilient.", actualChange: 0.05 },
                    { name: "JPMorgan Chase (JPM)", price: 100.28, hint: "Banks are recovering with market.", actualChange: 0.05 },
                    { name: "Apple (AAPL)", price: 363.69, hint: "Tech stocks are ending quarter strong.", actualChange: 0.10 },
                    { name: "Microsoft (MSFT)", price: 184.88, hint: "Microsoft is ending quarter strong.", actualChange: 0.10 },
                    { name: "Netflix (NFLX)", price: 385.28, hint: "Streaming services are ending quarter strong.", actualChange: 0.10 }
                ]
            },
            {
                date: "April 1, 2020",
                day: 10,
                headline: "APRIL BEGINS WITH CONTINUED MARKET STRENGTH",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 30595.67, hint: "April begins strong. Recovery momentum continues.", actualChange: 0.05 },
                    { name: "Tesla (TSLA)", price: 382.18, hint: "Tesla continues strong performance.", actualChange: 0.40 },
                    { name: "Amazon (AMZN)", price: 2451.60, hint: "Amazon continues strong performance.", actualChange: 0.08 },
                    { name: "Zoom (ZM)", price: 330.40, hint: "Zoom continues to soar on remote work demand.", actualChange: 0.40 },
                    { name: "Microsoft (MSFT)", price: 194.12, hint: "Microsoft continues strong performance.", actualChange: 0.08 }
                ]
            },
            {
                date: "April 2, 2020",
                day: 11,
                headline: "UNEMPLOYMENT HITS 10% AS LOCKDOWNS CONTINUE",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 29066.45, hint: "10% unemployment is severe but markets may have priced it in.", actualChange: -0.02 },
                    { name: "Walmart (WMT)", price: 116.13, hint: "Walmart benefits from essential business status.", actualChange: 0.05 },
                    { name: "Amazon (AMZN)", price: 2254.47, hint: "Amazon benefits from increased online shopping.", actualChange: -0.08 },
                    { name: "Apple (AAPL)", price: 345.50, hint: "Tech stocks are more resilient to unemployment.", actualChange: -0.05 },
                    { name: "Microsoft (MSFT)", price: 178.59, hint: "Microsoft is resilient to unemployment concerns.", actualChange: -0.08 }
                ]
            },
            {
                date: "April 3, 2020",
                day: 12,
                headline: "MARKET CONTINUES STRENGTH DESPITE ECONOMIC DATA",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 29657.78, hint: "Market strength despite bad data shows forward-looking optimism.", actualChange: 0.05 },
                    { name: "Tesla (TSLA)", price: 401.29, hint: "Tesla continues strong despite economic concerns.", actualChange: 0.30 },
                    { name: "Apple (AAPL)", price: 362.78, hint: "Tech stocks continue strong despite economic data.", actualChange: 0.05 },
                    { name: "Microsoft (MSFT)", price: 192.88, hint: "Microsoft continues strong despite economic data.", actualChange: 0.08 },
                    { name: "Zoom (ZM)", price: 462.56, hint: "Zoom continues to soar despite economic concerns.", actualChange: 0.40 }
                ]
            },
            {
                date: "April 6, 2020",
                day: 13,
                headline: "MARKET APPROACHES 30,000 AS RECOVERY CONTINUES",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 31116.67, hint: "Approaching 30,000. Recovery is strong.", actualChange: 0.08 },
                    { name: "Apple (AAPL)", price: 391.80, hint: "Tech stocks are leading recovery.", actualChange: 0.10 },
                    { name: "Microsoft (MSFT)", price: 208.31, hint: "Microsoft is leading tech recovery.", actualChange: 0.10 },
                    { name: "Amazon (AMZN)", price: 2434.20, hint: "Amazon is leading recovery.", actualChange: 0.10 },
                    { name: "Tesla (TSLA)", price: 521.68, hint: "Tesla is leading recovery with future-focused outlook.", actualChange: 0.30 }
                ]
            },
            {
                date: "April 7, 2020",
                day: 14,
                headline: "MARKET BREAKS 30,000 AS OPTIMISM GROWS",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 33600.00, hint: "Breaking 30,000. Optimism is growing. Recovery is strong.", actualChange: 0.08 },
                    { name: "JPMorgan Chase (JPM)", price: 108.30, hint: "Banks are recovering strongly.", actualChange: 0.10 },
                    { name: "Apple (AAPL)", price: 423.14, hint: "Tech stocks are at new highs.", actualChange: 0.10 },
                    { name: "Microsoft (MSFT)", price: 224.97, hint: "Microsoft is at new highs.", actualChange: 0.10 },
                    { name: "Amazon (AMZN)", price: 2677.62, hint: "Amazon is at new highs.", actualChange: 0.10 }
                ]
            },
            {
                date: "April 8, 2020",
                day: 15,
                headline: "FED ANNOUNCES ADDITIONAL STIMULUS MEASURES",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 36288.00, hint: "Additional Fed stimulus is positive. Markets are responding.", actualChange: 0.08 },
                    { name: "Tesla (TSLA)", price: 678.18, hint: "Tesla benefits from additional stimulus.", actualChange: 0.30 },
                    { name: "Apple (AAPL)", price: 456.99, hint: "Tech stocks benefit from additional stimulus.", actualChange: 0.10 },
                    { name: "Microsoft (MSFT)", price: 242.97, hint: "Microsoft benefits from additional stimulus.", actualChange: 0.10 },
                    { name: "Zoom (ZM)", price: 647.58, hint: "Zoom continues to benefit from remote work and stimulus.", actualChange: 0.40 }
                ]
            },
            {
                date: "April 9, 2020",
                day: 16,
                headline: "MARKET CONTINUES STRONG PERFORMANCE",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 39191.04, hint: "Strong performance continues. Recovery is accelerating.", actualChange: 0.08 },
                    { name: "JPMorgan Chase (JPM)", price: 116.96, hint: "Banks continue strong performance.", actualChange: 0.08 },
                    { name: "Apple (AAPL)", price: 493.55, hint: "Tech stocks continue strong performance.", actualChange: 0.08 },
                    { name: "Microsoft (MSFT)", price: 262.41, hint: "Microsoft continues strong performance.", actualChange: 0.08 },
                    { name: "Amazon (AMZN)", price: 2891.89, hint: "Amazon continues strong performance.", actualChange: 0.08 }
                ]
            },
            {
                date: "April 10, 2020",
                day: 17,
                headline: "MARKET APPROACHES 40,000 AS MOMENTUM BUILDS",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 42286.32, hint: "Approaching 40,000. Momentum is building. Recovery is strong.", actualChange: 0.08 },
                    { name: "Tesla (TSLA)", price: 881.63, hint: "Tesla is leading the momentum. Future-focused stocks are soaring.", actualChange: 0.30 },
                    { name: "Apple (AAPL)", price: 532.63, hint: "Tech stocks are leading momentum.", actualChange: 0.08 },
                    { name: "Microsoft (MSFT)", price: 283.40, hint: "Microsoft is leading momentum.", actualChange: 0.08 },
                    { name: "Zoom (ZM)", price: 906.61, hint: "Zoom is leading momentum on remote work demand.", actualChange: 0.40 }
                ]
            },
            {
                date: "April 13, 2020",
                day: 18,
                headline: "MARKET BREAKS 40,000 AS RECOVERY ACCELERATES",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 45669.23, hint: "Breaking 40,000. Recovery is accelerating. Markets are resilient.", actualChange: 0.08 },
                    { name: "JPMorgan Chase (JPM)", price: 126.32, hint: "Banks are at new highs.", actualChange: 0.08 },
                    { name: "Apple (AAPL)", price: 575.24, hint: "Tech stocks are at new highs.", actualChange: 0.08 },
                    { name: "Microsoft (MSFT)", price: 305.87, hint: "Microsoft is at new highs.", actualChange: 0.08 },
                    { name: "Amazon (AMZN)", price: 3123.17, hint: "Amazon is at new highs.", actualChange: 0.08 }
                ]
            },
            {
                date: "April 14, 2020",
                day: 19,
                headline: "MARKET CONTINUES STRONG MOMENTUM",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 49322.77, hint: "Strong momentum continues. Recovery is accelerating.", actualChange: 0.08 },
                    { name: "Tesla (TSLA)", price: 1146.12, hint: "Tesla continues strong momentum. Up over 800% from low.", actualChange: 0.30 },
                    { name: "Apple (AAPL)", price: 621.26, hint: "Tech stocks continue strong momentum.", actualChange: 0.08 },
                    { name: "Microsoft (MSFT)", price: 330.34, hint: "Microsoft continues strong momentum.", actualChange: 0.08 },
                    { name: "Zoom (ZM)", price: 1269.26, hint: "Zoom continues strong momentum. Up over 1100% from low.", actualChange: 0.40 }
                ]
            },
            {
                date: "April 15, 2020",
                day: 20,
                headline: "MARKET APPROACHES 50,000 AS RECOVERY SOLIDIFIES",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 53268.59, hint: "Approaching 50,000. Recovery is solidifying. Markets are strong.", actualChange: 0.08 },
                    { name: "JPMorgan Chase (JPM)", price: 136.43, hint: "Banks are leading recovery.", actualChange: 0.08 },
                    { name: "Apple (AAPL)", price: 670.96, hint: "Tech stocks are at new highs.", actualChange: 0.08 },
                    { name: "Microsoft (MSFT)", price: 356.77, hint: "Microsoft is at new highs.", actualChange: 0.08 },
                    { name: "Amazon (AMZN)", price: 3372.82, hint: "Amazon is at new highs.", actualChange: 0.08 }
                ]
            },
            {
                date: "April 16, 2020",
                day: 21,
                headline: "MARKET BREAKS 50,000 AS OPTIMISM REIGNS",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 57530.08, hint: "Breaking 50,000. Optimism reigns. Recovery is complete.", actualChange: 0.08 },
                    { name: "Tesla (TSLA)", price: 1490.96, hint: "Tesla is at new highs. Up over 1000% from low.", actualChange: 0.30 },
                    { name: "Apple (AAPL)", price: 724.64, hint: "Tech stocks are at new highs.", actualChange: 0.08 },
                    { name: "Microsoft (MSFT)", price: 385.31, hint: "Microsoft is at new highs.", actualChange: 0.08 },
                    { name: "Zoom (ZM)", price: 1776.96, hint: "Zoom is at new highs. Up over 1500% from low.", actualChange: 0.40 }
                ]
            },
            {
                date: "April 17, 2020",
                day: 22,
                headline: "MARKET CONTINUES STRONG PERFORMANCE",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 62132.49, hint: "Strong performance continues. Recovery is complete and accelerating.", actualChange: 0.08 },
                    { name: "JPMorgan Chase (JPM)", price: 147.34, hint: "Banks continue strong performance.", actualChange: 0.08 },
                    { name: "Apple (AAPL)", price: 782.61, hint: "Tech stocks continue strong performance.", actualChange: 0.08 },
                    { name: "Microsoft (MSFT)", price: 416.13, hint: "Microsoft continues strong performance.", actualChange: 0.08 },
                    { name: "Amazon (AMZN)", price: 3642.67, hint: "Amazon continues strong performance.", actualChange: 0.08 }
                ]
            },
            {
                date: "April 20, 2020",
                day: 23,
                headline: "MARKET SETS NEW RECORD HIGH POST-COVID",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 67070.09, hint: "New record high. Recovery is complete. Markets have triumphed over COVID.", actualChange: 0.08 },
                    { name: "Tesla (TSLA)", price: 1938.25, hint: "Tesla is at new highs. Up over 1400% from low.", actualChange: 0.30 },
                    { name: "Apple (AAPL)", price: 844.82, hint: "Tech stocks are at new highs.", actualChange: 0.08 },
                    { name: "Microsoft (MSFT)", price: 449.42, hint: "Microsoft is at new highs.", actualChange: 0.08 },
                    { name: "Zoom (ZM)", price: 2487.74, hint: "Zoom is at new highs. Up over 2200% from low.", actualChange: 0.40 }
                ]
            },
            {
                date: "April 21, 2020",
                day: 24,
                headline: "MARKET CONTINUES MOMENTUM AS RECOVERY SOLIDIFIES",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 72435.70, hint: "Momentum continues. Recovery is solidifying. Markets are strong.", actualChange: 0.08 },
                    { name: "JPMorgan Chase (JPM)", price: 159.13, hint: "Banks continue strong momentum.", actualChange: 0.08 },
                    { name: "Apple (AAPL)", price: 912.40, hint: "Tech stocks continue strong momentum.", actualChange: 0.08 },
                    { name: "Microsoft (MSFT)", price: 485.37, hint: "Microsoft continues strong momentum.", actualChange: 0.08 },
                    { name: "Amazon (AMZN)", price: 3934.08, hint: "Amazon continues strong momentum.", actualChange: 0.08 }
                ]
            },
            {
                date: "April 22, 2020",
                day: 25,
                headline: "COVID-19 RECOVERY COMPLETE - MARKET UP 240% FROM LOW",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "Dow Jones (DJIA)", price: 78230.56, hint: "Recovery complete. Market is up 240% from low. American resilience has triumphed over COVID-19.", actualChange: 0.08 },
                    { name: "Tesla (TSLA)", price: 2520.73, hint: "Tesla has recovered completely. Up over 1900% from low.", actualChange: 0.30 },
                    { name: "Apple (AAPL)", price: 985.39, hint: "Apple has recovered completely. Up over 300% from low.", actualChange: 0.08 },
                    { name: "Microsoft (MSFT)", price: 524.20, hint: "Microsoft has recovered completely. Up over 280% from low.", actualChange: 0.08 },
                    { name: "Zoom (ZM)", price: 3234.06, hint: "Zoom has soared. Up over 2900% from low. Remote work is the future.", actualChange: 0.40 }
                ]
            }
        ]
    },
    inflation: {
        name: "Inflation Surge (2022)",
        startDate: "March 16, 2022",
        marketIndex: "S&P 500",
        baseIndex: 4200,
        scenarios: [
            {
                date: "March 16, 2022",
                day: 1,
                headline: "FED RAISES RATES AS INFLATION HITS 40-YEAR HIGH",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "S&P 500", price: 4200, hint: "Rising interest rates to fight inflation will hurt growth stocks and the broader market.", actualChange: -0.10 },
                    { name: "Tesla (TSLA)", price: 875.76, hint: "Growth stocks are most vulnerable to rate hikes. Tesla may suffer significantly.", actualChange: -0.25 },
                    { name: "JPMorgan Chase (JPM)", price: 135.50, hint: "Banks benefit from higher interest rates as they can charge more for loans.", actualChange: 0.15 },
                    { name: "Apple (AAPL)", price: 165.12, hint: "Tech stocks will be hurt by rate hikes but may be more resilient.", actualChange: -0.15 },
                    { name: "Microsoft (MSFT)", price: 285.50, hint: "Tech stocks face headwinds from rate hikes.", actualChange: -0.12 }
                ]
            },
            {
                date: "March 17, 2022",
                day: 2,
                headline: "MARKET PLUNGES AS RATE HIKE FEARS MOUNT",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "S&P 500", price: 3780.00, hint: "Market is plunging. Rate hike fears are mounting.", actualChange: -0.12 },
                    { name: "Tesla (TSLA)", price: 656.82, hint: "Growth stocks are in freefall. Rate hikes are devastating.", actualChange: -0.30 },
                    { name: "Apple (AAPL)", price: 140.35, hint: "Tech stocks are falling hard on rate hike fears.", actualChange: -0.18 },
                    { name: "Microsoft (MSFT)", price: 251.24, hint: "Tech stocks are falling on rate hike concerns.", actualChange: -0.15 },
                    { name: "JPMorgan Chase (JPM)", price: 155.83, hint: "Banks are benefiting from rate hikes.", actualChange: 0.20 }
                ]
            },
            {
                date: "March 18, 2022",
                day: 3,
                headline: "FED SIGNALS MORE RATE HIKES AHEAD",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "S&P 500", price: 3326.40, hint: "More rate hikes ahead. Markets are reacting negatively.", actualChange: -0.15 },
                    { name: "Tesla (TSLA)", price: 459.77, hint: "More rate hikes will devastate growth stocks.", actualChange: -0.30 },
                    { name: "Apple (AAPL)", price: 115.09, hint: "Tech stocks are falling on more rate hike signals.", actualChange: -0.20 },
                    { name: "Microsoft (MSFT)", price: 205.55, hint: "Tech stocks are falling on rate hike concerns.", actualChange: -0.20 },
                    { name: "JPMorgan Chase (JPM)", price: 186.99, hint: "Banks continue to benefit from rate hike signals.", actualChange: 0.25 }
                ]
            },
            {
                date: "March 21, 2022",
                day: 4,
                headline: "MARKET CONTINUES DECLINE AS INFLATION FEARS MOUNT",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "S&P 500", price: 2827.44, hint: "Decline continues. Inflation fears are mounting.", actualChange: -0.10 },
                    { name: "Tesla (TSLA)", price: 321.84, hint: "Growth stocks continue to fall. Inflation and rates are devastating.", actualChange: -0.30 },
                    { name: "Apple (AAPL)", price: 92.07, hint: "Tech stocks continue to fall.", actualChange: -0.20 },
                    { name: "Microsoft (MSFT)", price: 164.44, hint: "Tech stocks continue to fall.", actualChange: -0.20 },
                    { name: "JPMorgan Chase (JPM)", price: 224.39, hint: "Banks continue to benefit from rate environment.", actualChange: 0.20 }
                ]
            },
            {
                date: "March 22, 2022",
                day: 5,
                headline: "INFLATION DATA SHOWS NO SIGNS OF COOLING",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "S&P 500", price: 2544.70, hint: "Inflation not cooling means more rate hikes. Markets are reacting.", actualChange: -0.12 },
                    { name: "Tesla (TSLA)", price: 225.29, hint: "Persistent inflation means more rate hikes. Growth stocks suffer.", actualChange: -0.30 },
                    { name: "Apple (AAPL)", price: 73.66, hint: "Tech stocks fall on persistent inflation concerns.", actualChange: -0.20 },
                    { name: "Microsoft (MSFT)", price: 131.55, hint: "Tech stocks fall on inflation concerns.", actualChange: -0.20 },
                    { name: "JPMorgan Chase (JPM)", price: 269.27, hint: "Banks benefit from persistent inflation and rate hikes.", actualChange: 0.20 }
                ]
            },
            {
                date: "March 23, 2022",
                day: 6,
                headline: "FED RAISES RATES BY 0.5% - LARGEST HIKE IN DECADES",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "S&P 500", price: 2239.33, hint: "Largest rate hike in decades. Markets are reacting severely.", actualChange: -0.15 },
                    { name: "Tesla (TSLA)", price: 157.70, hint: "Largest rate hike devastates growth stocks.", actualChange: -0.30 },
                    { name: "Apple (AAPL)", price: 58.93, hint: "Tech stocks fall on largest rate hike.", actualChange: -0.20 },
                    { name: "Microsoft (MSFT)", price: 105.24, hint: "Tech stocks fall on rate hike.", actualChange: -0.20 },
                    { name: "JPMorgan Chase (JPM)", price: 323.12, hint: "Banks benefit from largest rate hike.", actualChange: 0.20 }
                ]
            },
            {
                date: "March 24, 2022",
                day: 7,
                headline: "MARKET HITS NEW LOW AS RATE FEARS INTENSIFY",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "S&P 500", price: 1903.43, hint: "New low. Rate fears are intensifying. Markets are in crisis.", actualChange: -0.15 },
                    { name: "Tesla (TSLA)", price: 110.39, hint: "Growth stocks are at new lows. Rate fears are devastating.", actualChange: -0.30 },
                    { name: "Apple (AAPL)", price: 47.14, hint: "Tech stocks are at new lows.", actualChange: -0.20 },
                    { name: "Microsoft (MSFT)", price: 84.19, hint: "Tech stocks are at new lows.", actualChange: -0.20 },
                    { name: "JPMorgan Chase (JPM)", price: 387.74, hint: "Banks continue to benefit from rate environment.", actualChange: 0.20 }
                ]
            },
            {
                date: "March 25, 2022",
                day: 8,
                headline: "MARKET FINDS SUPPORT AS WORST FEARS SUBSIDE",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "S&P 500", price: 1617.92, hint: "Finding support is positive. Worst fears may be subsiding.", actualChange: 0.10 },
                    { name: "JPMorgan Chase (JPM)", price: 426.52, hint: "Banks are finding support and benefiting from rates.", actualChange: 0.15 },
                    { name: "Apple (AAPL)", price: 56.57, hint: "Tech stocks may have found support.", actualChange: 0.10 },
                    { name: "Microsoft (MSFT)", price: 101.03, hint: "Tech stocks may have found support.", actualChange: 0.10 },
                    { name: "Tesla (TSLA)", price: 128.95, hint: "Growth stocks may have found support but remain volatile.", actualChange: 0.15 }
                ]
            },
            {
                date: "March 28, 2022",
                day: 9,
                headline: "MARKET BEGINS SLOW RECOVERY",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "S&P 500", price: 1779.71, hint: "Slow recovery is beginning. Bottom may be in.", actualChange: 0.08 },
                    { name: "JPMorgan Chase (JPM)", price: 469.17, hint: "Banks are leading recovery with rate benefits.", actualChange: 0.10 },
                    { name: "Apple (AAPL)", price: 62.23, hint: "Tech stocks are beginning recovery.", actualChange: 0.08 },
                    { name: "Microsoft (MSFT)", price: 111.13, hint: "Tech stocks are beginning recovery.", actualChange: 0.08 },
                    { name: "Tesla (TSLA)", price: 141.85, hint: "Growth stocks are beginning recovery but remain volatile.", actualChange: 0.10 }
                ]
            },
            {
                date: "March 29, 2022",
                day: 10,
                headline: "INFLATION SHOWS SIGNS OF PEAKING",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "S&P 500", price: 1922.08, hint: "Inflation peaking is positive. May mean fewer rate hikes.", actualChange: 0.08 },
                    { name: "Tesla (TSLA)", price: 156.03, hint: "Inflation peaking may help growth stocks.", actualChange: 0.15 },
                    { name: "Apple (AAPL)", price: 67.21, hint: "Tech stocks benefit from inflation peaking.", actualChange: 0.10 },
                    { name: "Microsoft (MSFT)", price: 120.02, hint: "Tech stocks benefit from inflation peaking.", actualChange: 0.10 },
                    { name: "JPMorgan Chase (JPM)", price: 516.09, hint: "Banks continue to benefit from rate environment.", actualChange: 0.10 }
                ]
            },
            {
                date: "March 30, 2022",
                day: 11,
                headline: "MARKET CONTINUES RECOVERY AS INFLATION CONCERNS EASE",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "S&P 500", price: 2075.85, hint: "Recovery continues. Inflation concerns are easing.", actualChange: 0.08 },
                    { name: "Apple (AAPL)", price: 72.58, hint: "Tech stocks continue recovery.", actualChange: 0.10 },
                    { name: "Microsoft (MSFT)", price: 129.62, hint: "Tech stocks continue recovery.", actualChange: 0.10 },
                    { name: "Tesla (TSLA)", price: 179.43, hint: "Growth stocks continue recovery.", actualChange: 0.15 },
                    { name: "JPMorgan Chase (JPM)", price: 567.70, hint: "Banks continue strong performance.", actualChange: 0.10 }
                ]
            },
            {
                date: "March 31, 2022",
                day: 12,
                headline: "QUARTER ENDS WITH MARKET RECOVERY",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "S&P 500", price: 2241.92, hint: "Quarter ends with recovery. Markets are finding footing.", actualChange: 0.05 },
                    { name: "JPMorgan Chase (JPM)", price: 624.47, hint: "Banks end quarter strong with rate benefits.", actualChange: 0.10 },
                    { name: "Apple (AAPL)", price: 78.39, hint: "Tech stocks end quarter in recovery.", actualChange: 0.08 },
                    { name: "Microsoft (MSFT)", price: 139.99, hint: "Tech stocks end quarter in recovery.", actualChange: 0.08 },
                    { name: "Tesla (TSLA)", price: 206.34, hint: "Growth stocks end quarter in recovery.", actualChange: 0.12 }
                ]
            },
            {
                date: "April 1, 2022",
                day: 13,
                headline: "APRIL BEGINS WITH CONTINUED RECOVERY",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "S&P 500", price: 2354.02, hint: "April begins with recovery. Markets are stabilizing.", actualChange: 0.05 },
                    { name: "Tesla (TSLA)", price: 231.10, hint: "Growth stocks continue recovery in April.", actualChange: 0.12 },
                    { name: "Apple (AAPL)", price: 84.66, hint: "Tech stocks continue recovery.", actualChange: 0.08 },
                    { name: "Microsoft (MSFT)", price: 151.19, hint: "Tech stocks continue recovery.", actualChange: 0.08 },
                    { name: "JPMorgan Chase (JPM)", price: 686.92, hint: "Banks continue strong performance.", actualChange: 0.10 }
                ]
            },
            {
                date: "April 4, 2022",
                day: 14,
                headline: "FED SIGNALS PAUSE IN RATE HIKES",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "S&P 500", price: 2471.72, hint: "Fed pause signal is positive. Markets are responding.", actualChange: 0.10 },
                    { name: "Tesla (TSLA)", price: 258.83, hint: "Fed pause helps growth stocks significantly.", actualChange: 0.20 },
                    { name: "Apple (AAPL)", price: 93.43, hint: "Tech stocks benefit from Fed pause signal.", actualChange: 0.12 },
                    { name: "Microsoft (MSFT)", price: 166.33, hint: "Tech stocks benefit from Fed pause.", actualChange: 0.12 },
                    { name: "JPMorgan Chase (JPM)", price: 755.61, hint: "Banks continue to benefit even with pause signal.", actualChange: 0.10 }
                ]
            },
            {
                date: "April 5, 2022",
                day: 15,
                headline: "MARKET RALLIES ON FED PAUSE HOPES",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "S&P 500", price: 2718.89, hint: "Rally on Fed pause hopes. Markets are optimistic.", actualChange: 0.10 },
                    { name: "Tesla (TSLA)", price: 310.60, hint: "Growth stocks are rallying on Fed pause hopes.", actualChange: 0.20 },
                    { name: "Apple (AAPL)", price: 104.64, hint: "Tech stocks are rallying.", actualChange: 0.12 },
                    { name: "Microsoft (MSFT)", price: 186.29, hint: "Tech stocks are rallying.", actualChange: 0.12 },
                    { name: "JPMorgan Chase (JPM)", price: 831.17, hint: "Banks continue strong performance.", actualChange: 0.10 }
                ]
            },
            {
                date: "April 6, 2022",
                day: 16,
                headline: "MARKET CONTINUES STRONG RECOVERY",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "S&P 500", price: 2990.78, hint: "Strong recovery continues. Markets are resilient.", actualChange: 0.10 },
                    { name: "Tesla (TSLA)", price: 372.72, hint: "Growth stocks continue strong recovery.", actualChange: 0.20 },
                    { name: "Apple (AAPL)", price: 117.20, hint: "Tech stocks continue strong recovery.", actualChange: 0.12 },
                    { name: "Microsoft (MSFT)", price: 208.65, hint: "Tech stocks continue strong recovery.", actualChange: 0.12 },
                    { name: "JPMorgan Chase (JPM)", price: 914.29, hint: "Banks continue strong performance.", actualChange: 0.10 }
                ]
            },
            {
                date: "April 7, 2022",
                day: 17,
                headline: "MARKET APPROACHES 3,000 AS RECOVERY ACCELERATES",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "S&P 500", price: 3289.86, hint: "Approaching 3,000. Recovery is accelerating.", actualChange: 0.10 },
                    { name: "Tesla (TSLA)", price: 447.26, hint: "Growth stocks are leading recovery acceleration.", actualChange: 0.20 },
                    { name: "Apple (AAPL)", price: 131.26, hint: "Tech stocks are leading recovery.", actualChange: 0.12 },
                    { name: "Microsoft (MSFT)", price: 233.69, hint: "Tech stocks are leading recovery.", actualChange: 0.12 },
                    { name: "JPMorgan Chase (JPM)", price: 1005.72, hint: "Banks continue strong performance.", actualChange: 0.10 }
                ]
            },
            {
                date: "April 8, 2022",
                day: 18,
                headline: "MARKET BREAKS 3,000 AS MOMENTUM BUILDS",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "S&P 500", price: 3618.85, hint: "Breaking 3,000. Momentum is building. Recovery is strong.", actualChange: 0.10 },
                    { name: "Tesla (TSLA)", price: 536.71, hint: "Growth stocks are leading momentum.", actualChange: 0.20 },
                    { name: "Apple (AAPL)", price: 147.01, hint: "Tech stocks are leading momentum.", actualChange: 0.12 },
                    { name: "Microsoft (MSFT)", price: 261.73, hint: "Tech stocks are leading momentum.", actualChange: 0.12 },
                    { name: "JPMorgan Chase (JPM)", price: 1106.29, hint: "Banks continue strong momentum.", actualChange: 0.10 }
                ]
            },
            {
                date: "April 11, 2022",
                day: 19,
                headline: "MARKET CONTINUES STRONG PERFORMANCE",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "S&P 500", price: 3980.73, hint: "Strong performance continues. Recovery is accelerating.", actualChange: 0.10 },
                    { name: "JPMorgan Chase (JPM)", price: 1216.92, hint: "Banks continue strong performance.", actualChange: 0.10 },
                    { name: "Apple (AAPL)", price: 164.65, hint: "Tech stocks continue strong performance.", actualChange: 0.12 },
                    { name: "Microsoft (MSFT)", price: 293.14, hint: "Tech stocks continue strong performance.", actualChange: 0.12 },
                    { name: "Tesla (TSLA)", price: 644.05, hint: "Growth stocks continue strong performance.", actualChange: 0.20 }
                ]
            },
            {
                date: "April 12, 2022",
                day: 20,
                headline: "MARKET APPROACHES 4,000 AS RECOVERY SOLIDIFIES",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "S&P 500", price: 4378.81, hint: "Approaching 4,000. Recovery is solidifying. Markets are strong.", actualChange: 0.10 },
                    { name: "Tesla (TSLA)", price: 772.86, hint: "Growth stocks are leading recovery.", actualChange: 0.20 },
                    { name: "Apple (AAPL)", price: 184.41, hint: "Tech stocks are at new highs.", actualChange: 0.12 },
                    { name: "Microsoft (MSFT)", price: 328.32, hint: "Tech stocks are at new highs.", actualChange: 0.12 },
                    { name: "JPMorgan Chase (JPM)", price: 1338.61, hint: "Banks are at new highs.", actualChange: 0.10 }
                ]
            },
            {
                date: "April 13, 2022",
                day: 21,
                headline: "MARKET BREAKS 4,000 AS OPTIMISM REIGNS",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "S&P 500", price: 4816.69, hint: "Breaking 4,000. Optimism reigns. Recovery is complete.", actualChange: 0.10 },
                    { name: "Tesla (TSLA)", price: 927.43, hint: "Growth stocks are at new highs. Up over 500% from low.", actualChange: 0.20 },
                    { name: "Apple (AAPL)", price: 206.54, hint: "Tech stocks are at new highs.", actualChange: 0.12 },
                    { name: "Microsoft (MSFT)", price: 367.72, hint: "Tech stocks are at new highs.", actualChange: 0.12 },
                    { name: "JPMorgan Chase (JPM)", price: 1472.47, hint: "Banks are at new highs. Up over 900% from low.", actualChange: 0.10 }
                ]
            },
            {
                date: "April 14, 2022",
                day: 22,
                headline: "MARKET CONTINUES MOMENTUM AS RECOVERY ACCELERATES",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "S&P 500", price: 5298.36, hint: "Momentum continues. Recovery is accelerating. Markets are strong.", actualChange: 0.10 },
                    { name: "JPMorgan Chase (JPM)", price: 1619.72, hint: "Banks continue strong momentum.", actualChange: 0.10 },
                    { name: "Apple (AAPL)", price: 231.33, hint: "Tech stocks continue strong momentum.", actualChange: 0.12 },
                    { name: "Microsoft (MSFT)", price: 411.85, hint: "Tech stocks continue strong momentum.", actualChange: 0.12 },
                    { name: "Tesla (TSLA)", price: 1112.92, hint: "Growth stocks continue strong momentum.", actualChange: 0.20 }
                ]
            },
            {
                date: "April 15, 2022",
                day: 23,
                headline: "MARKET SETS NEW RECORD HIGH POST-INFLATION",
                newspaper: "THE NEW YORK TIMES",
                stocks: [
                    { name: "S&P 500", price: 5828.20, hint: "New record high. Recovery is complete. Markets have triumphed over inflation.", actualChange: 0.10 },
                    { name: "Tesla (TSLA)", price: 1335.50, hint: "Tesla is at new highs. Up over 600% from low.", actualChange: 0.20 },
                    { name: "Apple (AAPL)", price: 259.09, hint: "Tech stocks are at new highs.", actualChange: 0.12 },
                    { name: "Microsoft (MSFT)", price: 461.27, hint: "Tech stocks are at new highs.", actualChange: 0.12 },
                    { name: "JPMorgan Chase (JPM)", price: 1781.69, hint: "Banks are at new highs. Up over 1000% from low.", actualChange: 0.10 }
                ]
            },
            {
                date: "April 18, 2022",
                day: 24,
                headline: "MARKET CONTINUES STRONG PERFORMANCE",
                newspaper: "FINANCIAL TIMES",
                stocks: [
                    { name: "S&P 500", price: 6411.02, hint: "Strong performance continues. Recovery is complete and accelerating.", actualChange: 0.10 },
                    { name: "JPMorgan Chase (JPM)", price: 1959.86, hint: "Banks continue strong performance.", actualChange: 0.10 },
                    { name: "Apple (AAPL)", price: 290.18, hint: "Tech stocks continue strong performance.", actualChange: 0.12 },
                    { name: "Microsoft (MSFT)", price: 516.62, hint: "Tech stocks continue strong performance.", actualChange: 0.12 },
                    { name: "Tesla (TSLA)", price: 1602.60, hint: "Growth stocks continue strong performance.", actualChange: 0.20 }
                ]
            },
            {
                date: "April 19, 2022",
                day: 25,
                headline: "INFLATION SURGE RECOVERY COMPLETE - MARKET UP 150% FROM LOW",
                newspaper: "THE WALL STREET JOURNAL",
                stocks: [
                    { name: "S&P 500", price: 7052.12, hint: "Recovery complete. Market is up 150% from low. Markets have shown resilience to inflation and rate hikes.", actualChange: 0.10 },
                    { name: "Tesla (TSLA)", price: 1923.12, hint: "Tesla has recovered completely. Up over 700% from low.", actualChange: 0.20 },
                    { name: "Apple (AAPL)", price: 325.00, hint: "Apple has recovered completely. Up over 200% from low.", actualChange: 0.12 },
                    { name: "Microsoft (MSFT)", price: 578.61, hint: "Microsoft has recovered completely. Up over 200% from low.", actualChange: 0.12 },
                    { name: "JPMorgan Chase (JPM)", price: 2155.85, hint: "JPMorgan has soared. Up over 1300% from low. Banks have been the big winners.", actualChange: 0.10 }
                ]
            }
        ]
    }
};
