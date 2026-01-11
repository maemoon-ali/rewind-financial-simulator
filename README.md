# Rewind - Financial History Investment Simulator

An interactive educational website that teaches investment strategies by simulating historical financial crises. Experience 9 major financial periods with realistic news headlines, market data, and investment opportunities.

## Features

- 📈 **Interactive Investment Simulation**: Start with $10,000 and make investment decisions during historical crises
- 📰 **Historical News Headlines**: Experience actual news headlines from major publications in a newspaper format
- 💡 **AI Assistant Hints**: Get guidance on investment decisions
- 📊 **Portfolio Tracking**: Real-time tracking with individual investment slots for buy/sell actions
- 📉 **Market Charts**: Visual representation of market trends using Chart.js
- 🎨 **Black & White Theme**: Professional design with optional light theme toggle
- 🎯 **Educational**: Learn from historical market behavior across 9 major financial periods

## Historical Periods

1. **Black Monday (1987)** - The largest one-day stock market crash
2. **Japanese Asset Bubble (1990)** - The collapse of Japan's economic bubble
3. **Asian Financial Crisis (1997)** - Regional currency and economic crisis
4. **Dot Com Bubble (2000)** - The tech stock bubble burst
5. **September 11 Attacks (2001)** - Market reaction to the terrorist attacks
6. **Financial Crisis (2008)** - The global financial crisis and bank failures
7. **Eurozone Crisis (2011)** - European sovereign debt crisis
8. **COVID-19 Pandemic (2020)** - Market crash and recovery during the pandemic
9. **Inflation Surge (2022)** - Rising interest rates and inflation concerns

## Quick Start

### Option 1: Run with Python Server (Recommended)

```bash
python3 server.py
```

The server will automatically open your browser to `http://localhost:8000`

### Option 2: Open Directly

Simply open `index.html` in your web browser. Note: Some features may require a local server due to CORS restrictions.

## Deployment

### GitHub Pages

1. Push this repository to GitHub
2. Go to Settings → Pages
3. Select the main branch and `/ (root)` folder
4. Your site will be available at `https://yourusername.github.io/sbhack`

### Netlify (Easiest)

1. Go to [Netlify Drop](https://app.netlify.com/drop)
2. Drag and drop this entire folder
3. Your site will be live instantly with a free URL!

The `netlify.toml` file is already configured for optimal deployment.

### Vercel

```bash
npm i -g vercel
vercel
```

### Other Static Hosting

This is a static website - you can deploy it to any static hosting service:
- AWS S3 + CloudFront
- Google Cloud Storage
- Azure Static Web Apps
- Any web server (Apache, Nginx, etc.)

## Project Structure

```
sbhack/
├── index.html      # Main HTML file
├── styles.css      # Styling (black/white theme)
├── data.js         # Historical financial data (9 periods)
├── app.js          # Application logic
├── server.py       # Local development server
├── netlify.toml    # Netlify deployment config
└── README.md       # This file
```

## How to Play

1. **Select a Period**: Choose from 9 historical financial periods
2. **Read the News**: View newspaper-style headlines from that day
3. **Analyze Opportunities**: Review multiple stock investment options
4. **Make Decisions**: Invest in stocks, buy more, or sell holdings
5. **Track Performance**: Monitor your portfolio in real-time
6. **View Charts**: See market trends and your portfolio performance
7. **Get Hints**: Use AI analysis for investment guidance
8. **Complete the Period**: Finish all days to see your final results

## Portfolio Management

- **Individual Investment Slots**: Each stock you invest in gets its own slot
- **Buy More**: Add to existing positions at any time
- **Sell Partially**: Sell portions of your holdings
- **Real-time Updates**: See gains/losses update as markets move
- **Detailed Tracking**: View shares, average price, current value, and P&L

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS variables for theming
- **Vanilla JavaScript**: No frameworks required
- **Chart.js**: Market trend visualization
- **Python**: Local development server

## Browser Support

- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## License

This project is open source and available for educational purposes.

## Contributing

To add more historical periods or days:
1. Edit `data.js` following the existing structure
2. Each period needs a `scenarios` array with day objects
3. Each day needs: date, day number, headline, newspaper, and stocks array
4. Each stock needs: name, price, hint, and actualChange

---

**Rewind** - Learn from history, invest with wisdom.
