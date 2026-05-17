// Telegram Mini App SDK Wrapper
const TG = window.Telegram.WebApp;

const TelegramApp = {
    init() {
        TG.ready();
        TG.expand();
        
        // Apply Telegram Theme
        this.applyTheme();
        
        // Setup Event Listeners
        TG.onEvent('themeChanged', () => this.applyTheme());
        
        console.log("Telegram App Initialized:", TG.initDataUnsafe);
    },

    applyTheme() {
        const root = document.documentElement;
        const colorScheme = TG.colorScheme || 'dark';
        
        if (colorScheme === 'dark') {
            document.body.classList.add('dark');
        } else {
            document.body.classList.remove('dark');
        }

        // Set Header Color
        TG.setHeaderColor(TG.themeParams.header_bg_color || '#0A0F1D');
        TG.setBackgroundColor(TG.themeParams.bg_color || '#0A0F1D');
    },

    haptic(style = 'light') {
        if (TG.HapticFeedback) {
            switch(style) {
                case 'light': TG.HapticFeedback.impactOccurred('light'); break;
                case 'medium': TG.HapticFeedback.impactOccurred('medium'); break;
                case 'heavy': TG.HapticFeedback.impactOccurred('heavy'); break;
                case 'success': TG.HapticFeedback.notificationOccurred('success'); break;
                case 'error': TG.HapticFeedback.notificationOccurred('error'); break;
                case 'warning': TG.HapticFeedback.notificationOccurred('warning'); break;
            }
        }
    },

    toggleBackButton(visible, callback) {
        if (TG.BackButton) {
            if (visible) {
                TG.BackButton.show();
                if (callback) TG.BackButton.onClick(callback);
            } else {
                TG.BackButton.hide();
            }
        }
    },

    showAlert(message) {
        TG.showAlert(message);
    },

    showConfirm(message, callback) {
        TG.showConfirm(message, callback);
    },

    getUser() {
        return TG.initDataUnsafe.user || {
            id: 0,
            first_name: "Guest",
            last_name: "User",
            username: "guest_user",
            photo_url: "https://ui-avatars.com/api/?name=Guest+User&background=00FF88&color=000"
        };
    }
};

// Auto Init
document.addEventListener('DOMContentLoaded', () => {
    TelegramApp.init();
});
