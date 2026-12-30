// 1. Audio ambiental (tu canción) + micro-clicks con Tone.js
let audioOn = false;
const music = new Audio(VIDEOS.musica);
music.loop = true;
music.preload = 'none';
let uiClickSynth = null;

async function ensureAudioGraph() {
  if (typeof Tone === 'undefined') return false;
  await Tone.start();
  if (!uiClickSynth) {
    uiClickSynth = new Tone.Synth({
      oscillator: { type: 'triangle' },
      envelope: { attack: 0.002, decay: 0.045, sustain: 0, release: 0.03 }
    }).toDestination();
    uiClickSynth.volume.value = -26;
  }
  return true;
}

function playUiTick(note = 'C5') {
  if (!audioOn || !uiClickSynth) return;
  try { uiClickSynth.triggerAttackRelease(note, '32n'); } catch (e) {}
}

async function toggleAudio() {
  const btn = document.getElementById('soundToggle');
  const text = document.getElementById('soundText');
  const wave = document.getElementById('waveIcon');
  audioOn = !audioOn;
  if (audioOn) {
    music.volume = VIDEOS.volumenMusica;
    // Se llama antes de cualquier await para que el navegador lo permita
    music.play().catch(() => showToast('No se encontró la canción en assets/audio/'));
    await ensureAudioGraph().catch(() => {});
  }
  if (audioOn) {
    if (btn) btn.classList.add('sound-active');
    if (wave) { wave.classList.remove('text-[#8A8A84]'); wave.classList.add('text-[#C8FF4D]'); }
    if (text) text.textContent = 'Sonido activo';
    playUiTick('E5');
    showToast('Música activada');
  } else {
    music.pause();
    if (btn) btn.classList.remove('sound-active');
    if (wave) { wave.classList.add('text-[#8A8A84]'); wave.classList.remove('text-[#C8FF4D]'); }
    if (text) text.textContent = 'Ver con sonido';
    showToast('Audio silenciado');
  }
}

// Micro-clicks discretos en hover/clic cuando el sonido está activo
document.addEventListener('pointerdown', (e) => {
  if (e.target.closest('button, a, .reel-card, .proj-item figure, .stack-word')) {
    playUiTick('A4');
  }
});

// Baja la música mientras suena un video o el showreel, y la sube al quitarlo
setInterval(() => {
  if (!audioOn) return;
  const busy = document.querySelector('#irisReelOverlay iframe') ||
    [...document.querySelectorAll('video')].some((v) => !v.muted && !v.paused);
  const target = busy ? VIDEOS.volumenConVideo : VIDEOS.volumenMusica;
  const next = music.volume + (target - music.volume) * 0.3;
  music.volume = Math.abs(target - next) < 0.01 ? target : next;
  // iPhone no permite cambiar el volumen: allí se pausa la música
  if (Math.abs(music.volume - next) > 0.05) {
    if (busy) music.pause(); else if (music.paused) music.play().catch(() => {});
  }
}, 100);
