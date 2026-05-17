// Mock Sports Prediction Data
const PredictionsData = {
    football: [
        {
            id: 1,
            league: "Premier League",
            teams: { home: "Arsenal", away: "Chelsea", homeLogo: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", awayLogo: "🏴󠁧󠁢󠁥󠁮󠁧󠁿" },
            time: "20:00",
            prediction: "Home Win",
            odds: 1.85,
            confidence: 85,
            isVip: false,
            status: "upcoming"
        },
        {
            id: 2,
            league: "Champions League",
            teams: { home: "Real Madrid", away: "Man City", homeLogo: "🇪🇸", awayLogo: "🏴󠁧󠁢󠁥󠁮󠁧󠁿" },
            time: "21:00",
            prediction: "Over 2.5 Goals",
            odds: 1.65,
            confidence: 90,
            isVip: true,
            status: "upcoming"
        }
    ],
    basketball: [
        {
            id: 3,
            league: "NBA",
            teams: { home: "Lakers", away: "Warriors", homeLogo: "🏀", awayLogo: "🏀" },
            time: "02:30",
            prediction: "Lakers -4.5",
            odds: 1.91,
            confidence: 78,
            isVip: false,
            status: "upcoming"
        }
    ],
    live: [
        {
            id: 101,
            league: "La Liga",
            teams: { home: "Barcelona", away: "Getafe" },
            score: "2 - 0",
            minute: "64'",
            prediction: "Next Goal: Barcelona",
            odds: 2.10,
            momentum: 75
        }
    ],
    results: [
        {
            id: 201,
            league: "Serie A",
            teams: { home: "Inter", away: "Milan" },
            score: "1 - 0",
            prediction: "Home Win",
            won: true
        },
        {
            id: 202,
            league: "Ligue 1",
            teams: { home: "PSG", away: "Monaco" },
            score: "2 - 2",
            prediction: "Away Win",
            won: false
        }
    ],
    leaderboard: [
        { name: "PredictionKing", wins: 154, winRate: 88, avatar: "🤴" },
        { name: "SportsWizard", wins: 142, winRate: 85, avatar: "🧙" },
        { name: "BetMaster", wins: 128, winRate: 82, avatar: "🏆" }
    ]
};

const PredictionsAPI = {
    getToday() {
        return this.filterByDate('today');
    },
    getTomorrow() {
        return this.filterByDate('tomorrow');
    },
    getLive() {
        return PredictionsData.live;
    },
    getResults() {
        return PredictionsData.results;
    },
    getVip() {
        return PredictionsData.football.filter(p => p.isVip);
    },
    getLeaderboard() {
        return PredictionsData.leaderboard;
    },
    filterByDate(date) {
        // Simple logic for dummy data
        return [...PredictionsData.football, ...PredictionsData.basketball];
    }
};
