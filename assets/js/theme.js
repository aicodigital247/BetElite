// Inject Tailwind v4 Theme for Static Setup
const themeStyle = document.createElement('style');
themeStyle.type = 'text/tailwindcss';
themeStyle.textContent = `
@theme {
  --color-brand-green: #00FF88;
  --color-brand-red: #FF4D4D;
  --color-brand-gold: #FFD700;
  --color-brand-blue: #00A3FF;
  --color-brand-orange: #FF8A00;
  --color-bg-dark: #0A0F1D;
  --color-card-dark: rgba(255, 255, 255, 0.05);

  --font-sans: 'Inter', system-ui, -apple-system, sans-serif;
  --font-display: 'Outfit', sans-serif;
}
`;
document.head.appendChild(themeStyle);
