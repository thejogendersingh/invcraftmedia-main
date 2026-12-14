(() => {
  const button = document.getElementById('music-toggle');
  const flip = button.querySelector('.radio-flip');
  const petals = document.querySelector('.wedding-petals');
  const reduced = document.documentElement.classList.contains('reduce-motion');

  const YT_ID = '4tsYxAtHo0w';
  const START_SEC = 8;

  let ytPlayer = null;
  let ytReady = false;
  let isPlaying = false;
  let isMuted = false;
  let pendingPlay = false;
  let resumeAfterHidden = false;
  let flipTimer = 0;
  let returnTimer = 0;
  let didInitialSeek = false;

  function ensurePlayer() {
    if (ytPlayer) return;
    if (!document.getElementById('yt-bg-player')) {
      const div = document.createElement('div');
      div.id = 'yt-bg-player';
      div.style.cssText = 'position:fixed;right:0;bottom:0;width:200px;height:200px;opacity:0.001;pointer-events:none;z-index:-1;';
      document.body.appendChild(div);
    }
    const create = () => {
      if (ytPlayer || !window.YT || !window.YT.Player) return;
      ytPlayer = new window.YT.Player('yt-bg-player', {
        height: '200',
        width: '200',
        videoId: YT_ID,
        playerVars: {
          autoplay: 0,
          controls: 0,
          playsinline: 1,
          rel: 0,
          start: START_SEC,
          origin: window.location.origin
        },
        events: {
          onReady: (e) => {
            ytReady = true;
            if (pendingPlay) {
              e.target.unMute();
              e.target.setVolume(75);
              e.target.seekTo(START_SEC, true);
              e.target.playVideo();
              isPlaying = true;
              isMuted = false;
              update();
            }
          },
          onStateChange: (e) => {
            if (!window.YT) return;
            if (e.data === window.YT.PlayerState.PLAYING && !didInitialSeek) {
              didInitialSeek = true;
              try {
                if (e.target.getCurrentTime() < START_SEC - 0.5) {
                  e.target.seekTo(START_SEC, true);
                }
              } catch (_) {}
            }
            if (e.data === window.YT.PlayerState.ENDED) {
              e.target.seekTo(START_SEC, true);
              e.target.playVideo();
            }
          }
        }
      });
    };
    if (window.YT && window.YT.Player) {
      create();
    } else {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof prev === 'function') prev();
        create();
      };
      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        tag.async = true;
        document.head.appendChild(tag);
      }
    }
  }

  function update() {
    const active = isPlaying && !isMuted;
    button.classList.toggle('playing', active);
    button.setAttribute('aria-pressed', String(active));
    const label = !isPlaying ? 'Play wedding music' : isMuted ? 'Unmute wedding music' : 'Mute wedding music';
    button.setAttribute('aria-label', label);
    button.title = label;
  }

  function playFromStart() {
    pendingPlay = true;
    isPlaying = true;
    isMuted = false;
    ensurePlayer();
    if (ytReady && ytPlayer) {
      try {
        ytPlayer.unMute();
        ytPlayer.setVolume(75);
        ytPlayer.seekTo(START_SEC, true);
        ytPlayer.playVideo();
      } catch (_) {}
    }
    update();
  }

  button.addEventListener('click', () => {
    if (!isPlaying) {
      playFromStart();
    } else {
      isMuted = !isMuted;
      if (ytReady && ytPlayer) {
        try {
          if (isMuted) ytPlayer.mute();
          else { ytPlayer.unMute(); ytPlayer.playVideo(); }
        } catch (_) {}
      }
      update();
    }
  });

  document.getElementById('seal').addEventListener('click', () => {
    if (!isPlaying) playFromStart();
  });

  ensurePlayer();

  function startFlips() {
    clearInterval(flipTimer);
    if (!reduced && !document.hidden) {
      flipTimer = setInterval(() => {
        flip.classList.add('show-logo');
        clearTimeout(returnTimer);
        returnTimer = setTimeout(() => flip.classList.remove('show-logo'), 4000);
      }, 20000);
    }
  }

  if (!reduced) {
    const colors = ['#d7aab0', '#dcbf98', '#e8c3bd'];
    for (let i = 0; i < 8; i++) {
      const p = document.createElement('i');
      p.className = 'wedding-petal';
      p.style.setProperty('--left', (8 + i * 12) % 98 + '%');
      p.style.setProperty('--size', (5 + i % 3) + 'px');
      p.style.setProperty('--duration', (22 + i % 5 * 2) + 's');
      p.style.setProperty('--delay', (-i * 3.7) + 's');
      p.style.setProperty('--drift', (i % 2 ? '-' : '') + (15 + i * 4) + 'px');
      p.style.setProperty('--turn', (i % 2 ? '-' : '') + (130 + i * 17) + 'deg');
      p.style.setProperty('--color', colors[i % 3]);
      petals.append(p);
    }
  }

  document.addEventListener('visibilitychange', () => {
    document.documentElement.classList.toggle('effects-sleep', document.hidden);
    if (document.hidden) {
      resumeAfterHidden = isPlaying && !isMuted;
      if (ytReady && ytPlayer) {
        try { ytPlayer.pauseVideo(); } catch (_) {}
      }
      clearInterval(flipTimer);
      clearTimeout(returnTimer);
      flip.classList.remove('show-logo');
    } else {
      startFlips();
      if (resumeAfterHidden && ytReady && ytPlayer) {
        resumeAfterHidden = false;
        try { ytPlayer.playVideo(); } catch (_) {}
      }
    }
  });

  startFlips();
  update();
})();
