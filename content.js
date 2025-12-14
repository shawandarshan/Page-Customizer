// Page Customizer Content Script
// Injects CSS to customize website appearance

(function() {
  'use strict';

  const STYLE_ID = 'page-customizer-style';

  // Dark mode CSS
  const darkModeCSS = `
    /* Force dark backgrounds */
    html, body, div, section, article, main, header, footer, nav, aside,
    p, span, h1, h2, h3, h4, h5, h6, a, button, input, textarea, select,
    table, tr, td, th, ul, ol, li, form, label, pre, code {
      background-color: #1a1a1a !important;
      color: #e0e0e0 !important;
    }
    
    html {
      background: #1a1a1a !important;
    }
    
    body {
      background: #1a1a1a !important;
      color: #e0e0e0 !important;
    }
    
    a {
      color: #4a9eff !important;
    }
    
    a:visited {
      color: #9d4edd !important;
    }
    
    a:hover {
      color: #6bb6ff !important;
    }
    
    input, textarea, select {
      background-color: #2a2a2a !important;
      color: #e0e0e0 !important;
      border-color: #444 !important;
    }
    
    button {
      background-color: #2a2a2a !important;
      color: #e0e0e0 !important;
      border-color: #444 !important;
    }
    
    button:hover {
      background-color: #3a3a3a !important;
    }
    
    pre, code {
      background-color: #2a2a2a !important;
      color: #e0e0e0 !important;
    }
    
    table {
      border-color: #444 !important;
    }
    
    th, td {
      border-color: #444 !important;
    }
    
    ::-webkit-scrollbar {
      width: 12px;
      height: 12px;
    }
    
    ::-webkit-scrollbar-track {
      background: #1a1a1a !important;
    }
    
    ::-webkit-scrollbar-thumb {
      background: #444 !important;
      border-radius: 6px;
    }
    
    ::-webkit-scrollbar-thumb:hover {
      background: #555 !important;
    }
    
    img, video {
      opacity: 0.9;
      filter: brightness(0.9);
    }
    
    [style*="background-color: white"],
    [style*="background-color: #fff"],
    [style*="background-color: #ffffff"],
    [style*="background: white"],
    [style*="background: #fff"],
    [style*="background: #ffffff"] {
      background-color: #1a1a1a !important;
    }
    
    [style*="color: black"],
    [style*="color: #000"],
    [style*="color: #000000"] {
      color: #e0e0e0 !important;
    }
  `;

  // Generate custom CSS based on settings
  function generateCustomCSS(settings) {
    let css = '';

    // Dark mode
    if (settings.darkModeEnabled) {
      css += darkModeCSS;
    }

    // Background color
    if (settings.backgroundColor && !settings.darkModeEnabled) {
      css += `
        html, body {
          background-color: ${settings.backgroundColor} !important;
        }
      `;
    }

    // Font size
    if (settings.fontSize) {
      css += `
        body, p, span, div, article, section, main, header, footer, nav, aside,
        h1, h2, h3, h4, h5, h6, a, li, td, th, label {
          font-size: ${settings.fontSize}px !important;
        }
      `;
    }

    // Font family
    if (settings.fontFamily) {
      css += `
        body, p, span, div, article, section, main, header, footer, nav, aside,
        h1, h2, h3, h4, h5, h6, a, li, td, th, label, input, textarea, select, button {
          font-family: ${settings.fontFamily} !important;
        }
      `;
    }

    return css;
  }

  // Inject or update styles
  function injectStyles(settings) {
    // Remove existing style if present
    const existingStyle = document.getElementById(STYLE_ID);
    if (existingStyle) {
      existingStyle.remove();
    }

    // Generate CSS
    const css = generateCustomCSS(settings);
    
    if (!css) {
      return; // No styles to apply
    }

    // Create new style element
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = css;
    
    // Inject into document head or body
    if (document.head) {
      document.head.appendChild(style);
    } else {
      document.documentElement.appendChild(style);
    }
  }

  // Remove all custom styles
  function removeStyles() {
    const style = document.getElementById(STYLE_ID);
    if (style) {
      style.remove();
    }
  }

  // Load and apply settings
  function applySettings() {
    chrome.storage.local.get([
      'darkModeEnabled',
      'backgroundColor',
      'fontSize',
      'fontFamily'
    ], (result) => {
      const hasAnySetting = 
        result.darkModeEnabled || 
        (result.backgroundColor && result.backgroundColor !== '#ffffff') ||
        (result.fontSize && result.fontSize !== 16) ||
        result.fontFamily;

      if (hasAnySetting) {
        injectStyles({
          darkModeEnabled: result.darkModeEnabled || false,
          backgroundColor: result.backgroundColor || '#ffffff',
          fontSize: result.fontSize || 16,
          fontFamily: result.fontFamily || ''
        });
      } else {
        removeStyles();
      }
    });
  }

  // Listen for messages from popup
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'updateStyles') {
      applySettings();
      sendResponse({ success: true });
    } else if (request.action === 'toggleDarkMode') {
      chrome.storage.local.get(['darkModeEnabled'], (result) => {
        const newState = request.enabled;
        chrome.storage.local.set({ darkModeEnabled: newState }, () => {
          applySettings();
          sendResponse({ success: true });
        });
      });
      return true; // Keep channel open for async response
    }
  });

  // Apply settings on page load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applySettings);
  } else {
    applySettings();
  }

  // Also apply immediately for faster application
  applySettings();
})();

