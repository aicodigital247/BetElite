// Main App UI Logic
const App = {
    state: {
        currentPage: 'home',
        walletBalance: 2500.50,
        vipStatus: 'Free',
        userName: ''
    },

    init() {
        this.loadUserState();
        this.setupEventListeners();
        this.renderPredictions();
        this.updateUI();
        console.log("App UI Initialized");
    },

    renderPredictions() {
        const container = document.getElementById('predictions-container');
        if (!container || typeof PredictionsAPI === 'undefined') return;

        // Determine which category to show based on page title or URL
        let category = 'today';
        if (window.location.pathname.includes('tomorrow')) category = 'tomorrow';
        if (window.location.pathname.includes('live')) category = 'live';
        if (window.location.pathname.includes('vip')) category = 'vip';

        let data = [];
        switch(category) {
            case 'tomorrow': data = PredictionsAPI.getTomorrow(); break;
            case 'live': data = PredictionsAPI.getLive(); break;
            case 'vip': data = PredictionsAPI.getVip(); break;
            default: data = PredictionsAPI.getToday();
        }

        if (data.length > 0) {
            // If we have data, we could clear the container and render it
            // For now, let's just log it to confirm API connection
            console.log(`Loaded ${data.length} predictions for ${category}`);
        }
    },

    loadUserState() {
        const user = TelegramApp.getUser();
        this.state.userName = user.first_name || user.username || 'User';
        
        // Load from local storage if exists
        const savedBalance = localStorage.getItem('wallet_balance');
        if (savedBalance) this.state.walletBalance = parseFloat(savedBalance);
    },

    setupEventListeners() {
        // Global click handler for haptic feedback
        document.addEventListener('click', (e) => {
            if (e.target.closest('button') || e.target.closest('a')) {
                TelegramApp.haptic('light');
            }
        });

        // Pull to refresh (simulated)
        let touchStart = 0;
        document.addEventListener('touchstart', e => touchStart = e.touches[0].pageY);
        document.addEventListener('touchend', e => {
            const touchEnd = e.changedTouches[0].pageY;
            if (touchEnd - touchStart > 150 && window.scrollY === 0) {
                this.refreshPage();
            }
        });
    },

    refreshPage() {
        TelegramApp.haptic('medium');
        const loader = document.createElement('div');
        loader.className = 'fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm';
        loader.innerHTML = '<div class="w-12 h-12 border-4 border-brand-green border-t-transparent rounded-full animate-spin"></div>';
        document.body.appendChild(loader);
        
        setTimeout(() => {
            loader.remove();
            location.reload();
        }, 1000);
    },

    updateUI() {
        // Shared UI element updates
        const balanceElements = document.querySelectorAll('.wallet-balance');
        balanceElements.forEach(el => el.textContent = `$${this.state.walletBalance.toLocaleString()}`);

        const nameElements = document.querySelectorAll('.user-name');
        nameElements.forEach(el => el.textContent = this.state.userName);

        const avatarElements = document.querySelectorAll('.user-avatar');
        avatarElements.forEach(el => {
            const user = TelegramApp.getUser();
            if (user.photo_url) el.src = user.photo_url;
        });
    },

    formatOdds(odds) {
        return odds.toFixed(2);
    },

    copyToClipboard(text, message = 'Copied to clipboard!') {
        navigator.clipboard.writeText(text).then(() => {
            this.showToast(message);
            TelegramApp.haptic('success');
        });
    },

    showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'fixed bottom-24 left-1/2 -translate-x-1/2 z-[100] bg-brand-green text-black px-6 py-3 rounded-full font-bold shadow-lg animate-bounce';
        toast.textContent = message;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
    }
};

document.addEventListener('DOMContentLoaded', () => App.init());
