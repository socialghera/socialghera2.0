// ============================================================
// SOCIAL GHERA — Interactive Creative Engine
// Hero Takeovers + 50/50 Service Switcher + Free Profile Audit
// Zero external JS dependencies · 100% GitHub Pages ready
// ============================================================
document.addEventListener('DOMContentLoaded', function () {
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Mobile Nav
  var toggle = document.querySelector('.nav-toggle');
  var mobileMenu = document.querySelector('.nav-mobile');
  if (toggle && mobileMenu) {
    toggle.addEventListener('click', function () {
      var open = mobileMenu.classList.toggle('open');
      document.body.classList.toggle('nav-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenu.classList.remove('open');
        document.body.classList.remove('nav-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Scroll Progress Line
  function updateProgress() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    var pct = h > 0 ? Math.min(100, Math.max(0, (window.scrollY / h) * 100)) : 0;
    document.documentElement.style.setProperty('--scroll-p', pct.toFixed(2) + '%');
  }
  updateProgress();
  window.addEventListener('scroll', updateProgress, { passive: true });

  // 3. Staggered Scroll Reveals
  var reveals = document.querySelectorAll('[data-reveal]');
  if (!reduced && 'IntersectionObserver' in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -20px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // 4. Interactive Hero Word Takeover (Social Panga style)
  var heroStage = document.querySelector('[data-hero-stage]');
  if (heroStage) {
    var triggers = heroStage.querySelectorAll('.bg-change-link');
    triggers.forEach(function (el) {
      var theme = el.getAttribute('data-theme');
      function activate() {
        heroStage.setAttribute('data-theme', theme);
        triggers.forEach(function (t) { t.classList.toggle('is-active', t === el); });
      }
      el.addEventListener('mouseenter', activate);
      el.addEventListener('click', activate);
    });
    heroStage.addEventListener('mouseleave', function () {
      heroStage.setAttribute('data-theme', 'default');
      triggers.forEach(function (t) { t.classList.remove('is-active'); });
    });
  }

  // 5. 50/50 Split Service Switcher (Honest capabilities, zero fake client logos)
  var splitData = [
    {
      title: 'Social Media & Reels',
      desc: 'Consistent reels, carousels, and a sharp brand grid tailored to your local market — so anyone checking your Instagram immediately trusts you.',
      items: ['Monthly content calendar & hooks', 'Reels shoots & crisp editing', 'Consistent Marathi + English brand tone']
    },
    {
      title: 'Paid Meta & Google Ads',
      desc: 'No random "boost post" button clicks. Focused ad funnels engineered around real phone calls, OPD/hotel bookings, and qualified WhatsApp leads.',
      items: ['Hyper-local city & radius targeting', 'Lead forms & Click-to-WhatsApp ads', 'Transparent weekly cost-per-lead tracking']
    },
    {
      title: 'WhatsApp AI & Systems',
      desc: 'Your 24/7 digital front desk. Instant replies, brochure delivery, and appointment booking so evening or weekend enquiries never go cold.',
      items: ['Instant auto-greeting under 5 seconds', 'Structured enquiry & slot collection', 'Zero dropped leads after hours']
    },
    {
      title: 'Websites & Identity',
      desc: 'Fast, high-trust websites and unified visual identities built to convert prospects you pitch — directly hosted and cleanly engineered.',
      items: ['Modern single or multi-page websites', 'Logo, typography & brand templates', 'Mobile-first speed & clear WhatsApp CTAs']
    },
    {
      title: 'Google Maps & Local SEO',
      desc: 'Show up right at the top when customers in your city search for what you do — with verified timings, photos, and review momentum.',
      items: ['Google Business Profile optimisation', 'Local search keyword alignment', 'Review & reputation growth playbook']
    },
    {
      title: 'Content & Brand Shoots',
      desc: 'On-site facility walkthroughs, founder stories, and product showcases shot cleanly without disrupting your daily business operations.',
      items: ['On-site photo & video shoot days', 'Staff & founder comfort-first direction', 'Repurposed assets for Reels, Ads & Web']
    }
  ];

  var splitRoot = document.querySelector('[data-split-showcase]');
  if (splitRoot) {
    var tabs = splitRoot.querySelectorAll('.split-tab');
    var splitTitleEl = splitRoot.querySelector('[data-split-title]');
    var splitDescEl = splitRoot.querySelector('[data-split-desc]');
    var splitListEl = splitRoot.querySelector('[data-split-list]');

    function selectSplit(i) {
      var d = splitData[i];
      if (!d) return;
      tabs.forEach(function (t, idx) { t.classList.toggle('is-active', idx === i); });
      if (splitTitleEl) splitTitleEl.textContent = d.title;
      if (splitDescEl) splitDescEl.textContent = d.desc;
      if (splitListEl) {
        splitListEl.innerHTML = d.items.map(function (it) { return '<li>' + it + '</li>'; }).join('');
      }
    }

    tabs.forEach(function (tab, idx) {
      tab.addEventListener('click', function () { selectSplit(idx); });
      tab.addEventListener('mouseenter', function () { selectSplit(idx); });
    });
    selectSplit(0);
  }

  // 6. Direct Project Inquiry Form (Home Page #connect)
  var homeForm = document.getElementById('home-inquiry-form');
  if (homeForm) {
    var homeServices = ['Social Media'];
    homeForm.querySelectorAll('.service-check').forEach(function (pill) {
      pill.addEventListener('click', function () {
        var val = pill.getAttribute('data-val');
        pill.classList.toggle('is-selected');
        if (pill.classList.contains('is-selected')) {
          if (homeServices.indexOf(val) === -1) homeServices.push(val);
        } else {
          homeServices = homeServices.filter(function (s) { return s !== val; });
        }
      });
    });

    function buildInquiryMessage() {
      var name = (document.getElementById('hq-name').value || '').trim();
      var brand = (document.getElementById('hq-brand').value || '').trim();
      var city = (document.getElementById('hq-city').value || '').trim();
      var phone = (document.getElementById('hq-phone').value || '').trim();
      var link = (document.getElementById('hq-link').value || '').trim();
      var goal = (document.getElementById('hq-msg').value || '').trim();
      var services = homeServices.length ? homeServices.join(', ') : 'Full-Circle Marketing';

      return (
        'Hi Social Ghera, new project inquiry:\n\n' +
        (name ? 'Name: ' + name + '\n' : '') +
        (brand ? 'Business / Brand: ' + brand + '\n' : '') +
        (city ? 'City: ' + city + '\n' : '') +
        (phone ? 'Phone / WhatsApp: ' + phone + '\n' : '') +
        (link ? 'Social / Website Link: ' + link + '\n' : '') +
        'Services Needed: ' + services + '\n' +
        (goal ? 'Goal / Notes: ' + goal + '\n' : '')
      );
    }

    homeForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var text = buildInquiryMessage();
      window.open('https://wa.me/917498946481?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });

    var emailBtn = document.getElementById('hq-email-btn');
    if (emailBtn) {
      emailBtn.addEventListener('click', function () {
        var brand = (document.getElementById('hq-brand').value || 'New Brand').trim();
        var text = buildInquiryMessage();
        window.location.href =
          'mailto:socialghera@gmail.com?subject=' +
          encodeURIComponent('Project Inquiry — ' + brand) +
          '&body=' +
          encodeURIComponent(text);
      });
    }
  }

  // 7. Mario-Style Social Media Collector Game (#game) with Web Audio Sounds
  var gameCanvas = document.getElementById('ghera-mario-canvas');
  if (gameCanvas) {
    var gCtx = gameCanvas.getContext('2d');
    var overlay = document.getElementById('game-overlay');
    var overlayTitle = document.getElementById('game-overlay-title');
    var overlayDesc = document.getElementById('game-overlay-desc');
    var startBtn = document.getElementById('game-start-btn');
    var soundBtn = document.getElementById('game-sound-btn');
    var scoreEl = document.getElementById('game-score');
    var iconsEl = document.getElementById('game-icons');
    var bestEl = document.getElementById('game-best');
    var jumpTouchBtn = document.getElementById('game-jump-btn');
    var leftTouchBtn = document.getElementById('game-left-btn');
    var rightTouchBtn = document.getElementById('game-right-btn');

    var W = 960;
    var H = 380;
    var GROUND_Y = 316;
    var GRAVITY = 0.62;
    var JUMP_FORCE = -13.2;

    var audioCtx = null;
    var isMuted = false;

    function ensureAudio() {
      if (isMuted) return null;
      if (!audioCtx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (AC) audioCtx = new AC();
      }
      if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      return audioCtx;
    }

    // Classic 8-bit Mario Coin Sound (B5 -> E6)
    function playCoinSound() {
      var ctx = ensureAudio();
      if (!ctx) return;
      var now = ctx.currentTime;
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(987.77, now); // B5
      osc.frequency.setValueAtTime(1318.51, now + 0.075); // E6
      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.35);
    }

    function playJumpSound() {
      var ctx = ensureAudio();
      if (!ctx) return;
      var now = ctx.currentTime;
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(560, now + 0.14);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.17);
    }

    function playBonkSound() {
      var ctx = ensureAudio();
      if (!ctx) return;
      var now = ctx.currentTime;
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(75, now + 0.32);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.35);
    }

    var state = 'idle'; // idle | playing | over
    var score = 0;
    var iconsCollected = 0;
    var bestScore = parseInt(localStorage.getItem('sg_mario_best') || '0', 10) || 0;
    if (bestEl) bestEl.textContent = bestScore;

    var worldSpeed = 4.4;
    var frameCount = 0;
    var keys = { left: false, right: false };

    var player = { x: 130, y: GROUND_Y - 46, w: 34, h: 46, vy: 0, onGround: true, jumps: 0 };
    var tokens = [];
    var obstacles = [];
    var blocks = [];
    var popups = [];
    var clouds = [
      { x: 110, y: 58, s: 1 },
      { x: 420, y: 42, s: 0.85 },
      { x: 750, y: 74, s: 1.1 }
    ];

    var socialTypes = [
      { code: 'IG', name: 'Instagram', bg: '#E1306C', pts: 10 },
      { code: 'YT', name: 'YouTube', bg: '#FF0000', pts: 10 },
      { code: 'WA', name: 'WhatsApp', bg: '#25D366', pts: 15 },
      { code: 'META', name: 'Meta', bg: '#0866FF', pts: 10 },
      { code: 'G', name: 'Google', bg: '#FF6B00', pts: 20 }
    ];

    function resetGame() {
      score = 0;
      iconsCollected = 0;
      worldSpeed = 4.4;
      frameCount = 0;
      player.x = 130;
      player.y = GROUND_Y - player.h;
      player.vy = 0;
      player.onGround = true;
      player.jumps = 0;
      tokens = [];
      obstacles = [];
      blocks = [];
      popups = [];
      if (scoreEl) scoreEl.textContent = '0';
      if (iconsEl) iconsEl.textContent = '0';
      spawnBatch(420);
      spawnBatch(780);
    }

    function spawnBatch(startX) {
      var kind = socialTypes[Math.floor(Math.random() * socialTypes.length)];
      var arcPattern = Math.random();
      if (arcPattern < 0.5) {
        // Arc of 3 social media icons over a pipe or obstacle
        obstacles.push({ x: startX + 32, w: 42, h: 46 + Math.floor(Math.random() * 24), type: 'pipe' });
        for (var i = 0; i < 3; i++) {
          var t = socialTypes[(socialTypes.indexOf(kind) + i) % socialTypes.length];
          tokens.push({ x: startX + i * 44, y: GROUND_Y - 122 - (i === 1 ? 26 : 0), r: 17, kind: t, collected: false });
        }
      } else {
        // Floating brick / ? block + high social icons + hazard below
        blocks.push({ x: startX, y: GROUND_Y - 120, w: 120, h: 24 });
        for (var j = 0; j < 3; j++) {
          var tj = socialTypes[(socialTypes.indexOf(kind) + j) % socialTypes.length];
          tokens.push({ x: startX + 18 + j * 42, y: GROUND_Y - 160, r: 17, kind: tj, collected: false });
        }
        if (Math.random() > 0.35) {
          obstacles.push({ x: startX + 190, w: 36, h: 36, type: 'hazard' });
        }
      }
    }

    function doJump() {
      if (state !== 'playing') {
        startGame();
        return;
      }
      if (player.onGround || player.jumps < 2) {
        player.vy = JUMP_FORCE;
        player.onGround = false;
        player.jumps++;
        playJumpSound();
      }
    }

    function startGame() {
      ensureAudio();
      resetGame();
      state = 'playing';
      if (overlay) overlay.classList.add('is-hidden');
    }

    function endGame() {
      state = 'over';
      playBonkSound();
      if (score > bestScore) {
        bestScore = score;
        localStorage.setItem('sg_mario_best', String(bestScore));
        if (bestEl) bestEl.textContent = bestScore;
      }
      if (overlayTitle) overlayTitle.textContent = 'Score: ' + score + ' pts!';
      if (overlayDesc) {
        overlayDesc.textContent =
          'You grabbed ' + iconsCollected + ' social media icons! Want real reach like that for your brand?';
      }
      if (startBtn) startBtn.textContent = 'Play Again';
      if (overlay) overlay.classList.remove('is-hidden');
    }

    function drawSocialToken(tok) {
      var bob = Math.sin(frameCount * 0.08 + tok.x * 0.03) * 4;
      var cx = tok.x;
      var cy = tok.y + bob;
      var r = tok.r;

      gCtx.save();
      gCtx.translate(cx, cy);
      // Outer crisp white badge + dark border
      gCtx.beginPath();
      gCtx.arc(0, 0, r + 2, 0, Math.PI * 2);
      gCtx.fillStyle = '#0A0A0A';
      gCtx.fill();

      gCtx.beginPath();
      gCtx.arc(0, 0, r, 0, Math.PI * 2);
      gCtx.fillStyle = tok.kind.bg;
      gCtx.fill();

      // Draw recognizable crisp icon glyph inside
      gCtx.fillStyle = '#FFFFFF';
      gCtx.strokeStyle = '#FFFFFF';
      gCtx.lineWidth = 2;
      if (tok.kind.code === 'IG') {
        gCtx.strokeRect(-7, -7, 14, 14);
        gCtx.beginPath();
        gCtx.arc(0, 0, 3.5, 0, Math.PI * 2);
        gCtx.stroke();
      } else if (tok.kind.code === 'YT') {
        gCtx.beginPath();
        gCtx.moveTo(-4, -5);
        gCtx.lineTo(6, 0);
        gCtx.lineTo(-4, 5);
        gCtx.closePath();
        gCtx.fill();
      } else if (tok.kind.code === 'WA') {
        gCtx.beginPath();
        gCtx.arc(0, -1, 7, 0, Math.PI * 2);
        gCtx.stroke();
        gCtx.font = 'bold 9px Montserrat, sans-serif';
        gCtx.textAlign = 'center';
        gCtx.textBaseline = 'middle';
        gCtx.fillText('WA', 0, 0);
      } else {
        gCtx.font = '800 10px Montserrat, sans-serif';
        gCtx.textAlign = 'center';
        gCtx.textBaseline = 'middle';
        gCtx.fillText(tok.kind.code, 0, 1);
      }
      gCtx.restore();
    }

    function drawPlayer() {
      var px = player.x;
      var py = player.y;
      gCtx.save();
      // Legs (animated stride when running)
      var legOffset = player.onGround ? Math.sin(frameCount * 0.35) * 5 : 4;
      gCtx.fillStyle = '#1D4ED8';
      gCtx.fillRect(px + 6, py + 32, 8, 14 + (player.onGround ? legOffset * 0.3 : -2));
      gCtx.fillRect(px + 20, py + 32, 8, 14 - (player.onGround ? legOffset * 0.3 : 2));

      // Torso (Yellow Ghera Hoodie)
      gCtx.fillStyle = '#FFD000';
      gCtx.strokeStyle = '#0A0A0A';
      gCtx.lineWidth = 2.5;
      gCtx.fillRect(px + 3, py + 16, 28, 18);
      gCtx.strokeRect(px + 3, py + 16, 28, 18);

      // Head
      gCtx.fillStyle = '#FDBA74';
      gCtx.fillRect(px + 6, py + 3, 22, 14);
      gCtx.strokeRect(px + 6, py + 3, 22, 14);

      // Cap (Coral/Red Mario Cap with 'G')
      gCtx.fillStyle = '#E11D48';
      gCtx.fillRect(px + 4, py - 2, 26, 8);
      gCtx.fillRect(px + 18, py + 2, 14, 4);
      gCtx.fillStyle = '#FFFFFF';
      gCtx.font = '800 8px Montserrat, sans-serif';
      gCtx.fillText('G', px + 14, py + 5);

      // Eye
      gCtx.fillStyle = '#0A0A0A';
      gCtx.fillRect(px + 22, py + 8, 3, 4);
      gCtx.restore();
    }

    function step() {
      requestAnimationFrame(step);
      frameCount++;

      // Draw Sky + Clouds + Hills
      gCtx.fillStyle = '#5C94FC';
      gCtx.fillRect(0, 0, W, H);

      gCtx.fillStyle = 'rgba(255,255,255,0.88)';
      clouds.forEach(function (c) {
        if (state === 'playing') c.x -= worldSpeed * 0.25;
        if (c.x < -110) c.x = W + 80;
        gCtx.beginPath();
        gCtx.arc(c.x, c.y, 20 * c.s, 0, Math.PI * 2);
        gCtx.arc(c.x + 20 * c.s, c.y - 6 * c.s, 24 * c.s, 0, Math.PI * 2);
        gCtx.arc(c.x + 42 * c.s, c.y, 18 * c.s, 0, Math.PI * 2);
        gCtx.fill();
      });

      // Green Grass & Brick Ground
      gCtx.fillStyle = '#00A800';
      gCtx.fillRect(0, GROUND_Y, W, 14);
      gCtx.fillStyle = '#C84C0C';
      gCtx.fillRect(0, GROUND_Y + 14, W, H - (GROUND_Y + 14));
      gCtx.strokeStyle = '#0A0A0A';
      gCtx.lineWidth = 2;
      gCtx.beginPath();
      gCtx.moveTo(0, GROUND_Y);
      gCtx.lineTo(W, GROUND_Y);
      gCtx.stroke();

      var brickOffset = state === 'playing' ? (frameCount * worldSpeed) % 40 : 0;
      gCtx.strokeStyle = 'rgba(0,0,0,0.28)';
      for (var bx = -brickOffset; bx < W; bx += 40) {
        gCtx.strokeRect(bx, GROUND_Y + 14, 40, 26);
        gCtx.strokeRect(bx - 20, GROUND_Y + 40, 40, 26);
      }

      if (state === 'playing') {
        worldSpeed = Math.min(7.2, 4.4 + iconsCollected * 0.06);

        if (keys.left) player.x = Math.max(40, player.x - 4.2);
        if (keys.right) player.x = Math.min(W - 140, player.x + 4.2);

        // Physics
        player.vy += GRAVITY;
        player.y += player.vy;

        // Land on floating brick blocks
        blocks.forEach(function (b) {
          b.x -= worldSpeed;
          if (
            player.vy >= 0 &&
            player.x + player.w - 6 > b.x &&
            player.x + 6 < b.x + b.w &&
            player.y + player.h >= b.y &&
            player.y + player.h <= b.y + 18
          ) {
            player.y = b.y - player.h;
            player.vy = 0;
            player.onGround = true;
            player.jumps = 0;
          }
        });

        // Land on ground
        if (player.y >= GROUND_Y - player.h) {
          player.y = GROUND_Y - player.h;
          player.vy = 0;
          player.onGround = true;
          player.jumps = 0;
        }

        // Move & collect Social Media Icons
        tokens.forEach(function (tok) {
          tok.x -= worldSpeed;
          if (!tok.collected) {
            var dx = (player.x + player.w / 2) - tok.x;
            var dy = (player.y + player.h / 2) - tok.y;
            if (Math.sqrt(dx * dx + dy * dy) < tok.r + 22) {
              tok.collected = true;
              score += tok.kind.pts;
              iconsCollected++;
              if (scoreEl) scoreEl.textContent = String(score);
              if (iconsEl) iconsEl.textContent = String(iconsCollected);
              playCoinSound();
              popups.push({ x: tok.x, y: tok.y - 10, text: '+' + tok.kind.pts + ' ' + tok.kind.code, life: 34 });
            }
          }
        });

        // Move & collide Obstacles
        obstacles.forEach(function (ob) {
          ob.x -= worldSpeed;
          var oy = GROUND_Y - ob.h;
          if (
            player.x + player.w - 8 > ob.x + 4 &&
            player.x + 8 < ob.x + ob.w - 4 &&
            player.y + player.h - 4 > oy + 4
          ) {
            endGame();
          }
        });

        // Clean up offscreen & spawn ahead
        tokens = tokens.filter(function (t) { return !t.collected && t.x > -40; });
        obstacles = obstacles.filter(function (o) { return o.x > -80; });
        blocks = blocks.filter(function (b) { return b.x + b.w > -40; });

        var farthest = 0;
        obstacles.forEach(function (o) { if (o.x > farthest) farthest = o.x; });
        blocks.forEach(function (b) { if (b.x > farthest) farthest = b.x; });
        if (farthest < W - 240) {
          spawnBatch(W + 60 + Math.random() * 90);
        }
      }

      // Draw Floating Brick Blocks
      blocks.forEach(function (b) {
        gCtx.fillStyle = '#F59E0B';
        gCtx.fillRect(b.x, b.y, b.w, b.h);
        gCtx.strokeStyle = '#0A0A0A';
        gCtx.lineWidth = 2.5;
        gCtx.strokeRect(b.x, b.y, b.w, b.h);
      });

      // Draw Pipes & Hazards
      obstacles.forEach(function (ob) {
        var oy = GROUND_Y - ob.h;
        if (ob.type === 'pipe') {
          gCtx.fillStyle = '#16A34A';
          gCtx.fillRect(ob.x, oy, ob.w, ob.h);
          gCtx.strokeStyle = '#0A0A0A';
          gCtx.lineWidth = 2.5;
          gCtx.strokeRect(ob.x, oy, ob.w, ob.h);
          gCtx.fillStyle = '#22C55E';
          gCtx.fillRect(ob.x - 4, oy, ob.w + 8, 14);
          gCtx.strokeRect(ob.x - 4, oy, ob.w + 8, 14);
        } else {
          gCtx.fillStyle = '#DC2626';
          gCtx.fillRect(ob.x, oy, ob.w, ob.h);
          gCtx.strokeStyle = '#0A0A0A';
          gCtx.lineWidth = 2.5;
          gCtx.strokeRect(ob.x, oy, ob.w, ob.h);
          gCtx.fillStyle = '#FFFFFF';
          gCtx.font = '800 10px Montserrat, sans-serif';
          gCtx.textAlign = 'center';
          gCtx.fillText('0%', ob.x + ob.w / 2, oy + 22);
        }
      });

      // Draw Social Tokens
      tokens.forEach(function (tok) {
        if (!tok.collected) drawSocialToken(tok);
      });

      // Draw Player
      drawPlayer();

      // Draw Floating +10 Popups
      popups = popups.filter(function (p) { return p.life > 0; });
      popups.forEach(function (p) {
        p.y -= 1.2;
        p.life--;
        gCtx.save();
        gCtx.globalAlpha = Math.min(1, p.life / 18);
        gCtx.font = '800 14px Montserrat, sans-serif';
        gCtx.fillStyle = '#FFD000';
        gCtx.strokeStyle = '#0A0A0A';
        gCtx.lineWidth = 3;
        gCtx.strokeText(p.text, p.x, p.y);
        gCtx.fillText(p.text, p.x, p.y);
        gCtx.restore();
      });
    }

    // Input listeners
    window.addEventListener('keydown', function (e) {
      var activeTag = document.activeElement ? document.activeElement.tagName : '';
      if (activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT') return;
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        var rect = gameCanvas.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          e.preventDefault();
          doJump();
        }
      }
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = true;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = true;
    });
    window.addEventListener('keyup', function (e) {
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = false;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = false;
    });

    gameCanvas.addEventListener('pointerdown', doJump);
    if (startBtn) startBtn.addEventListener('click', startGame);
    if (jumpTouchBtn) jumpTouchBtn.addEventListener('pointerdown', function (e) { e.preventDefault(); doJump(); });
    if (leftTouchBtn) {
      leftTouchBtn.addEventListener('pointerdown', function () { keys.left = true; });
      leftTouchBtn.addEventListener('pointerup', function () { keys.left = false; });
      leftTouchBtn.addEventListener('pointerleave', function () { keys.left = false; });
    }
    if (rightTouchBtn) {
      rightTouchBtn.addEventListener('pointerdown', function () { keys.right = true; });
      rightTouchBtn.addEventListener('pointerup', function () { keys.right = false; });
      rightTouchBtn.addEventListener('pointerleave', function () { keys.right = false; });
    }
    if (soundBtn) {
      soundBtn.addEventListener('click', function () {
        isMuted = !isMuted;
        soundBtn.textContent = isMuted ? 'Sound: Off' : 'Sound: On';
        soundBtn.classList.toggle('is-muted', isMuted);
      });
    }

    resetGame();
    requestAnimationFrame(step);
  }

  // 8. Contact Page Quick Project Brief Form
  var briefForm = document.getElementById('wa-brief-form');
  if (briefForm) {
    var selectedServices = ['Social Media'];
    briefForm.querySelectorAll('.service-check').forEach(function (pill) {
      pill.addEventListener('click', function () {
        var val = pill.getAttribute('data-val');
        pill.classList.toggle('is-selected');
        if (pill.classList.contains('is-selected')) {
          if (selectedServices.indexOf(val) === -1) selectedServices.push(val);
        } else {
          selectedServices = selectedServices.filter(function (s) { return s !== val; });
        }
      });
    });

    briefForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (document.getElementById('bf-name').value || '').trim();
      var city = (document.getElementById('bf-city').value || '').trim();
      var type = (document.getElementById('bf-type').value || '').trim();
      var services = selectedServices.length ? selectedServices.join(', ') : 'Full-Circle Marketing';
      var msg =
        'Hi Social Ghera,\n' +
        (name ? 'Business / Name: ' + name + '\n' : '') +
        (city ? 'City: ' + city + '\n' : '') +
        (type ? 'Industry: ' + type + '\n' : '') +
        'Interested in: ' + services + '\n' +
        'Would like to schedule a discovery call.';
      window.open('https://wa.me/917498946481?text=' + encodeURIComponent(msg), '_blank', 'noopener');
    });
  }
});
