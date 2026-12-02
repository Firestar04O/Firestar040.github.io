const games = [
  {
    id: 'doomward', title: 'Doomward', color: '#fcc566', poster: 'doomward-nivel-actual.png',
    meta: ['Acción 3D en primera persona · Windows · En desarrollo', 'First-person 3D action · Windows · In development'],
    intro: ['Desciende por una torre medieval y encadena acciones para mantener el combo.', 'Descend through a medieval tower and chain actions to keep your combo going.'],
    award: ['1.er lugar · International Game Jam 2026', '1st place · International Game Jam 2026'],
    role: ['Diseñé niveles durante la jam. Después seguí trabajando en los shaders, el skybox personalizado, la rotoscopía de las manos y la interfaz de estadísticas.', 'I designed levels during the jam. Afterward, I worked on shaders, the custom skybox, rotoscoped hands and the stats interface.'],
    motion: 'doomward-gameplay-actual.mp4', loop: true,
    links: [['https://nasser154.itch.io/doomward', 'Descargar versión de la jam', 'Download jam build']],
    videos: [['doomward-gameplay-actual.mp4', 'Ver gameplay actual', 'Watch current gameplay']],
    galleryTitle: ['Skybox durante la caída', 'Skybox during the fall'],
    shots: [
      ['doomward-jam-skybox.png', 'Jam · Cielo de Unity. Captura de gameplay de terceros.', 'Jam build · Unity skybox. Screenshot from third-party gameplay.'],
      ['doomward-actual-skybox.png', 'Versión actual · Skybox personalizado.', 'Current build · Custom skybox.']
    ]
  },
  {
    id: 'artemis-q', title: 'Artemis Q', color: '#6ce7ed', poster: 'artemis-menu.png',
    meta: ['Puzzle 2D · Ciencia ficción · En desarrollo', '2D puzzle · Sci-fi · In development'],
    intro: ['Explora la superficie lunar y resuelve puzzles para investigar sus anomalías.', 'Explore the lunar surface and solve puzzles to investigate its anomalies.'],
    award: ['2.º lugar tras los multiplicadores · Jam ACMUD 2026', '2nd place after multipliers · Jam ACMUD 2026'],
    role: ['Me encargué del pixel art, incluida la cinemática. Codiseñé los puzzles, compuse la música chiptune y preparé el flujograma.', 'I led the pixel art work, including the cutscene. I co-designed the puzzles, composed the chiptune music and prepared the flowchart.'],
    motion: 'artemis-q-transicion-menu.mp4',
    links: [['https://firestar04o.itch.io/artemis-g', 'Descargar en itch.io', 'Download on itch.io'], ['https://itch.io/jam/jam-acmud-2026/results', 'Votación de itch.io · 3.º en Overall', 'itch.io voting · 3rd overall']],
    videos: [['artemis-q-avance-cinematica.mp4', 'Ver cinemática', 'Watch cutscene']],
    shots: [['artemis-game.png', 'Gameplay de Artemis Q.', 'Artemis Q gameplay.'], ['artemis-resultado.png', 'Anuncio del segundo puesto tras los multiplicadores.', 'Second-place announcement after multipliers.']]
  },
  {
    id: 'trick-or-treat', title: 'Trick or Treat: Midnight Mission', color: '#ffab65', poster: 'GamePlayTrickOrTreatGame.jpg',
    meta: ['Plataformas 2D · Windows · Publicado', '2D platformer · Windows · Released'],
    intro: ['Recupera los ingredientes de una poción antes de que los dulces se apoderen de la noche.', 'Recover the potion’s ingredients before the sweets take over the night.'],
    role: ['Trabajé en el arte, las mecánicas, la programación y el codiseño. Ajusté el alcance para que el equipo pudiera entregar en la jam.', 'I worked on art, mechanics, programming and co-design. I narrowed the scope so the team could ship a jam build.'],
    links: [['https://firestar04o.itch.io/trick-or-treat-midnight-mission', 'Descargar en itch.io', 'Download on itch.io'], ['https://itch.io/jam/international-game-jam-by-canadore-tecsup/rate/3971644', 'Entrega de la jam de 2025', '2025 jam submission']],
    videos: [['GamePlayTrickOrTreatGame.mp4', 'Ver gameplay', 'Watch gameplay']],
    extras: [['CostumesDesign.mp4', 'Ver diseños de disfraces no implementados', 'See unused costume designs']]
  },
  {
    id: 'winaypaq', title: 'Wiñaypaq', color: '#fbcae4', poster: 'WinaypacGameplay.jpg',
    meta: ['Rompecabezas · Prototipo', 'Puzzle · Prototype'],
    intro: ['Arma un rompecabezas inspirado en telares.', 'Assemble a puzzle inspired by woven textiles.'],
    role: ['Diseñé el rompecabezas y trabajé en el arte del prototipo.', 'I designed the puzzle and worked on the prototype’s art.'],
    videos: [['WinaypacGameplay.mp4', 'Ver prototipo', 'Watch prototype']]
  },
  {
    id: 'el-incidente', title: 'El incidente del instituto', color: '#a8c7ff', poster: 'ElIncidenteDelInstitutoGameplay.jpg',
    meta: ['Juego 2D · Proyecto de estudios', '2D game · Student project'],
    intro: ['Recoge llaves y esquiva a dos enemigos para escapar de un instituto maldito.', 'Collect keys and evade two enemies to escape a cursed institute.'],
    role: ['Me encargué del arte en pixel art y colaboré en el diseño. El protagonista nació como un personaje de mi curso de dibujo.', 'I created the pixel art and contributed to the design. The main character started as a drawing-class project.'],
    videos: [['ElIncidenteDelInstitutoGameplay.mp4', 'Ver gameplay', 'Watch gameplay']]
  },
  {
    id: 'art-of-the-soul', title: 'Art of the Soul', color: '#c9b4ff', poster: 'ArtOfTheSoulGameplay.jpg',
    meta: ['Acción · Publicado', 'Action · Released'],
    intro: ['Proyecto de equipo para Tecsup Game Jam #2.', 'A team project for Tecsup Game Jam #2.'],
    role: ['Hice el fondo animado, la barra de vida y el efecto del ataque yin-yang. También animé al ninja a partir de un sprite estático del equipo.', 'I created the animated background, health bar and yin-yang attack effect. I also animated the ninja using a static sprite from the team.'],
    links: [['https://123john123.itch.io/art-of-the-soul', 'Ver en itch.io', 'View on itch.io'], ['https://itch.io/jam/tecsup-game-jam-2', 'Ver la jam', 'View the jam']],
    videos: [['ArtOfTheSoulGameplay.mp4', 'Ver gameplay', 'Watch gameplay']],
    extras: [['SeguroQueHiceEsto.mp4', 'Ver arte y animaciones', 'See art and animations']],
    note: ['La galería incluye una transformación creada para la jam que quedó fuera de la versión publicada.', 'The gallery includes a transformation animation made for the jam that stayed out of the released build.']
  }
];

const chapterList = document.querySelector('#chapters');
const index = document.querySelector('#game-index');
const languageButton = document.querySelector('#language');
const dialog = document.querySelector('#player');
const player = dialog.querySelector('video');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let language = 0;
try { language = Number(localStorage.getItem('firestar-language') === 'en'); } catch {}
let observer;

function translate(pair) { return pair[language]; }

function videoButtons(videos = []) {
  return videos.map(([src, es, en]) => '<button type="button" data-video="' + src + '">' + translate([es, en]) + '</button>').join('');
}

function render() {
  const english = language === 1;
  document.documentElement.lang = english ? 'en' : 'es';
  document.querySelectorAll('[data-en]').forEach(element => {
    element.dataset.es ??= element.textContent;
    element.textContent = english ? element.dataset.en : element.dataset.es;
  });
  languageButton.textContent = english ? 'ES' : 'EN';
  languageButton.setAttribute('aria-label', english ? 'Cambiar a español' : 'Switch to English');
  index.setAttribute('aria-label', english ? 'Game index' : 'Índice de juegos');
  document.querySelector('header nav').setAttribute('aria-label', english ? 'Sections' : 'Secciones');
  index.innerHTML = games.map(game => '<a href="#' + game.id + '">' + game.title + '</a>').join('');
  observer?.disconnect();
  chapterList.innerHTML = games.map((game, i) => `
    <article id="${game.id}" style="--accent:${game.color}" aria-labelledby="${game.id}-title">
      <div class="stage">
        ${game.motion ? `<video class="chapter-bg" aria-hidden="true" muted playsinline preload="none" poster="media/${game.poster}" data-src="media/${game.motion}" ${game.loop ? 'loop' : ''}></video>` : `<img class="chapter-bg" alt="" loading="lazy" src="media/${game.poster}">`}
        ${game.motion ? `<button type="button" class="motion">${translate(['Reproducir fondo','Play background'])}</button>` : ''}
        <div class="stage-copy wrap">
          <p class="eyebrow">${english ? 'Chapter' : 'Capítulo'} ${String(i + 1).padStart(2, '0')} · ${translate(game.meta)}</p>
          <h3 id="${game.id}-title">${game.title}</h3>
          <p>${translate(game.intro)}</p>
          ${game.award ? `<p class="award">${translate(game.award)}</p>` : ''}
          <div class="actions">
            ${(game.links || []).map(([href, es, en]) => `<a class="button" href="${href}">${translate([es,en])}</a>`).join('')}
            ${videoButtons(game.videos)}
          </div>
        </div>
      </div>
      <div class="details wrap">
        <h4>${translate(['Mi aporte', 'My contribution'])}</h4>
        <p>${translate(game.role)}</p>
        ${game.note ? `<p>${translate(game.note)}</p>` : ''}
        ${game.extras ? `<div class="actions">${videoButtons(game.extras)}</div>` : ''}
        ${game.galleryTitle ? `<h4 style="margin-top:1.5rem">${translate(game.galleryTitle)}</h4>` : ''}
        ${game.shots ? `<div class="gallery">${game.shots.map(([file, es, en]) => `<figure><img src="media/${file}" alt="" loading="lazy"><figcaption>${translate([es,en])}</figcaption></figure>`).join('')}</div>` : ''}
      </div>
    </article>`).join('');
  setupMotion();
}

function setupMotion() {
  const backgrounds = [...chapterList.querySelectorAll('.stage video')];
  function play(video) {
    backgrounds.filter(other => other !== video).forEach(other => other.pause());
    if (!video.src) video.src = video.dataset.src;
    video.muted = true;
    video.play().catch(() => {});
  }
  observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const video = entry.target.querySelector('video');
      if (!entry.isIntersecting) video.pause();
      else if (!dialog.open && !reducedMotion.matches && !video.dataset.paused && !video.ended) play(video);
    }
  }, {threshold: 0.5});
  backgrounds.forEach(video => {
    const stage = video.closest('.stage');
    const control = stage.querySelector('button.motion');
    const sync = () => {
      control.textContent = video.ended ? translate(['Repetir fondo','Replay background']) :
        video.paused ? translate(['Reproducir fondo','Play background']) : translate(['Pausar fondo','Pause background']);
    };
    control.addEventListener('click', () => {
      if (video.paused) {
        delete video.dataset.paused;
        if (video.ended) video.currentTime = 0;
        play(video);
      } else {
        video.dataset.paused = 'true';
        video.pause();
      }
    });
    ['play', 'pause', 'ended'].forEach(event => video.addEventListener(event, sync));
    observer.observe(stage);
  });
}

languageButton.addEventListener('click', () => {
  language = 1 - language;
  try { localStorage.setItem('firestar-language', language ? 'en' : 'es'); } catch {}
  render();
});
chapterList.addEventListener('click', event => {
  const button = event.target.closest('[data-video]');
  if (!button) return;
  chapterList.querySelectorAll('.stage video').forEach(video => video.pause());
  document.querySelector('#video-title').textContent = button.textContent;
  player.src = 'media/' + button.dataset.video;
  dialog.showModal();
  player.play().catch(() => {});
});
document.querySelector('#close-player').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => {
  player.pause();
  player.removeAttribute('src');
  player.load();
});
render();

