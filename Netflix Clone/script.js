// script.js — Local images version (final)
// DOM-ready wrapper
document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Config: local images list (edit or extend) ---------- */
  const LOCAL_MOVIES = [
    { title: "Inception", image: "images/inception.jpg", overview: "A thief who steals corporate secrets..." },
    { title: "The Dark Knight", image: "images/dark_knight.jpg", overview: "Batman faces the Joker..." },
    { title: "Interstellar", image: "images/interstellar.jpg", overview: "A team travels through a wormhole..." },
    { title: "The Witcher", image: "images/witcher.jpg", overview: "Monster hunter Geralt navigates a morally grey world." },
    { title: "Extraction", image: "images/extraction.jpg", overview: "A black-market mercenary embarks on a rescue mission." },
    { title: "Money Heist", image: "images/money_heist.jpg", overview: "A criminal mastermind recruits eight people..." },
    { title: "Wednesday", image: "images/wednesday.jpg", overview: "A YA series following Wednesday Addams..." },
    { title: "Breaking Bad", image: "images/breaking_bad.jpg", overview: "A chemistry teacher turns to manufacturing meth." }
  ];
  const FALLBACK = "images/placeholder.jpg";

  /* ---------- Helpers ---------- */
  function createCard(movie) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.tabIndex = 0;

    const img = document.createElement('img');
    img.src = movie.image || FALLBACK;
    img.alt = movie.title || 'Movie poster';
    img.loading = 'lazy';
    img.onerror = () => { img.src = FALLBACK; };
    card.appendChild(img);

    const info = document.createElement('div');
    info.className = 'movie-info';
    info.innerHTML = `<strong>${movie.title}</strong>`;
    card.appendChild(info);

    // open modal on click / Enter key
    card.addEventListener('click', () => openInfoModal(movie));
    card.addEventListener('keydown', (e) => { if (e.key === 'Enter') openInfoModal(movie); });

    return card;
  }

  function populate(containerId, movies) {
    const container = document.getElementById(containerId);
    if (!container) return console.warn('Missing container:', containerId);
    container.innerHTML = ''; // clear prior
    movies.forEach(m => container.appendChild(createCard(m)));
  }

  /* ---------- Populate rows ---------- */
  populate('trending', LOCAL_MOVIES);
  populate('top-picks', LOCAL_MOVIES.slice().reverse());

  /* ---------- Row arrow handlers ---------- */
  document.querySelectorAll('.row-next').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.target;
      const container = document.getElementById(target);
      if (!container) return;
      container.scrollBy({ left: 640, behavior: 'smooth' });
    });
  });
  document.querySelectorAll('.row-prev').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.target;
      const container = document.getElementById(target);
      if (!container) return;
      container.scrollBy({ left: -640, behavior: 'smooth' });
    });
  });

  // keyboard arrow support on focused row
  document.querySelectorAll('.movie-container').forEach(row => {
    row.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') row.scrollBy({ left: 220, behavior: 'smooth' });
      if (e.key === 'ArrowLeft') row.scrollBy({ left: -220, behavior: 'smooth' });
    });
  });

  /* ---------- Hero buttons ---------- */
  const heroPlay = document.querySelector('.btn.play');
  const heroInfo = document.querySelector('.btn.info');

  if (heroPlay) {
    heroPlay.addEventListener('click', () => {
      // Simulated play — replace with real player/modal if needed
      alert('Play clicked — implement a video modal or redirect to watch.');
    });
  }
  if (heroInfo) {
    heroInfo.addEventListener('click', () => {
      openInfoModal({
        title: document.getElementById('hero-title').innerText || 'Featured',
        overview: document.getElementById('hero-desc').innerText || 'Featured description.'
      });
    });
  }

  /* ---------- Simple modal (in-DOM) ---------- */
  const modal = document.createElement('div');
  modal.id = 'info-modal';
  Object.assign(modal.style, {
    position: 'fixed', inset: '0', display: 'none', alignItems: 'center', justifyContent: 'center',
    background: 'rgba(0,0,0,0.65)', zIndex: 9999, padding: '18px'
  });
  modal.innerHTML = `
    <div style="max-width:880px; width:100%; background:#0b0b0b; color:#fff; border-radius:10px; padding:20px; position:relative;">
      <button id="modal-close" aria-label="Close" style="position:absolute; right:12px; top:12px; background:transparent; border:none; color:#fff; font-size:20px; cursor:pointer;">✕</button>
      <div style="display:flex; gap:16px; align-items:flex-start;">
        <div id="modal-image" style="flex:0 0 200px; border-radius:6px; overflow:hidden; background:#222"><img id="modal-img" src="" alt="" style="width:100%; height:100%; object-fit:cover;" /></div>
        <div style="flex:1;">
          <h2 id="modal-title" style="margin-bottom:8px;"></h2>
          <p id="modal-overview" style="opacity:0.9; line-height:1.4;"></p>
          <div style="margin-top:14px;">
            <button id="modal-play" style="padding:8px 12px; font-weight:700; cursor:pointer;">▶ Play</button>
          </div>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  function openInfoModal(movie) {
    const title = movie.title || movie.name || 'Untitled';
    const overview = movie.overview || 'No description available.';
    const poster = movie.image || FALLBACK;

    document.getElementById('modal-title').innerText = title;
    document.getElementById('modal-overview').innerText = overview;
    const modalImg = document.getElementById('modal-img');
    modalImg.src = poster;
    modalImg.alt = title;
    modal.style.display = 'flex';

    document.getElementById('modal-play').onclick = () => {
      alert(`Simulated play for "${title}". Replace with a player/iframe as needed.`);
    };
  }

  // close handlers
  document.getElementById('modal-close').addEventListener('click', () => modal.style.display = 'none');
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.style.display = 'none'; });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') modal.style.display = 'none'; });

  /* ---------- Set hero default (optional) ---------- */
  // If you want, set a hero title/desc based on the first movie:
  const first = LOCAL_MOVIES[0];
  if (first) {
    const heroTitle = document.getElementById('hero-title');
    const heroDesc = document.getElementById('hero-desc');
    if (heroTitle) heroTitle.innerText = first.title;
    if (heroDesc) heroDesc.innerText = first.overview || 'Featured movie';
    const heroEl = document.getElementById('hero');
    if (heroEl) heroEl.style.backgroundImage = `linear-gradient(180deg, rgba(0,0,0,0.2), rgba(0,0,0,0.7)), url('${first.image || FALLBACK}')`;
  }

  console.log('Netflix clone (local) initialized.');

}); // DOMContentLoaded end
