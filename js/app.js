/**
 * APP.JS - Envelope Open/Close Controller
 * 
 * New architecture: envelope flap animation is separate from the letter overlay.
 * Opening: flap opens → wait → letter overlay fades in
 * Closing: letter overlay fades out → wait → flap closes
 */

document.addEventListener('DOMContentLoaded', () => {
  const envelopeWrapper = document.getElementById('envelopeWrapper');
  const waxSeal = document.getElementById('waxSeal');
  const siteHeader = document.getElementById('siteHeader');
  const instructionGuide = document.getElementById('instructionGuide');
  const tableShadow = document.getElementById('tableShadow');

  // Letter overlay (separate from envelope)
  const letterOverlay = document.getElementById('letterOverlay');
  const letterBackdrop = document.getElementById('letterBackdrop');
  const btnCloseCard = document.getElementById('btnCloseCard');
  const btnFoldBack = document.getElementById('btnFoldBack');

  let state = 'closed';

  /* ================================
     OPEN
     ================================ */
  function openEnvelope() {
    if (state !== 'closed') return;
    state = 'opening';

    // Start music
    if (window.soundController) {
      window.soundController.playMusic();
    }

    // Fade header and instruction
    if (instructionGuide) instructionGuide.classList.add('hidden');
    if (siteHeader) siteHeader.classList.add('fade-out');

    // Step 1: Open flap (1s CSS transition)
    envelopeWrapper.classList.add('is-opening-flap');

    // Step 2: After flap has opened, show letter overlay
    setTimeout(() => {
      if (state !== 'opening') return;
      letterOverlay.classList.add('active');

      // Petal burst
      if (window.petalShower) {
        window.petalShower.createBurst(window.innerWidth / 2, window.innerHeight / 2, 20);
      }

      state = 'open';
    }, 1000);
  }

  /* ================================
     CLOSE
     ================================ */
  function closeEnvelope() {
    if (state !== 'open') return;
    state = 'closing';

    // Step 1: Hide letter overlay
    letterOverlay.classList.remove('active');

    // Step 2: After overlay has faded, close flap
    setTimeout(() => {
      if (state !== 'closing') return;
      envelopeWrapper.classList.remove('is-opening-flap');
    }, 600);

    // Step 3: Restore UI
    setTimeout(() => {
      if (state !== 'closing') return;
      if (instructionGuide) instructionGuide.classList.remove('hidden');
      if (siteHeader) siteHeader.classList.remove('fade-out');
      state = 'closed';
    }, 1600);
  }

  /* ================================
     EVENTS
     ================================ */
  envelopeWrapper.addEventListener('click', () => {
    if (state === 'closed') openEnvelope();
  });

  if (waxSeal) {
    waxSeal.addEventListener('click', (e) => {
      e.stopPropagation();
      if (state === 'closed') openEnvelope();
    });
  }

  envelopeWrapper.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && state === 'closed') {
      e.preventDefault();
      openEnvelope();
    }
  });

  if (btnCloseCard) {
    btnCloseCard.addEventListener('click', (e) => {
      e.stopPropagation();
      closeEnvelope();
    });
  }

  if (btnFoldBack) {
    btnFoldBack.addEventListener('click', (e) => {
      e.stopPropagation();
      closeEnvelope();
    });
  }

  if (letterBackdrop) {
    letterBackdrop.addEventListener('click', () => {
      if (state === 'open') closeEnvelope();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state === 'open') closeEnvelope();
  });
});
