/* ────────────────────────────────────────────
     CONFIG
  ──────────────────────────────────────────── */
  const CONFIG = {
    name: "Ellysa",
    senderName: "[Your Name]",
    phase1Text: "Hi, {name}! Today is your special day. A journey of beautiful milestones begins now... ✨",
    phase4Text: "We hope this interactive story brings a huge smile to your face. Let's look back on some of the wonderful memories we share!",
    modalMessage: `"To the most amazing debutante — may your 18th year bring you endless happiness, beautiful growth, and the fulfillment of all your hearts desires. Happy Debut, {name}!"`,
    wishes: [
      "🌸 May your path always be lined with beautiful sakura blossoms and sweet joy!",
      "✨ May your heart always stay light, and your dreams lift you high!",
      "💖 Wishing you deep laughter, wonderful adventures, and perfect health!",
      "🌟 Cheers to 18! The world is yours to explore and shine in!"
    ]
  };

  let blossomsCaught = 0;
  let boyStep = 0;
  let isStepping = false;
  let musicContext = null;
  let musicTimer = null;
  let isMusicPlaying = false;
  const isMobile = () => window.matchMedia('(max-width: 768px)').matches;
  const totalSteps = 6;
  const walkPath = {
    start: { x: 9, y: 87 },
    c1: { x: 17, y: 76 },
    c2: { x: 28, y: 70 },
    mid: { x: 41, y: 68 },
    c3: { x: 56, y: 66 },
    c4: { x: 66, y: 70 },
    bend: { x: 73, y: 63 },
    c5: { x: 78, y: 58 },
    c6: { x: 78, y: 57 },
    end: { x: 80, y: 57 }
  };
  const girlFoot = { x: 80, y: 57 };

  function fill(str) {
    return str.replace(/\{name\}/g, CONFIG.name);
  }

  function scheduleMusicLoop() {
    if (!musicContext || !isMusicPlaying) return;

    const now = musicContext.currentTime;
    const notes = [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880, 783.99];
    notes.forEach((freq, index) => {
      const start = now + index * 0.42;
      const osc = musicContext.createOscillator();
      const gain = musicContext.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.045, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.34);
      osc.connect(gain);
      gain.connect(musicContext.destination);
      osc.start(start);
      osc.stop(start + 0.38);
    });

    musicTimer = setTimeout(scheduleMusicLoop, notes.length * 420);
  }

  function setMusicButton() {
    const btn = document.getElementById('music-toggle');
    if (!btn) return;
    btn.classList.toggle('is-playing', isMusicPlaying);
    btn.setAttribute('aria-pressed', String(isMusicPlaying));
    btn.textContent = isMusicPlaying ? 'Music On' : 'Music';
  }

  async function startMusic() {
    if (isMusicPlaying) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    musicContext ||= new AudioContext();
    if (musicContext.state === 'suspended') await musicContext.resume();
    isMusicPlaying = true;
    setMusicButton();
    scheduleMusicLoop();
  }

  function stopMusic() {
    isMusicPlaying = false;
    clearTimeout(musicTimer);
    setMusicButton();
  }

  function toggleMusic(e) {
    e.stopPropagation();
    isMusicPlaying ? stopMusic() : startMusic();
  }

  /* ────────────────────────────────────────────
     Typewriter Effect
  ──────────────────────────────────────────── */
  function typewrite(el, text, speed = 35, cb) {
    el.textContent = '';
    el.classList.add('typing');
    let i = 0;
    const tick = () => {
      if (i < text.length) {
        el.textContent += text[i++];
        setTimeout(tick, speed);
      } else {
        el.classList.remove('typing');
        cb && cb();
      }
    };
    tick();
  }

  /* ────────────────────────────────────────────
     Click Sparkles Effect
  ──────────────────────────────────────────── */
  function spawnClickSparkle(e) {
    startMusic();
    const emojis = ['✨', '🌸', '💖', '⭐', '🎈'];
    const count = isMobile() ? 2 : 5;
    for (let i = 0; i < count; i++) {
      const sparkle = document.createElement('span');
      sparkle.className = 'click-sparkle';
      sparkle.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      sparkle.style.left = `${e.clientX}px`;
      sparkle.style.top = `${e.clientY}px`;

      const angle = Math.random() * Math.PI * 2;
      const distance = 40 + Math.random() * 60;
      sparkle.style.setProperty('--dx', `${Math.cos(angle) * distance}px`);
      sparkle.style.setProperty('--dy', `${Math.sin(angle) * distance}px`);

      document.body.appendChild(sparkle);

      setTimeout(() => sparkle.remove(), 1200);
    }
  }

  /* ────────────────────────────────────────────
     Petals Rain
  ──────────────────────────────────────────── */
  function spawnPetals() {
    const container = document.getElementById('petals-container');
    const petalCount = isMobile() ? 12 : 25;
    const petalSVGs = [
      `<svg width="20" height="20" viewBox="0 0 20 20"><ellipse cx="10" cy="10" rx="9" ry="5" fill="#ffb3c6" transform="rotate(-30,10,10)"/></svg>`,
      `<svg width="20" height="20" viewBox="0 0 20 20"><ellipse cx="10" cy="10" rx="8" ry="5" fill="#ffd6e0" transform="rotate(20,10,10)"/></svg>`,
      `<svg width="20" height="20" viewBox="0 0 20 20"><ellipse cx="10" cy="10" rx="9" ry="4" fill="#fecfef" transform="rotate(-50,10,10)"/></svg>`
    ];
    for (let i = 0; i < petalCount; i++) {
      const p = document.createElement('div');
      p.className = 'petal';
      p.innerHTML = petalSVGs[Math.floor(Math.random() * petalSVGs.length)];
      p.style.left = `${Math.random() * 100}%`;
      p.style.width = p.style.height = `${12 + Math.random() * 14}px`;
      p.style.animationDuration = `${5 + Math.random() * 7}s`;
      p.style.animationDelay = `${-Math.random() * 10}s`;
      container.appendChild(p);
    }
  }

  /* ────────────────────────────────────────────
     Phase 1 → Phase 2 (Gather Blossoms)
  ──────────────────────────────────────────── */
  function goPhaseGather() {
    hideBubble('bubble-1');
    showBubble('bubble-gather', () => {
      startGatherGame();
    });
  }

  function hideBubble(id) {
    const el = document.getElementById(id);
    el.classList.remove('show');
    el.style.pointerEvents = 'none';
  }

  function showBubble(id, cb) {
    setTimeout(() => {
      const el = document.getElementById(id);
      el.classList.add('show');
      cb && cb();
    }, 220);
  }

  /* ────────────────────────────────────────────
     Blossom Gathering Mini-Game
  ──────────────────────────────────────────── */
  function startGatherGame() {
    const parent = document.getElementById('app');
    for (let i = 0; i < 5; i++) {
      setTimeout(() => {
        const blossom = document.createElement('div');
        blossom.className = 'catchable-blossom';
        blossom.innerHTML = `🌸`;
        blossom.style.fontSize = `${2 + Math.random() * 1.5}rem`;
        
        blossom.style.left = `${15 + Math.random() * 70}%`;
        blossom.style.top = `${20 + Math.random() * 60}%`;
        blossom.style.setProperty('--mx', `${-100 + Math.random() * 200}px`);
        blossom.style.setProperty('--my', `${-100 + Math.random() * 200}px`);

        blossom.onclick = (e) => {
          e.stopPropagation();
          blossomsCaught++;
          document.getElementById('gather-counter').innerHTML = `Blossoms caught: ${blossomsCaught} / 5 ✨`;
          
          blossom.style.transform = 'scale(0)';
          setTimeout(() => blossom.remove(), 200);

          if (blossomsCaught === 5) {
            setTimeout(() => {
              hideBubble('bubble-gather');
              setTimeout(startScene, 180);
            }, 180);
          }
        };

        parent.appendChild(blossom);
      }, i * 240);
    }
  }

  /* ────────────────────────────────────────────
     Scene Phase: The Walk along Stardust Arc
  ──────────────────────────────────────────── */
  function startScene() {
    const scene = document.getElementById('scene');
    placeCharactersForScene();
    focusScenePoint(walkPath.start.x);
    scene.classList.add('show');
  }

  function cubicPoint(p0, p1, p2, p3, t) {
    const inv = 1 - t;
    return {
      x:
        inv * inv * inv * p0.x +
        3 * inv * inv * t * p1.x +
        3 * inv * t * t * p2.x +
        t * t * t * p3.x,
      y:
        inv * inv * inv * p0.y +
        3 * inv * inv * t * p1.y +
        3 * inv * t * t * p2.y +
        t * t * t * p3.y
    };
  }

  function getPathPoint(progress) {
    if (progress <= 0.52) {
      return cubicPoint(walkPath.start, walkPath.c1, walkPath.c2, walkPath.mid, progress / 0.52);
    }

    if (progress <= 0.82) {
      return cubicPoint(walkPath.mid, walkPath.c3, walkPath.c4, walkPath.bend, (progress - 0.52) / 0.3);
    }

    return cubicPoint(walkPath.bend, walkPath.c5, walkPath.c6, walkPath.end, (progress - 0.82) / 0.18);
  }

  function setCharacterFeet(el, footX, footY) {
    const scene = document.getElementById('scene');
    el.style.setProperty('--char-x', `${scene.clientWidth * (footX / 100)}px`);
    el.style.setProperty('--char-y', `${scene.clientHeight * (footY / 100)}px`);
  }

  function placeCharactersForScene() {
    const boyWrap = document.getElementById('boy-wrap');
    const girlWrap = document.getElementById('girl-wrap');
    const boyPoint = getPathPoint(boyStep / totalSteps);
    setCharacterFeet(boyWrap, boyPoint.x, boyPoint.y);
    setCharacterFeet(girlWrap, girlFoot.x, girlFoot.y);
  }

  function focusScenePoint(xPercent) {
    const scene = document.getElementById('scene');
    const viewportWidth = window.innerWidth;

    if (viewportWidth > 768 || !scene.offsetWidth) {
      document.documentElement.style.setProperty('--scene-shift', '0px');
      return;
    }

    const worldWidth = scene.offsetWidth;
    const targetX = worldWidth * (xPercent / 100);
    const desiredX = viewportWidth * 0.45;
    const baseLeft = viewportWidth * 0.5 - worldWidth * 0.5;
    const maxShift = worldWidth * 0.5 - viewportWidth * 0.5;
    const minShift = -maxShift;
    const shift = Math.max(minShift, Math.min(maxShift, desiredX - baseLeft - targetX));
    document.documentElement.style.setProperty('--scene-shift', `${shift}px`);
  }

  let resizeFrame = null;
  window.addEventListener('resize', () => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(() => {
      placeCharactersForScene();
      const focusPoint = boyStep >= totalSteps ? girlFoot.x : getPathPoint(boyStep / totalSteps).x;
      focusScenePoint(focusPoint);
    });
  });

  /* Curved Arc Walk Mechanics */
  const stepsTexts = [
    "Walking along the stardust bridge... 🌸",
    "Under the enchanted grand arch... ✨",
    "Gaining height across the glowing path... 🌟",
    "Almost at the golden carousel! 💖",
    "Getting ready to hand the rose... 🌹",
    "He has arrived!"
  ];

  function stepBoyForward() {
    if (boyStep >= totalSteps || isStepping) return;
    isStepping = true;

    boyStep++;
    const boyWrap = document.getElementById('boy-wrap');
    const boyChar = document.getElementById('boy-char');
    const walkBtn = document.getElementById('walk-btn');
    const walkInstruction = document.getElementById('walk-instruction');

    // Bob image to simulate step
    boyChar.classList.add('step-bob');
    setTimeout(() => boyChar.classList.remove('step-bob'), 320);

    // Follow the same glowing path drawn over the background.
    const progress = boyStep / totalSteps;
    const currentPoint = getPathPoint(progress);
    setCharacterFeet(boyWrap, currentPoint.x, currentPoint.y);
    focusScenePoint(currentPoint.x);
    setTimeout(() => {
      isStepping = false;
    }, isMobile() ? 230 : 320);

    // Update UI instructions
    walkInstruction.innerHTML = stepsTexts[boyStep - 1];

    if (boyStep === totalSteps) {
      walkBtn.disabled = true;
      walkBtn.style.opacity = '0.5';
      focusScenePoint(girlFoot.x);
      setTimeout(triggerRoseHandover, 320);
    }
  }

  /* ────────────────────────────────────────────
     Rose Handover & Celebration Climax
  ──────────────────────────────────────────── */
  function triggerRoseHandover() {
    const boyWrap = document.getElementById('boy-wrap');
    const girlWrap = document.getElementById('girl-wrap');
    const flyingRose = document.getElementById('flying-rose');
    const roseHeld = document.getElementById('boy-rose-held');
    const scene = document.getElementById('scene');

    const boyRect = boyWrap.getBoundingClientRect();
    const girlRect = girlWrap.getBoundingClientRect();
    const sceneRect = scene.getBoundingClientRect();

    // Hide static rose held by boy
    roseHeld.style.opacity = '0';

    // Start coordinates for the rose (from boy's hand)
    const x1 = boyRect.left + (boyRect.width * 0.6) - sceneRect.left;
    const y1 = boyRect.top + (boyRect.height * 0.48) - sceneRect.top;

    // End coordinates (to girl's hands)
    const endX = girlRect.left + (girlRect.width * 0.18) - sceneRect.left;
    const endY = girlRect.top + (girlRect.height * 0.48) - sceneRect.top;
    const dx = endX - x1;
    const dy = endY - y1;

    flyingRose.classList.remove('fly-animation');
    void flyingRose.offsetWidth;
    flyingRose.style.setProperty('--x1', `${x1}px`);
    flyingRose.style.setProperty('--y1', `${y1}px`);
    flyingRose.style.setProperty('--dx', `${dx}px`);
    flyingRose.style.setProperty('--dy', `${dy}px`);
    flyingRose.style.setProperty('--arc-lift', `${isMobile() ? 42 : 76}px`);

    flyingRose.classList.add('fly-animation');

    setTimeout(() => {
      placeReceivedRose();

      // Screen flash
      const flash = document.getElementById('flash-overlay');
      flash.style.opacity = '1';
      setTimeout(() => flash.style.opacity = '0', 250);

      // Heart burst
      burstHearts(girlRect, sceneRect);

      // Show Celebration Banner
      document.getElementById('celebration-banner').classList.add('show');

      // Hide walk controls
      document.getElementById('walk-controls').style.display = 'none';

      startTogetherDance();

      // Transition to Wishing Well
      setTimeout(() => {
        scene.classList.add('faded');
        showBubble('bubble-wish');
      }, 2800);

    }, 920);
  }

  function placeReceivedRose() {
    const girlWrap = document.getElementById('girl-wrap');
    let rose = document.getElementById('girl-rose-received');
    if (!rose) {
      rose = document.createElement('div');
      rose.id = 'girl-rose-received';
      rose.className = 'received-rose';
      rose.textContent = '🌹';
      girlWrap.appendChild(rose);
    }
    rose.classList.remove('received-rose');
    void rose.offsetWidth;
    rose.classList.add('received-rose');
  }

  function startTogetherDance() {
    const boyChar = document.getElementById('boy-char');
    const girlChar = document.getElementById('girl-char');
    boyChar.classList.add('dancing', 'dance-left');
    girlChar.classList.add('dancing', 'dance-right');
  }

  function burstHearts(girlRect, sceneRect) {
    const burst = document.getElementById('hearts-burst');
    const cx = girlRect.left - sceneRect.left + girlRect.width / 2;
    const cy = girlRect.top - sceneRect.top + girlRect.height / 2;
    const emojis = ['❤️', '💖', '🌹', '✨', '🌸', '🎉', '🎁'];

    const heartCount = isMobile() ? 12 : 24;
    for (let i = 0; i < heartCount; i++) {
      const h = document.createElement('span');
      h.className = 'burst-heart';
      h.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      const angle = (Math.PI * 2 / heartCount) * i;
      const dist = (isMobile() ? 54 : 90) + Math.random() * (isMobile() ? 72 : 130);
      h.style.setProperty('--hx', `${Math.cos(angle) * dist}px`);
      h.style.setProperty('--hy', `${Math.sin(angle) * dist - 30}px`);
      h.style.left = `${cx}px`;
      h.style.top = `${cy}px`;
      h.style.animationDelay = `${Math.random() * 0.3}s`;
      burst.appendChild(h);
    }
  }

  /* ────────────────────────────────────────────
     Wishing Well Interactive Gift Box
  ──────────────────────────────────────────── */
  let wishRevealed = false;

  function openWishWell() {
    if (wishRevealed) return;
    wishRevealed = true;

    const giftBox = document.getElementById('wish-well-box');
    giftBox.classList.remove('wiggle');
    giftBox.innerHTML = "🎁✨";
    giftBox.style.transform = "scale(1.3) rotate(360deg)";

    const revealText = document.getElementById('wish-revealed-text');
    const selectedWish = CONFIG.wishes[Math.floor(Math.random() * CONFIG.wishes.length)];

    setTimeout(() => {
      giftBox.innerHTML = "🎈💖";
      typewrite(revealText, selectedWish, 40, () => {
        document.getElementById('wish-continue-btn').style.display = 'inline-block';
      });
    }, 600);
  }

  function goPhaseFinal() {
    hideBubble('bubble-wish');
    showBubble('bubble-4', () => {
      typewrite(document.getElementById('p4-text'), fill(CONFIG.phase4Text));
    });
  }

  /* ────────────────────────────────────────────
     Polaroid Modal
  ──────────────────────────────────────────── */
  function showModal() {
    hideBubble('bubble-4');
    document.getElementById('modal-message').textContent = fill(CONFIG.modalMessage);
    document.getElementById('modal-sender').textContent = `— With all my love, ${CONFIG.senderName} 💌`;
    setTimeout(() => {
      document.getElementById('modal-overlay').classList.add('show');
    }, 400);
  }

  function closeModal() {
    document.getElementById('modal-overlay').classList.remove('show');
    showBubble('bubble-4');
  }

  function closeModalOverlay(e) {
    if (e.target === document.getElementById('modal-overlay')) closeModal();
  }

  function handlePhotoError(img) {
    const frame = img.parentElement;
    frame.innerHTML = `
      <div style="padding: 40px 20px; color: var(--text-mid); font-size: 0.9rem; opacity: 0.7;">
        <span style="font-size: 3rem; margin-bottom: 8px; display: block;">📷</span>
        Polaroid Photo Here!<br>
        <code style="background: rgba(0,0,0,0.05); padding: 2px 6px; border-radius: 4px; font-size: 0.8rem;">your_photo.jpg</code>
      </div>`;
  }

  /* ────────────────────────────────────────────
     Init
  ──────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', () => {
    spawnPetals();
    setTimeout(() => {
      typewrite(document.getElementById('p1-text'), fill(CONFIG.phase1Text));
    }, 400);
  });
