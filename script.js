const heartGrid = document.getElementById('heartGrid');

if (heartGrid) {
  const heartSVG = (id) => `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="heartGrad-${id}" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#ff99c8" />
          <stop offset="45%" stop-color="#ff2e88" />
          <stop offset="100%" stop-color="#9b1d5e" />
        </radialGradient>
        <radialGradient id="shine-${id}" cx="30%" cy="28%" r="28%">
          <stop offset="0%" stop-color="rgba(255,255,255,0.85)" />
          <stop offset="100%" stop-color="rgba(255,255,255,0)" />
        </radialGradient>
      </defs>
      <path
        d="M50 88 C20 68 8 48 8 30 C8 16 19 6 33 6 C41 6 47 10 50 16 C53 10 59 6 67 6 C81 6 92 16 92 30 C92 48 80 68 50 88 Z"
        fill="url(#heartGrad-${id})"
      />
      <path
        d="M50 88 C20 68 8 48 8 30 C8 16 19 6 33 6 C41 6 47 10 50 16 C53 10 59 6 67 6 C81 6 92 16 92 30 C92 48 80 68 50 88 Z"
        fill="url(#shine-${id})"
      />
    </svg>
  `;

  for (let i = 0; i < 60; i++) {
    const heart = document.createElement('div');
    heart.className = 'heart-3d';
    heart.style.animationDelay = `${(i % 10) * 0.12 + Math.floor(i / 10) * 0.18}s`;
    heart.innerHTML = heartSVG(i);
    heartGrid.appendChild(heart);
  }
}
