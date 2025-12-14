// Popup script for Page Customizer extension

document.addEventListener('DOMContentLoaded', () => {
  // Get all controls
  const darkModeToggle = document.getElementById('darkModeToggle');
  const backgroundColorPicker = document.getElementById('backgroundColorPicker');
  const backgroundColorInput = document.getElementById('backgroundColorInput');
  const resetBackgroundColorBtn = document.getElementById('resetBackgroundColor');
  const fontSizeSlider = document.getElementById('fontSizeSlider');
  const fontSizeValue = document.getElementById('fontSizeValue');
  const fontFamilySelect = document.getElementById('fontFamilySelect');
  const applyAllBtn = document.getElementById('applyAllBtn');
  const resetAllBtn = document.getElementById('resetAllBtn');

  // Load saved settings
  chrome.storage.local.get([
    'darkModeEnabled',
    'backgroundColor',
    'fontSize',
    'fontFamily'
  ], (result) => {
    darkModeToggle.checked = result.darkModeEnabled || false;

    const bgColor = result.backgroundColor || '#ffffff';
    backgroundColorPicker.value = bgColor;
    backgroundColorInput.value = bgColor;

    const fontSize = result.fontSize || 16;
    fontSizeSlider.value = fontSize;
    fontSizeValue.textContent = `${fontSize}px`;

    fontFamilySelect.value = result.fontFamily || '';
  });

  function playToggleOnSound() {
    initAudio();
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(400, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(600, audioCtx.currentTime + 0.1); // Rising pitch

    gainNode.gain.setValueAtTime(0.05, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);

    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + 0.1);
  }

  function playToggleOffSound() {
    initAudio();
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(600, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(400, audioCtx.currentTime + 0.1); // Falling pitch

    gainNode.gain.setValueAtTime(0.05, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);

    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + 0.1);
  }

  // Dark Mode Toggle
  darkModeToggle.addEventListener('change', (e) => {
    const enabled = e.target.checked;

    // Play appropriate sound
    if (enabled) {
      playToggleOnSound();
    } else {
      playToggleOffSound();
    }

    chrome.storage.local.set({ darkModeEnabled: enabled }, () => {
      sendUpdateToContentScript();
    });
  });

  // Background Color Picker
  backgroundColorPicker.addEventListener('input', (e) => {
    const color = e.target.value;
    backgroundColorInput.value = color;
    chrome.storage.local.set({ backgroundColor: color }, () => {
      sendUpdateToContentScript();
    });
  });

  // Background Color Input
  backgroundColorInput.addEventListener('input', (e) => {
    const color = e.target.value;
    if (/^#[0-9A-F]{6}$/i.test(color)) {
      backgroundColorPicker.value = color;
      chrome.storage.local.set({ backgroundColor: color }, () => {
        sendUpdateToContentScript();
      });
    }
  });

  // Sound Effects System
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  let audioCtx;

  function initAudio() {
    if (!audioCtx) {
      audioCtx = new AudioContext();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  function playApplySound() {
    initAudio();
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, audioCtx.currentTime); // A5
    osc.frequency.exponentialRampToValueAtTime(1760, audioCtx.currentTime + 0.1); // Fast slide to A6

    gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);

    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + 0.3);
  }

  function playResetSound() {
    initAudio();
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(200, audioCtx.currentTime);
    osc.frequency.linearRampToValueAtTime(50, audioCtx.currentTime + 0.2); // Slide down

    gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.2);

    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + 0.2);
  }

  // Reset Background Color
  resetBackgroundColorBtn.addEventListener('click', () => {
    // Play sound
    playResetSound();

    // Add shake animation
    resetBackgroundColorBtn.classList.add('animate-shake');
    setTimeout(() => {
      resetBackgroundColorBtn.classList.remove('animate-shake');
    }, 400);

    backgroundColorPicker.value = '#ffffff';
    backgroundColorInput.value = '#ffffff';
    chrome.storage.local.set({ backgroundColor: '#ffffff' }, () => {
      sendUpdateToContentScript();
    });
  });

  // Font Size Slider
  fontSizeSlider.addEventListener('input', (e) => {
    const size = parseInt(e.target.value);
    fontSizeValue.textContent = `${size}px`;
    chrome.storage.local.set({ fontSize: size }, () => {
      sendUpdateToContentScript();
    });
  });

  // Font Family Select
  fontFamilySelect.addEventListener('change', (e) => {
    const fontFamily = e.target.value;
    chrome.storage.local.set({ fontFamily: fontFamily }, () => {
      sendUpdateToContentScript();
    });
  });

  // Apply All Button
  applyAllBtn.addEventListener('click', () => {
    // Play sound
    playApplySound();

    // Add pulse animation
    applyAllBtn.classList.add('animate-pulse');
    setTimeout(() => {
      applyAllBtn.classList.remove('animate-pulse');
    }, 500);

    sendUpdateToContentScript();
  });

  // Reset All Button
  resetAllBtn.addEventListener('click', () => {
    // Play sound
    playResetSound();

    // Add shake animation
    resetAllBtn.classList.add('animate-shake');
    setTimeout(() => {
      resetAllBtn.classList.remove('animate-shake');
    }, 400);

    darkModeToggle.checked = false;
    backgroundColorPicker.value = '#ffffff';
    backgroundColorInput.value = '#ffffff';
    fontSizeSlider.value = 16;
    fontSizeValue.textContent = '16px';
    fontFamilySelect.value = '';

    chrome.storage.local.set({
      darkModeEnabled: false,
      backgroundColor: '#ffffff',
      fontSize: 16,
      fontFamily: ''
    }, () => {
      sendUpdateToContentScript();
    });
  });

  // Send update to content script
  function sendUpdateToContentScript() {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) {
        chrome.tabs.sendMessage(tabs[0].id, {
          action: 'updateStyles'
        }, (response) => {
          if (chrome.runtime.lastError) {
            // If content script hasn't loaded yet, reload the tab
            chrome.tabs.reload(tabs[0].id);
          }
        });
      }
    });
  }
});

