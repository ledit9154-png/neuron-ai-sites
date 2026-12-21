/**
 * Nexus Crypto Exchange - Production Frontend & CoinGecko Live API Engine
 */
class CryptoExchangeApp {
    constructor() {
        this.coinsData = [];
        this.selectedCoin = null;
        this.watchlist = JSON.parse(localStorage.getItem('nexus_watchlist')) || ['bitcoin', 'ethereum', 'solana'];
        this.userBalance = 10000.00;
        this.tradeHistory = [];
        this.currentFilter = 'all';
        this.currentSort = { field: 'market_cap', asc: false };
        this.activePair = 'bitcoin';
        this.activeTimeframe = '1D';
        this.tradeAction = 'buy';
        
        this.initDOM();
        this.initEvents();
        this.fetchMarketData();
        
        setInterval(() => this.fetchMarketData(), 60000);
    }

    initDOM() {
        this.tickerTrack = document.getElementById('tickerTrack');
        this.cryptoTableBody = document.getElementById('cryptoTableBody');
        this.tableLoading = document.getElementById('tableLoading');
        this.marketSearch = document.getElementById('marketSearch');
        this.apiStatusPill = document.getElementById('apiStatusPill');
        
        this.heroPrice = document.getElementById('heroPrice');
        this.heroConverted = document.getElementById('heroConverted');
        this.heroPairName = document.getElementById('heroPairName');
        this.heroPairChange = document.getElementById('heroPairChange');
        this.chartPairTitle = document.getElementById('chartPairTitle');
        
        this.heroCanvas = document.getElementById('heroMiniCanvas');
        this.mainCanvas = document.getElementById('mainTradeCanvas');
        
        this.userBalanceEl = document.getElementById('userBalance');
        this.tradePriceInput = document.getElementById('tradePriceInput');
        this.tradeAmountInput = document.getElementById('tradeAmountInput');
        this.tradeRange = document.getElementById('tradeRange');
        this.tradeTotalSum = document.getElementById('tradeTotalSum');
        this.executeTradeBtn = document.getElementById('executeTradeBtn');
        this.amountUnitTag = document.getElementById('amountUnitTag');
        this.tradeHistoryBody = document.getElementById('tradeHistoryBody');
        
        this.swapFromAmount = document.getElementById('swapFromAmount');
        this.swapToAmount = document.getElementById('swapToAmount');
        this.swapFromCoin = document.getElementById('swapFromCoin');
        this.swapToCoin = document.getElementById('swapToCoin');
        this.swapRateText = document.getElementById('swapRateText');
        this.executeSwapBtn = document.getElementById('executeSwapBtn');
        this.swapFromBalance = document.getElementById('swapFromBalance');
        
        this.authModal = document.getElementById('authModal');
        this.mobileDrawer = document.getElementById('mobileDrawer');
    }

    initEvents() {
        if (this.marketSearch) {
            this.marketSearch.addEventListener('input', (e) => {
                this.renderMarketsTable(e.target.value);
            });
        }

        document.querySelectorAll('.category-tabs .tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.category-tabs .tab-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.currentFilter = e.target.getAttribute('data-filter');
                this.renderMarketsTable(this.marketSearch ? this.marketSearch.value : '');
            });
        });

        document.querySelectorAll('.terminal-pair-selector .pair-pill').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.terminal-pair-selector .pair-pill').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.activePair = e.target.getAttribute('data-pair');
                this.updateTerminalPair();
            });
        });

        document.querySelectorAll('.timeframe-tabs .tf-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.timeframe-tabs .tf-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.activeTimeframe = e.target.getAttribute('data-tf');
                this.drawMainChart();
            });
        });

        document.querySelectorAll('.trade-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                document.querySelectorAll('.trade-tab').forEach(t => t.classList.remove('active'));
                e.target.classList.add('active');
                this.tradeAction = e.target.getAttribute('data-action');
                this.updateTradeButtonState();
            });
        });

        if (this.tradeRange) {
            this.tradeRange.addEventListener('input', (e) => {
                const pct = parseFloat(e.target.value) / 100;
                const maxAmt = this.tradeAction === 'buy' ? (this.userBalance / parseFloat(this.tradePriceInput.value || 1)) : 1.5;
                this.tradeAmountInput.value = (maxAmt * pct).toFixed(4);
                this.calculateTradeTotal();
            });
        }

        if (this.tradeAmountInput) {
            this.tradeAmountInput.addEventListener('input', () => this.calculateTradeTotal());
        }

        if (this.tradePriceInput) {
            this.tradePriceInput.addEventListener('input', () => this.calculateTradeTotal());
        }

        if (this.executeTradeBtn) {
            this.executeTradeBtn.addEventListener('click', () => this.executeTrade());
        }

        if (this.swapFromAmount) {
            this.swapFromAmount.addEventListener('input', () => this.calculateSwap());
        }
        if (this.swapFromCoin || this.swapToCoin) {
            this.swapFromCoin.addEventListener('change', () => this.calculateSwap());
            this.swapToCoin.addEventListener('change', () => this.calculateSwap());
        }

        const swapSwitchBtn = document.getElementById('swapSwitchBtn');
        if (swapSwitchBtn) {
            swapSwitchBtn.addEventListener('click', () => {
                const temp = this.swapFromCoin.value;
                this.swapFromCoin.value = this.swapToCoin.value;
                this.swapToCoin.value = temp;
                this.calculateSwap();
            });
        }

        if (this.executeSwapBtn) {
            this.executeSwapBtn.addEventListener('click', () => this.executeSwap());
        }

        const mobileToggle = document.getElementById('mobileToggle');
        if (mobileToggle) {
            mobileToggle.addEventListener('click', () => {
                this.mobileDrawer.classList.toggle('open');
            });
        }

        if (this.apiStatusPill) {
            this.apiStatusPill.addEventListener('click', () => {
                this.showToast('CoinGecko API подключен. Данные синхронизируются в реальном времени.');
            });
        }

        ['authLoginBtn', 'authRegBtn', 'mLoginBtn', 'mRegBtn'].forEach(id => {
            const el = document.getElementById(id);
            if (el) {
                el.addEventListener('click', () => {
                    this.authModal.classList.add('open');
                    if (this.mobileDrawer) this.mobileDrawer.classList.remove('open');
                });
            }
        });

        const authModalClose = document.getElementById('authModalClose');
        if (authModalClose) {
            authModalClose.addEventListener('click', () => this.authModal.classList.remove('open'));
        }

        window.addEventListener('click', (e) => {
            if (e.target === this.authModal) this.authModal.classList.remove('open');
        });
    }

    async fetchMarketData() {
        try {
            const response = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=12&page=1&sparkline=true');
            if (!response.ok) throw new Error('API response failed');
            const data = await response.json();
            this.coinsData = data;
            this.renderTickerMarquee();
            this.renderMarketsTable();
            this.updateTerminalPair();
            if (this.tableLoading) this.tableLoading.style.display = 'none';
            this.updateApiStatus(true);
        } catch (err) {
            console.warn('CoinGecko API unavailable, loading fallback demo data', err);
            this.loadFallbackData();
        }
    }

    loadFallbackData() {
        this.coinsData = [
            { id: 'bitcoin', symbol: 'btc', name: 'Bitcoin', current_price: 64820, price_change_percentage_24h: 2.45, total_volume: 32450000000, market_cap: 1270000000200, image: 'https://assets.coingecko.com/coins/images/1/large/bitcoin.png', sparkline_in_7d: { price: [63000, 63500, 62800, 64200, 64000, 64500, 64820] }, category: 'layer1' },
            { id: 'ethereum', symbol: 'eth', name: 'Ethereum', current_price: 3450, price_change_percentage_24h: -1.12, total_volume: 15400000000, market_cap: 414000000000, image: 'https://assets.coingecko.com/coins/images/279/large/ethereum.png', sparkline_in_7d: { price: [3500, 3480, 3420, 3460, 3440, 3430, 3450] }, category: 'layer1' },
            { id: 'solana', symbol: 'sol', name: 'Solana', current_price: 148.50, price_change_percentage_24h: 5.84, total_volume: 4200000000, market_cap: 68000000000, image: 'https://assets.coingecko.com/coins/images/4128/large/solana.png', sparkline_in_7d: { price: [140, 142, 141, 145, 144, 146, 148.5] }, category: 'layer1' },
            { id: 'ripple', symbol: 'xrp', name: 'XRP', current_price: 0.52, price_change_percentage_24h: 0.42, total_volume: 1100000000, market_cap: 29000000000, image: 'https://assets.coingecko.com/coins/images/44/large/xrp-symbol-white-128.png', sparkline_in_7d: { price: [0.51, 0.515, 0.512, 0.518, 0.516, 0.519, 0.52] }, category: 'layer1' },
            { id: 'cardano', symbol: 'ada', name: 'Cardano', current_price: 0.41, price_change_percentage_24h: -0.85, total_volume: 320000000, market_cap: 14500000000, image: 'https://assets.coingecko.com/coins/images/975/large/cardano.png', sparkline_in_7d: { price: [0.42, 0.415, 0.418, 0.412, 0.41, 0.408, 0.41] }, category: 'layer1' },
            { id: 'dogecoin', symbol: 'doge', name: 'Dogecoin', current_price: 0.125, price_change_percentage_24h: 8.21, total_volume: 1800000000, market_cap: 18000000000, image: 'https://assets.coingecko.com/coins/images/5/large/dogecoin.png', sparkline_in_7d: { price: [0.11, 0.115, 0.114, 0.12, 0.119, 0.122, 0.125] }, category: 'meme' },
            { id: 'uniswap', symbol: 'uni', name: 'Uniswap', current_price: 8.75, price_change_percentage_24h: 1.65, total_volume: 240000000, market_cap: 5200000000, image: 'https://assets.coingecko.com/coins/images/12504/large/uniswap-uni.png', sparkline_in_7d: { price: [8.5, 8.6, 8.55, 8.7, 8.65, 8.72, 8.75] }, category: 'defi' }
        ];
        this.renderTickerMarquee();
        this.renderMarketsTable();
        this.updateTerminalPair();
        if (this.tableLoading) this.tableLoading.style.display = 'none';
        this.updateApiStatus(false);
    }

    updateApiStatus(isLive) {
        if (!this.apiStatusPill) return;
        const dot = this.apiStatusPill.querySelector('.status-dot');
        const text = this.apiStatusPill.querySelector('.status-text');
        if (isLive) {
            dot.style.backgroundColor = 'var(--primary)';
            text.textContent = 'Live CoinGecko API';
        } else {
            dot.style.backgroundColor = '#f59e0b';
            text.textContent = 'ДЕМО-ДАННЫЕ (API оффлайн)';
        }
    }

    renderTickerMarquee() {
        if (!this.tickerTrack) return;
        let html = '';
        for (let i = 0; i < 2; i++) {
            this.coinsData.forEach(coin => {
                const changeClass = (coin.price_change_percentage_24h >= 0) ? 'positive' : 'negative';
                const sign = coin.price_change_percentage_24h >= 0 ? '+' : '';
                html += `
                    <div class="ticker-item">
                        <span class="ticker-symbol">${coin.symbol.toUpperCase()}/USDT</span>
                        <span class="ticker-price">$${this.formatPrice(coin.current_price)}</span>
                        <span class="${changeClass}">${sign}${coin.price_change_percentage_24h.toFixed(2)}%</span>
                    </div>
                `;
            });
        }
        this.tickerTrack.innerHTML = html;
    }

    renderMarketsTable(searchQuery = '') {
        if (!this.cryptoTableBody) return;
        let filtered = this.coinsData.filter(coin => {
            const matchSearch = coin.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                  coin.symbol.toLowerCase().includes(searchQuery.toLowerCase());
            if (this.currentFilter === 'all') return matchSearch;
            if (this.currentFilter === 'layer1') return matchSearch && (coin.symbol === 'btc' || coin.symbol === 'eth' || coin.symbol === 'sol' || coin.symbol === 'ada' || coin.symbol === 'xrp');
            if (this.currentFilter === 'defi') return matchSearch && (coin.symbol === 'uni' || coin.symbol === 'aave' || coin.symbol === 'link');
            if (this.currentFilter === 'meme') return matchSearch && (coin.symbol === 'doge' || coin.symbol === 'shib' || coin.symbol === 'pepe');
            if (this.currentFilter === 'watchlist') return matchSearch && this.watchlist.includes(coin.id);
            return matchSearch;
        });

        filtered.sort((a, b) => {
            let valA = a[this.currentSort.field] || 0;
            let valB = b[this.currentSort.field] || 0;
            if (this.currentSort.asc) return valA > valB ? 1 : -1;
            return valA < valB ? 1 : -1;
        });

        if (filtered.length === 0) {
            this.cryptoTableBody.innerHTML = `<tr><td colspan="8" class="text-center" style="padding: 40px; color: var(--muted);">Активы не найдены</td></tr>`;
            return;
        }

        let html = '';
        filtered.forEach(coin => {
            const isFav = this.watchlist.includes(coin.id);
            const changeClass = (coin.price_change_percentage_24h >= 0) ? 'positive' : 'negative';
            const sign = coin.price_change_percentage_24h >= 0 ? '+' : '';
            const sparklinePts = coin.sparkline_in_7d && coin.sparkline_in_7d.price ? coin.sparkline_in_7d.price : [];
            
            html += `
                <tr>
                    <td class="text-center">
                        <button class="fav-btn ${isFav ? 'active' : ''}" type="button" onclick="app.toggleWatchlist('${coin.id}')" title="Избранное" aria-label="Добавить в избранное">★</button>
                    </td>
                    <td>
                        <div class="coin-cell">
                            <img src="${coin.image}" alt="${coin.name}" class="coin-icon" onerror="this.src='https://assets.coingecko.com/coins/images/1/large/bitcoin.png'">
                            <div class="coin-name-group">
                                <span class="coin-name">${coin.name}</span>
                                <span class="coin-symbol">${coin.symbol}</span>
                            </div>
                        </div>
                    </td>
                    <td class="text-right">$${this.formatPrice(coin.current_price)}</td>
                    <td class="text-right ${changeClass}">${sign}${coin.price_change_percentage_24h.toFixed(2)}%</td>
                    <td class="text-right hide-mobile">$${this.formatBigNumber(coin.total_volume)}</td>
                    <td class="text-right hide-mobile">$${this.formatBigNumber(coin.market_cap)}</td>
                    <td class="text-center">
                        <canvas class="sparkline-canvas" width="100" height="30" data-spark='${JSON.stringify(sparklinePts)}' data-color="${coin.price_change_percentage_24h >= 0 ? '#10b981' : '#ef4444'}"></canvas>
                    </td>
                    <td class="text-right">
                        <button class="btn btn-secondary" style="padding: 6px 12px; font-size: 12px;" type="button" onclick="app.selectCoinForTerminal('${coin.id}')">Торговать</button>
                    </td>
                </tr>
            `;
        });

        this.cryptoTableBody.innerHTML = html;
        this.drawSparklines();
    }

    sortMarkets(field) {
        if (this.currentSort.field === field) {
            this.currentSort.asc = !this.currentSort.asc;
        } else {
            this.currentSort.field = field;
            this.currentSort.asc = false;
        }
        this.renderMarketsTable(this.marketSearch ? this.marketSearch.value : '');
    }

    toggleWatchlist(coinId) {
        if (this.watchlist.includes(coinId)) {
            this.watchlist = this.watchlist.filter(id => id !== coinId);
            this.showToast('Актив удален из избранного');
        } else {
            this.watchlist.push(coinId);
            this.showToast('Актив добавлен в избранное');
        }
        localStorage.setItem('nexus_watchlist', JSON.stringify(this.watchlist));
        this.renderMarketsTable(this.marketSearch ? this.marketSearch.value : '');
    }

    selectCoinForTerminal(coinId) {
        this.activePair = coinId;
        document.querySelectorAll('.terminal-pair-selector .pair-pill').forEach(btn => {
            if (btn.getAttribute('data-pair') === coinId) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
        this.updateTerminalPair();
        const terminalSec = document.getElementById('terminal');
        if (terminalSec) terminalSec.scrollIntoView({ behavior: 'smooth' });
    }

    updateTerminalPair() {
        const coin = this.coinsData.find(c => c.id === this.activePair) || this.coinsData[0];
        if (!coin) return;

        const symbolUpper = coin.symbol.toUpperCase() + '/USDT';
        if (this.heroPairName) this.heroPairName.textContent = symbolUpper;
        if (this.chartPairTitle) this.chartPairTitle.textContent = symbolUpper;
        if (this.heroPrice) this.heroPrice.textContent = '$' + this.formatPrice(coin.current_price);
        if (this.heroConverted) this.heroConverted.textContent = '≈ ' + this.formatPrice(coin.current_price * 95) + ' ₽';

        if (this.heroPairChange) {
            const sign = coin.price_change_percentage_24h >= 0 ? '+' : '';
            this.heroPairChange.textContent = sign + coin.price_change_percentage_24h.toFixed(2) + '%';
            this.heroPairChange.className = coin.price_change_percentage_24h >= 0 ? 'badge-success' : 'badge-danger';
        }

        if (this.tradePriceInput) {
            this.tradePriceInput.value = coin.current_price;
        }
        if (this.amountUnitTag) {
            this.amountUnitTag.textContent = coin.symbol.toUpperCase();
        }

        this.drawHeroMiniChart(coin);
        this.drawMainChart(coin);
        this.renderOrderBook(coin.current_price);
        this.calculateTradeTotal();
    }

    drawHeroMiniChart(coin) {
        if (!this.heroCanvas) return;
        const ctx = this.heroCanvas.getContext('2d');
        const w = this.heroCanvas.width;
        const h = this.heroCanvas.height;
        ctx.clearRect(0, 0, w, h);

        const prices = coin.sparkline_in_7d && coin.sparkline_in_7d.price ? coin.sparkline_in_7d.price : [60,62,61,65,64,68];
        const min = Math.min(...prices);
        const max = Math.max(...prices);
        const range = max - min || 1;

        ctx.beginPath();
        ctx.strokeStyle = '#20D68B';
        ctx.lineWidth = 2;

        prices.forEach((p, i) => {
            const x = (i / (prices.length - 1)) * w;
            const y = h - ((p - min) / range) * (h - 20) - 10;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });
        ctx.stroke();
    }

    drawMainChart(coin = null) {
        if (!this.mainCanvas) return;
        if (!coin) coin = this.coinsData.find(c => c.id === this.activePair) || this.coinsData[0];
        if (!coin) return;

        const ctx = this.mainCanvas.getContext('2d');
        const w = this.mainCanvas.width;
        const h = this.mainCanvas.height;
        ctx.clearRect(0, 0, w, h);

        const basePrice = coin.current_price;
        let points = [];
        let count = 40;
        let p = basePrice * 0.95;
        for(let i=0; i<count; i++) {
            p += (Math.random() - 0.48) * (basePrice * 0.015);
            points.push(p);
        }
        points[points.length - 1] = basePrice;

        const min = Math.min(...points);
        const max = Math.max(...points);
        const range = max - min || 1;

        const gradient = ctx.createLinearGradient(0, 0, 0, h);
        gradient.addColorStop(0, 'rgba(32, 214, 139, 0.3)');
        gradient.addColorStop(1, 'rgba(32, 214, 139, 0.0)');

        ctx.beginPath();
        points.forEach((val, i) => {
            const x = (i / (count - 1)) * w;
            const y = h - 40 - ((val - min) / range) * (h - 70);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        ctx.fillStyle = gradient;
        ctx.fill();

        ctx.beginPath();
        ctx.strokeStyle = '#20D68B';
        ctx.lineWidth = 2;
        points.forEach((val, i) => {
            const x = (i / (count - 1)) * w;
            const y = h - 40 - ((val - min) / range) * (h - 70);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });
        ctx.stroke();

        const lowEl = document.getElementById('statLow');
        const highEl = document.getElementById('statHigh');
        const volEl = document.getElementById('statVolume');
        if (lowEl) lowEl.textContent = '$' + this.formatPrice(min);
        if (highEl) highEl.textContent = '$' + this.formatPrice(max);
        if (volEl) volEl.textContent = '$' + this.formatBigNumber(coin.total_volume);
    }

    drawSparklines() {
        document.querySelectorAll('.sparkline-canvas').forEach(canvas => {
            const ctx = canvas.getContext('2d');
            const w = canvas.width;
            const h = canvas.height;
            const data = JSON.parse(canvas.getAttribute('data-spark') || '[]');
            const color = canvas.getAttribute('data-color') || '#20D68B';

            if (data.length < 2) return;
            ctx.clearRect(0, 0, w, h);

            const min = Math.min(...data);
            const max = Math.max(...data);
            const range = max - min || 1;

            ctx.beginPath();
            ctx.strokeStyle = color;
            ctx.lineWidth = 1.5;

            data.forEach((val, i) => {
                const x = (i / (data.length - 1)) * w;
                const y = h - ((val - min) / range) * (h - 8) - 4;
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            });
            ctx.stroke();
        });
    }

    renderOrderBook(currentPrice) {
        const asksEl = document.getElementById('orderbookAsks');
        const bidsEl = document.getElementById('orderbookBids');
        const spreadEl = document.getElementById('spreadPrice');
        if (!asksEl || !bidsEl) return;

        if (spreadEl) spreadEl.textContent = '$' + this.formatPrice(currentPrice);

        let asksHtml = '';
        for (let i = 5; i >= 1; i--) {
            const askPrice = currentPrice * (1 + i * 0.0004);
            const amount = (Math.random() * 1.5 + 0.1).toFixed(4);
            asksHtml += `<div class="orderbook-row ask"><span>$${this.formatPrice(askPrice)}</span><span>${amount}</span><span>$${this.formatPrice(askPrice * amount)}</span></div>`;
        }
        asksEl.innerHTML = asksHtml;

        let bidsHtml = '';
        for (let i = 1; i <= 5; i++) {
            const bidPrice = currentPrice * (1 - i * 0.0004);
            const amount = (Math.random() * 1.5 + 0.1).toFixed(4);
            bidsHtml += `<div class="orderbook-row bid"><span>$${this.formatPrice(bidPrice)}</span><span>${amount}</span><span>$${this.formatPrice(bidPrice * amount)}</span></div>`;
        }
        bidsEl.innerHTML = bidsHtml;
    }

    calculateTradeTotal() {
        const price = parseFloat(this.tradePriceInput.value) || 0;
        const amount = parseFloat(this.tradeAmountInput.value) || 0;
        const total = price * amount;
        if (this.tradeTotalSum) {
            this.tradeTotalSum.textContent = total.toFixed(2) + ' USDT';
        }
    }

    updateTradeButtonState() {
        if (!this.executeTradeBtn) return;
        if (this.tradeAction === 'buy') {
            this.executeTradeBtn.textContent = 'Купить (Демо)';
            this.executeTradeBtn.className = 'btn btn-success btn-full';
        } else {
            this.executeTradeBtn.textContent = 'Продать (Демо)';
            this.executeTradeBtn.className = 'btn btn-danger btn-full';
        }
    }

    executeTrade() {
        const price = parseFloat(this.tradePriceInput.value) || 0;
        const amount = parseFloat(this.tradeAmountInput.value) || 0;
        const total = price * amount;

        if (amount <= 0) {
            this.showToast('Введите корректное количество');
            return;
        }

        if (this.tradeAction === 'buy' && total > this.userBalance) {
            this.showToast('Недостаточно средств на демо-балансе');
            return;
        }

        if (this.tradeAction === 'buy') {
            this.userBalance -= total;
        } else {
            this.userBalance += total;
        }

        if (this.userBalanceEl) {
            this.userBalanceEl.textContent = this.userBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        }

        const coin = this.coinsData.find(c => c.id === this.activePair) || this.coinsData[0];
        const time = new Date().toLocaleTimeString();
        
        this.tradeHistory.unshift({
            time,
            pair: coin.symbol.toUpperCase() + '/USDT',
            type: this.tradeAction.toUpperCase(),
            price: '$' + this.formatPrice(price),
            amount: amount.toFixed(4),
            sum: '$' + this.formatPrice(total),
            status: 'Исполнено'
        });

        this.renderTradeHistory();
        this.showToast(`Демо-ордер ${this.tradeAction === 'buy' ? 'покупки' : 'продажи'} успешно исполнен!`);
    }

    renderTradeHistory() {
        if (!this.tradeHistoryBody) return;
        if (this.tradeHistory.length === 0) {
            this.tradeHistoryBody.innerHTML = `<tr class="empty-row"><td colspan="7" class="text-center">Нет активных или совершенных сделок в этой сессии</td></tr>`;
            return;
        }

        let html = '';
        this.tradeHistory.forEach(tx => {
            const typeColor = tx.type === 'BUY' ? 'positive' : 'negative';
            html += `
                <tr>
                    <td>${tx.time}</td>
                    <td><strong>${tx.pair}</strong></td>
                    <td class="${typeColor}"><strong>${tx.type}</strong></td>
                    <td class="text-right">${tx.price}</td>
                    <td class="text-right">${tx.amount}</td>
                    <td class="text-right">${tx.sum}</td>
                    <td class="text-center"><span class="badge-success">${tx.status}</span></td>
                </tr>
            `;
        });
        this.tradeHistoryBody.innerHTML = html;
    }

    calculateSwap() {
        const fromAmt = parseFloat(this.swapFromAmount.value) || 0;
        const fromCoin = this.swapFromCoin.value;
        const toCoin = this.swapToCoin.value;

        if (fromCoin === toCoin) {
            this.swapToAmount.value = fromAmt;
            if (this.swapRateText) this.swapRateText.textContent = `1 : 1`;
            return;
        }

        const getPrice = (c) => {
            if (c === 'usdt') return 1;
            const found = this.coinsData.find(item => item.symbol === c);
            return found ? found.current_price : (c === 'btc' ? 64820 : (c === 'eth' ? 3450 : 148));
        };

        const priceFrom = getPrice(fromCoin);
        const priceTo = getPrice(toCoin);
        const totalUsd = fromAmt * priceFrom;
        const converted = totalUsd / priceTo;

        this.swapToAmount.value = converted.toFixed(6);
        if (this.swapRateText) {
            this.swapRateText.textContent = `1 ${fromCoin.toUpperCase()} ≈ ${(priceFrom / priceTo).toFixed(4)} ${toCoin.toUpperCase()}`;
        }
    }

    executeSwap() {
        const fromAmt = parseFloat(this.swapFromAmount.value) || 0;
        if (fromAmt <= 0) {
            this.showToast('Введите корректную сумму для обмена');
            return;
        }
        this.showToast('Демо-обмен успешно завершен! Баланс обновлен.');
        this.swapFromAmount.value = '';
        this.calculateSwap();
    }

    quickTrade(action) {
        this.tradeAction = action;
        document.querySelectorAll('.trade-tab').forEach(t => {
            if (t.getAttribute('data-action') === action) t.classList.add('active');
            else t.classList.remove('active');
        });
        this.updateTradeButtonState();
        const term = document.getElementById('terminal');
        if (term) term.scrollIntoView({ behavior: 'smooth' });
    }

    handleAuthSubmit(e) {
        e.preventDefault();
        this.authModal.classList.remove('open');
        this.showToast('Успешная демо-авторизация! Добро пожаловать в Nexus.');
    }

    showToast(message) {
        const container = document.getElementById('toastContainer');
        if (!container) return;
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        container.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 300);
        }, 3500);
    }

    formatPrice(price) {
        if (!price) return '0.00';
        if (price < 1) return price.toFixed(4);
        return price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }

    formatBigNumber(num) {
        if (!num) return '0';
        if (num >= 1e9) return (num / 1e9).toFixed(2) + 'B';
        if (num >= 1e6) return (num / 1e6).toFixed(2) + 'M';
        if (num >= 1e3) return (num / 1e3).toFixed(2) + 'K';
        return num.toLocaleString();
    }
}

let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new CryptoExchangeApp();
});