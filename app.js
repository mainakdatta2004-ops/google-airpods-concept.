/* ==========================================================================
   Google AirPods Concept JS Application
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. Theme and Alloy Customizer Logic
  // ==========================================
  
  const swatches = document.querySelectorAll('.swatch-btn');
  const configSwatches = document.querySelectorAll('.config-swatchactive');
  const body = document.body;
  const activeAlloyName = document.getElementById('activeAlloyName');
  const activeAlloyDesc = document.getElementById('activeAlloyDesc');
  const alloyDensity = document.getElementById('alloyDensity');
  const alloyStrength = document.getElementById('alloyStrength');
  const alloyDamping = document.getElementById('alloyDamping');
  const productHeroImage = document.getElementById('productHeroImage');
  const productPreviewImage = document.getElementById('productPreviewImage');
  const finalPriceLabel = document.getElementById('finalPrice');
  
  const alloyData = {
    titanium: {
      name: 'Space Titanium',
      desc: 'Raw space-grade titanium alloy with a light bead-blasted texture. Offers extreme durability with weightless performance.',
      density: '4.5g / cm³',
      strength: '900 MPa',
      damping: 'High Isolation',
      basePrice: 299
    },
    obsidian: {
      name: 'Obsidian Black',
      desc: 'Stealth black anodized titanium. Premium anti-reflection matte coating that resists fingerprints and micro-abrasions.',
      density: '4.6g / cm³',
      strength: '920 MPa',
      damping: 'Ultra Isolation',
      basePrice: 299
    },
    ceramic: {
      name: 'Ceramic Silver',
      desc: 'A hybrid blend of electro-polished aluminum and ceramic-matrix composite. High shine with extreme hardness.',
      density: '3.1g / cm³',
      strength: '650 MPa',
      damping: 'Medium Resonance',
      basePrice: 299
    },
    gold: {
      name: 'Champagne Gold',
      desc: 'Polished titanium alloy layered with a 24k gold vapor deposition. A warm, glowing luxury statement finish.',
      density: '5.2g / cm³',
      strength: '880 MPa',
      damping: 'High Isolation',
      basePrice: 319
    },
    coral: {
      name: 'Pixel Coral',
      desc: 'Anodized alloy in Google\'s signature warm orange-pink. Playful yet premium, with a fine sandblasted satin feel.',
      density: '4.4g / cm³',
      strength: '850 MPa',
      damping: 'High Isolation',
      basePrice: 319
    }
  };

  let activeTheme = 'titanium';
  let activeEartip = 'M';
  let currentPrice = 299;

  function updateTheme(themeId) {
    activeTheme = themeId;
    
    // Update body class
    body.className = '';
    body.classList.add(`theme-${themeId}`);
    
    // Update Customizer info panel
    const data = alloyData[themeId];
    activeAlloyName.textContent = data.name;
    activeAlloyDesc.textContent = data.desc;
    alloyDensity.textContent = data.density;
    alloyStrength.textContent = data.strength;
    alloyDamping.textContent = data.damping;
    
    // Update price based on selection
    currentPrice = data.basePrice;
    finalPriceLabel.textContent = `$${currentPrice}.00`;

    // Sync swatches in Customizer
    swatches.forEach(sw => {
      if (sw.getAttribute('data-theme') === themeId) {
        sw.classList.add('active');
      } else {
        sw.classList.remove('active');
      }
    });

    // Sync swatches in Preorder Form
    configSwatches.forEach(csw => {
      if (csw.getAttribute('data-color') === themeId) {
        csw.classList.add('active');
      } else {
        csw.classList.remove('active');
      }
    });

    // Re-draw engraving canvas case color
    drawCaseEngraving();
  }

  // Connect Customizer swatch clicks
  swatches.forEach(swatch => {
    swatch.addEventListener('click', () => {
      const theme = swatch.getAttribute('data-theme');
      updateTheme(theme);
    });
  });

  // Connect Preorder Form swatch clicks
  configSwatches.forEach(swatch => {
    swatch.addEventListener('click', () => {
      const theme = swatch.getAttribute('data-color');
      updateTheme(theme);
    });
  });


  // ==========================================
  // 2. Interactive Hotspots Logic
  // ==========================================

  const hotspotDots = document.querySelectorAll('.hotspot-dot');
  const hotspotOverlay = document.getElementById('hotspotOverlay');
  const hotspotOverlayTitle = document.getElementById('hotspotOverlayTitle');
  const hotspotOverlayDesc = document.getElementById('hotspotOverlayDesc');
  const btnCloseOverlay = document.getElementById('btnCloseOverlay');

  const hotspotsInfo = [
    {
      title: 'Touch Gestures',
      desc: 'Debossed Google \'G\' logo area supports gestures: double-tap to consult Gemini, swipe up/down for volume, and hold for custom ANC configurations.'
    },
    {
      title: 'Acoustic Mesh Grille',
      desc: 'Precision laser-engineered micro-mesh prevents dust ingress while maximizing high-frequency sound wave exit with minimal acoustic reflection.'
    },
    {
      title: 'Hybrid Noise Cancel Sensors',
      desc: 'Feedforward sensor port sits in a dual-port wind-shielding chamber to measure ambient wind and outdoor noise for clean noise cancel profiles.'
    },
    {
      title: 'Titanium Charging Case',
      desc: 'Forged titanium chassis houses a 550mAh battery, custom Qi wireless coil, and a magnetic snap hinge. Charges 0-80% in 25 minutes.'
    }
  ];

  function showHotspot(index) {
    hotspotDots.forEach((dot, i) => {
      if (i === index) dot.classList.add('active');
      else dot.classList.remove('active');
    });

    const info = hotspotsInfo[index];
    hotspotOverlayTitle.textContent = info.title;
    hotspotOverlayDesc.textContent = info.desc;
    hotspotOverlay.classList.add('visible');
  }

  hotspotDots.forEach(dot => {
    dot.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = parseInt(dot.getAttribute('data-index'));
      showHotspot(idx);
    });
  });

  btnCloseOverlay.addEventListener('click', (e) => {
    e.stopPropagation();
    hotspotOverlay.classList.remove('visible');
    hotspotDots.forEach(dot => dot.classList.remove('active'));
  });

  // Hide hotspot overlay when clicking outside
  document.addEventListener('click', () => {
    hotspotOverlay.classList.remove('visible');
    hotspotDots.forEach(dot => dot.classList.remove('active'));
  });


  // ==========================================
  // 3. Web Audio Synthesis & Canvas Visualizer
  // ==========================================

  const modeButtons = document.querySelectorAll('.mode-btn');
  const visualizerCanvas = document.getElementById('visualizerCanvas');
  const ctxCanvas = visualizerCanvas.getContext('2d');
  const audioFeedbackText = document.getElementById('audioFeedbackText');
  const visualizerModeLabel = document.getElementById('visualizerModeLabel');
  const noiseReductionVal = document.getElementById('noiseReductionVal');
  const latencyVal = document.getElementById('latencyVal');

  // Web Audio Variables
  let audioCtx = null;
  let noiseNode = null;
  let filterNode = null;
  let gainNode = null;
  let activeMode = 'anc';

  function initAudio() {
    if (audioCtx) return;
    
    // Create Audio Context
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    
    // 1. Generate Pink/Brownian noise using a ScriptProcessor or custom Buffer
    const bufferSize = 2 * audioCtx.sampleRate;
    const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    
    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      // Filter white noise to make it pink/brownish (calmer, deeper)
      output[i] = (lastOut + (0.02 * white)) / 1.02;
      lastOut = output[i];
      output[i] *= 3.5; // Gain compensation
    }

    noiseNode = audioCtx.createBufferSource();
    noiseNode.buffer = noiseBuffer;
    noiseNode.loop = true;

    // 2. Create Bi-quad filter
    filterNode = audioCtx.createBiquadFilter();
    filterNode.type = 'lowpass';
    filterNode.frequency.value = 180; // Low frequency rumble

    // 3. Gain node for smooth volume shifts
    gainNode = audioCtx.createGain();
    gainNode.gain.setValueAtTime(0, audioCtx.currentTime);

    // Connect nodes
    noiseNode.connect(filterNode);
    filterNode.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    // Start playing
    noiseNode.start(0);
  }

  function applyAudioMode(mode) {
    activeMode = mode;
    
    // Sync Button classes
    modeButtons.forEach(btn => {
      if (btn.getAttribute('data-mode') === mode) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // Handle Audio Engine Shift
    if (audioCtx) {
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }

      const now = audioCtx.currentTime;
      if (mode === 'anc') {
        // Very low muffled hum, simulated anti-noise
        filterNode.frequency.setTargetAtTime(80, now, 0.2);
        gainNode.gain.setTargetAtTime(0.04, now, 0.2);
        audioFeedbackText.textContent = 'Simulating active noise isolation... (Quiet hum)';
        visualizerModeLabel.textContent = 'Gemini ANC: Active';
        noiseReductionVal.textContent = '-48dB';
        latencyVal.textContent = '0.4ms';
      } else if (mode === 'transparency') {
        // High pass, amplified frequencies
        filterNode.type = 'bandpass';
        filterNode.frequency.setTargetAtTime(1200, now, 0.2);
        gainNode.gain.setTargetAtTime(0.08, now, 0.2);
        audioFeedbackText.textContent = 'Passing ambient voice & surroundings... (Ambient static)';
        visualizerModeLabel.textContent = 'Transparency: Open';
        noiseReductionVal.textContent = '0dB';
        latencyVal.textContent = '0.1ms';
      } else {
        // Bypass: silent or clean pass
        gainNode.gain.setTargetAtTime(0, now, 0.1);
        audioFeedbackText.textContent = 'Simulator bypass active. Normal earbud pass-through.';
        visualizerModeLabel.textContent = 'Bypass Mode';
        noiseReductionVal.textContent = '-22dB';
        latencyVal.textContent = '0.0ms';
      }
    }
  }

  // Bind audio button events
  modeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // First click initializes Audio Context due to browser user-gesture requirement
      try {
        initAudio();
      } catch (err) {
        console.warn('Audio Context not supported or failed to init: ', err);
      }
      
      const mode = btn.getAttribute('data-mode');
      applyAudioMode(mode);
    });
  });

  // Visualizer Animation Loop
  let animationFrameId = null;
  let phase = 0;

  function renderVisualizer() {
    // Clear canvas
    ctxCanvas.fillStyle = '#0d0f14';
    ctxCanvas.fillRect(0, 0, visualizerCanvas.width, visualizerCanvas.height);

    const w = visualizerCanvas.width;
    const h = visualizerCanvas.height;
    
    // Set line styles based on mode
    ctxCanvas.lineWidth = 2.5;
    ctxCanvas.shadowBlur = 10;
    
    // Choose visualizer colors based on selected theme
    const themeColor = getComputedStyle(document.body).getPropertyValue('--accent-color').trim() || '#4285f4';
    ctxCanvas.strokeStyle = themeColor;
    ctxCanvas.shadowColor = themeColor;

    phase += 0.05;

    if (activeMode === 'anc') {
      // Draw simulated anti-phase canceling waves: Flatline + tiny, calm pulse
      ctxCanvas.beginPath();
      for (let x = 0; x < w; x++) {
        const y = h / 2 + Math.sin(x * 0.02 + phase) * 3 * Math.sin(x * 0.005);
        if (x === 0) ctxCanvas.moveTo(x, y);
        else ctxCanvas.lineTo(x, y);
      }
      ctxCanvas.stroke();
      
      // Draw secondary thin flatline
      ctxCanvas.strokeStyle = 'rgba(255, 255, 255, 0.15)';
      ctxCanvas.shadowColor = 'transparent';
      ctxCanvas.beginPath();
      ctxCanvas.moveTo(0, h / 2);
      ctxCanvas.lineTo(w, h / 2);
      ctxCanvas.stroke();

    } else if (activeMode === 'transparency') {
      // Draw chaotic but smooth waves representing full spectrum sound passing through
      const waveCount = 3;
      for (let wIdx = 0; wIdx < waveCount; wIdx++) {
        ctxCanvas.strokeStyle = wIdx === 0 ? themeColor : `rgba(255,255,255, ${0.15 / wIdx})`;
        ctxCanvas.shadowColor = wIdx === 0 ? themeColor : 'transparent';
        ctxCanvas.lineWidth = wIdx === 0 ? 3 : 1;
        
        ctxCanvas.beginPath();
        for (let x = 0; x < w; x++) {
          const amp = 35 - wIdx * 8;
          const freq = 0.035 + wIdx * 0.01;
          const y = h / 2 + Math.sin(x * freq + phase * (wIdx + 1)) * amp * Math.cos(x * 0.003);
          if (x === 0) ctxCanvas.moveTo(x, y);
          else ctxCanvas.lineTo(x, y);
        }
        ctxCanvas.stroke();
      }

    } else {
      // Normal Bypass Mode: Simple, classic soundwave
      ctxCanvas.beginPath();
      for (let x = 0; x < w; x++) {
        const y = h / 2 + Math.sin(x * 0.015 - phase * 1.5) * 15 * Math.sin(x * 0.006);
        if (x === 0) ctxCanvas.moveTo(x, y);
        else ctxCanvas.lineTo(x, y);
      }
      ctxCanvas.stroke();
    }

    animationFrameId = requestAnimationFrame(renderVisualizer);
  }

  // Start visualizer animation loop
  renderVisualizer();


  // ==========================================
  // 4. Specs Accordion Logic
  // ==========================================

  const accordionHeaders = document.querySelectorAll('.accordion-header');

  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const isExpanded = header.getAttribute('aria-expanded') === 'true';
      const item = header.closest('.accordion-item');
      const content = item.querySelector('.accordion-content');

      // Close all accordion items
      document.querySelectorAll('.accordion-header').forEach(h => {
        h.setAttribute('aria-expanded', 'false');
        h.closest('.accordion-item').querySelector('.accordion-content').style.maxHeight = null;
      });

      // Toggle current item
      if (!isExpanded) {
        header.setAttribute('aria-expanded', 'true');
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });


  // ==========================================
  // 5. Configurator & Case Engraving Preview
  // ==========================================

  const engravingInput = document.getElementById('engravingInput');
  const engravingCanvas = document.getElementById('engravingCanvas');
  const ctxEngrave = engravingCanvas.getContext('2d');
  const tipButtons = document.querySelectorAll('.eartip-btn');

  // Configure ear tip buttons
  tipButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tipButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeEartip = btn.getAttribute('data-size');
    });
  });

  // Draw Case Engraving Mockup
  function drawCaseEngraving() {
    const w = engravingCanvas.width;
    const h = engravingCanvas.height;
    ctxEngrave.clearRect(0, 0, w, h);

    // Case visual specifications based on active theme
    let caseBg = '#5f6673'; // Space Titanium default
    let caseStroke = 'rgba(255, 255, 255, 0.15)';
    let textGlow = '#4285f4';
    let engraveColor = '#2f343d'; // laser etched color on titanium

    if (activeTheme === 'obsidian') {
      caseBg = '#1c1e22';
      caseStroke = 'rgba(255,255,255,0.06)';
      textGlow = '#34a853';
      engraveColor = 'rgba(255, 255, 255, 0.35)'; // White laser etch on black
    } else if (activeTheme === 'ceramic') {
      caseBg = '#dcdfe5';
      caseStroke = 'rgba(0,0,0,0.08)';
      textGlow = '#00d4ff';
      engraveColor = '#60646b';
    } else if (activeTheme === 'gold') {
      caseBg = '#dfc38f';
      caseStroke = 'rgba(255, 255, 255, 0.25)';
      textGlow = '#fbbc05';
      engraveColor = '#5c4b2b';
    } else if (activeTheme === 'coral') {
      caseBg = '#e27b70';
      caseStroke = 'rgba(255, 255, 255, 0.2)';
      textGlow = '#ea4335';
      engraveColor = '#6b2f29';
    }

    // 1. Draw case body (Pebble Rounded Box)
    const cw = 180;
    const ch = 110;
    const cx = (w - cw) / 2;
    const cy = (h - ch) / 2;
    const r = 40; // High curvature

    ctxEngrave.save();
    
    // Draw outer glow / shadow
    ctxEngrave.shadowBlur = 25;
    ctxEngrave.shadowColor = 'rgba(0,0,0,0.45)';
    
    // Rounded rect path
    ctxEngrave.beginPath();
    ctxEngrave.moveTo(cx + r, cy);
    ctxEngrave.lineTo(cx + cw - r, cy);
    ctxEngrave.quadraticCurveTo(cx + cw, cy, cx + cw, cy + r);
    ctxEngrave.lineTo(cx + cw, cy + ch - r);
    ctxEngrave.quadraticCurveTo(cx + cw, cy + ch, cx + cw - r, cy + ch);
    ctxEngrave.lineTo(cx + r, cy + ch);
    ctxEngrave.quadraticCurveTo(cx, cy + ch, cx, cy + ch - r);
    ctxEngrave.lineTo(cx, cy + r);
    ctxEngrave.quadraticCurveTo(cx, cy, cx + r, cy);
    ctxEngrave.closePath();
    
    ctxEngrave.fillStyle = caseBg;
    ctxEngrave.fill();
    ctxEngrave.lineWidth = 2;
    ctxEngrave.strokeStyle = caseStroke;
    ctxEngrave.stroke();

    ctxEngrave.restore();

    // 2. Draw the Case Lid Split (curved line near the top)
    ctxEngrave.beginPath();
    ctxEngrave.moveTo(cx, cy + 32);
    ctxEngrave.quadraticCurveTo(cx + cw / 2, cy + 38, cx + cw, cy + 32);
    ctxEngrave.strokeStyle = 'rgba(0, 0, 0, 0.25)';
    ctxEngrave.lineWidth = 2.5;
    ctxEngrave.stroke();
    
    ctxEngrave.beginPath();
    ctxEngrave.moveTo(cx, cy + 32);
    ctxEngrave.quadraticCurveTo(cx + cw / 2, cy + 38, cx + cw, cy + 32);
    ctxEngrave.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    ctxEngrave.lineWidth = 1;
    ctxEngrave.stroke();

    // 3. Draw debossed charging status LED (tiny glowing dot)
    ctxEngrave.beginPath();
    ctxEngrave.arc(w / 2, cy + 50, 2.5, 0, Math.PI * 2);
    ctxEngrave.fillStyle = textGlow;
    ctxEngrave.shadowBlur = 8;
    ctxEngrave.shadowColor = textGlow;
    ctxEngrave.fill();
    
    // Reset shadow
    ctxEngrave.shadowBlur = 0;

    // 4. Render Laser Engraving Text
    const text = engravingInput.value.trim().toUpperCase();
    if (text) {
      ctxEngrave.font = '700 12px "Outfit", sans-serif';
      ctxEngrave.textAlign = 'center';
      ctxEngrave.textBaseline = 'middle';
      
      // Draw debossed drop shadow effect for the text
      ctxEngrave.fillStyle = 'rgba(255, 255, 255, 0.15)';
      ctxEngrave.fillText(text, w / 2, cy + 76);
      
      // Draw actual engraved text
      ctxEngrave.fillStyle = engraveColor;
      ctxEngrave.fillText(text, w / 2, cy + 75);
    } else {
      // Render default subtle text hint
      ctxEngrave.font = 'italic 500 10px "Inter", sans-serif';
      ctxEngrave.fillStyle = 'rgba(0,0,0,0.15)';
      if (activeTheme === 'obsidian') ctxEngrave.fillStyle = 'rgba(255,255,255,0.15)';
      ctxEngrave.textAlign = 'center';
      ctxEngrave.fillText('YOUR TEXT HERE', w / 2, cy + 75);
    }
  }

  // Re-draw on input changes
  engravingInput.addEventListener('input', drawCaseEngraving);
  drawCaseEngraving(); // Initial draw


  // ==========================================
  // 6. Pre-order Checkout & Confirmation
  // ==========================================

  const btnSubmitPreorder = document.getElementById('btnSubmitPreorder');
  const ticketWrapper = document.getElementById('ticketWrapper');
  const ticketProduct = document.getElementById('ticketProduct');
  const ticketTips = document.getElementById('ticketTips');
  const ticketEngraving = document.getElementById('ticketEngraving');
  const ticketId = document.getElementById('ticketId');
  const qrCanvas = document.getElementById('qrCanvas');
  const ctxQr = qrCanvas.getContext('2d');

  function generateQrCode(text) {
    const size = qrCanvas.width;
    ctxQr.fillStyle = '#ffffff';
    ctxQr.fillRect(0, 0, size, size);

    // Draw position detection squares (top-left, top-right, bottom-left)
    drawQrPositionSquare(0, 0);
    drawQrPositionSquare(size - 20, 0);
    drawQrPositionSquare(0, size - 20);

    // Fill the rest with random-looking QR grid blocks
    ctxQr.fillStyle = '#000000';
    for (let x = 4; x < size - 4; x += 4) {
      for (let y = 4; y < size - 4; y += 4) {
        // Skip position squares
        if ((x < 24 && y < 24) || (x > size - 28 && y < 24) || (x < 24 && y > size - 28)) {
          continue;
        }
        if (Math.random() > 0.45) {
          ctxQr.fillRect(x, y, 3, 3);
        }
      }
    }
  }

  function drawQrPositionSquare(x, y) {
    ctxQr.fillStyle = '#000000';
    ctxQr.fillRect(x, y, 20, 20);
    ctxQr.fillStyle = '#ffffff';
    ctxQr.fillRect(x + 3, y + 3, 14, 14);
    ctxQr.fillStyle = '#000000';
    ctxQr.fillRect(x + 6, y + 6, 8, 8);
  }

  btnSubmitPreorder.addEventListener('click', () => {
    // Collect configuration details
    const chosenAlloy = alloyData[activeTheme].name;
    const engravingText = engravingInput.value.trim().toUpperCase() || 'NONE';
    const randomReservationId = 'G-' + Math.floor(1000 + Math.random() * 9000) + '-' + Math.floor(1000 + Math.random() * 9000);

    // Populate ticket info
    ticketProduct.textContent = `Google AirPods (${chosenAlloy})`;
    ticketTips.textContent = activeEartip === 'M' ? 'Medium (Standard)' : 
                              activeEartip === 'S' ? 'Small' : 
                              activeEartip === 'L' ? 'Large' : 'X-Large';
    ticketEngraving.textContent = engravingText !== 'NONE' ? `"${engravingText}"` : 'NONE';
    ticketId.textContent = '#' + randomReservationId;

    // Generate dynamic QR code matching reservation data
    generateQrCode(`google-airpods-preorder:${randomReservationId}`);

    // Show ticket
    ticketWrapper.classList.remove('hidden');

    // Trigger confetti particles
    initConfetti();
  });

  // Allow clicking ticket to dismiss it
  ticketWrapper.addEventListener('click', (e) => {
    if (e.target === ticketWrapper || e.target.classList.contains('ticket-wrapper')) {
      ticketWrapper.classList.add('hidden');
    }
  });


  // ==========================================
  // 7. Confetti Particle System
  // ==========================================

  const confettiCanvas = document.getElementById('confettiCanvas');
  const ctxConfetti = confettiCanvas.getContext('2d');
  let confettiParticles = [];
  let isConfettiRunning = false;

  function resizeConfettiCanvas() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }
  
  window.addEventListener('resize', () => {
    if (isConfettiRunning) resizeConfettiCanvas();
  });

  const confettiColors = [
    '#4285f4', // Google Blue
    '#ea4335', // Google Red
    '#fbbc05', // Google Yellow
    '#34a853', // Google Green
    '#00d4ff', // Light Blue
    '#ffffff'  // Pure White
  ];

  class ConfettiParticle {
    constructor() {
      this.x = Math.random() * confettiCanvas.width;
      this.y = confettiCanvas.height + 20; // Start below screen
      this.size = Math.random() * 8 + 6;
      this.color = confettiColors[Math.floor(Math.random() * confettiColors.length)];
      this.speedX = Math.random() * 6 - 3;
      this.speedY = -(Math.random() * 12 + 10); // Shoot upwards
      this.gravity = 0.35;
      this.rotation = Math.random() * 360;
      this.rotationSpeed = Math.random() * 4 - 2;
    }

    update() {
      this.x += this.speedX;
      this.speedY += this.gravity;
      this.y += this.speedY;
      this.rotation += this.rotationSpeed;
    }

    draw() {
      ctxConfetti.save();
      ctxConfetti.translate(this.x, this.y);
      ctxConfetti.rotate((this.rotation * Math.PI) / 180);
      ctxConfetti.fillStyle = this.color;
      
      // Draw rectangular confetti piece
      ctxConfetti.fillRect(-this.size / 2, -this.size / 2, this.size, this.size / 1.5);
      ctxConfetti.restore();
    }
  }

  function initConfetti() {
    resizeConfettiCanvas();
    confettiParticles = [];
    isConfettiRunning = true;
    
    // Spawn 150 particles
    for (let i = 0; i < 150; i++) {
      confettiParticles.push(new ConfettiParticle());
    }

    animateConfetti();
  }

  function animateConfetti() {
    if (!isConfettiRunning) return;
    
    ctxConfetti.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    
    let activeParticles = false;
    
    confettiParticles.forEach(p => {
      p.update();
      p.draw();
      
      // Keep running if particles are still on screen
      if (p.y < confettiCanvas.height + 50 && p.x > -50 && p.x < confettiCanvas.width + 50) {
        activeParticles = true;
      }
    });

    if (activeParticles) {
      requestAnimationFrame(animateConfetti);
    } else {
      isConfettiRunning = false;
      ctxConfetti.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
  }


  // ==========================================
  // 8. Responsive Navigation Drawer
  // ==========================================

  const btnMobileToggle = document.getElementById('btnMobileToggle');
  const navLinks = document.querySelector('.nav-links');

  btnMobileToggle.addEventListener('click', () => {
    navLinks.classList.toggle('mobile-open');
    btnMobileToggle.classList.toggle('active');
    
    // Animate lines to make an 'X'
    const spans = btnMobileToggle.querySelectorAll('span');
    if (navLinks.classList.contains('mobile-open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
    } else {
      spans[0].style.transform = 'none';
      spans[1].style.opacity = '1';
      spans[2].style.transform = 'none';
    }
  });

  // Close nav link drawer on item click
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('mobile-open');
      const spans = btnMobileToggle.querySelectorAll('span');
      spans[0].style.transform = 'none';
      spans[1].style.opacity = '1';
      spans[2].style.transform = 'none';
    });
  });

});
