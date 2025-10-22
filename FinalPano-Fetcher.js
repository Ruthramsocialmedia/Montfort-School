// FinalPano-Fetcher.js — Enhanced Glassmorphism Panorama Sidebar
(async function () {
  const endpoint = "https://pano-fetcher.onrender.com";

  // ---- Safe font inject ----
  const SATOSHI_A = "https://fonts.bunny.net/css?family=satoshi:300,400,500,600,700";
  if (![...document.querySelectorAll('link[rel="stylesheet"]')].some((l) => l.href.includes("satoshi"))) {
    const fontLink = document.createElement("link");
    fontLink.rel = "stylesheet";
    fontLink.href = SATOSHI_A;
    document.head.appendChild(fontLink);
  }

  // ---- Icons as SVG ----
  const icons = {
    close: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 4L4 12M4 4L12 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
    search: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16.5 16.5L13.5834 13.5833M15.6667 8.58333C15.6667 12.4954 12.4954 15.6667 8.58333 15.6667C4.67132 15.6667 1.5 12.4954 1.5 8.58333C1.5 4.67132 4.67132 1.5 8.58333 1.5C12.4954 1.5 15.6667 4.67132 15.6667 8.58333Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
    panorama: `<svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12.8333 2.33333V11.6667C12.8333 12.1269 12.4602 12.5 12 12.5H2C1.53976 12.5 1.16667 12.1269 1.16667 11.6667V2.33333C1.16667 1.8731 1.53976 1.5 2 1.5H12C12.4602 1.5 12.8333 1.8731 12.8333 2.33333Z" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M1.5 9L4.5 6L7 8.5L9.5 6L12.5 9" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
    error: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 6.66667V10M10 13.3333H10.0083M18.3333 10C18.3333 14.6024 14.6024 18.3333 10 18.3333C5.39763 18.3333 1.66667 14.6024 1.66667 10C1.66667 5.39763 5.39763 1.66667 10 1.66667C14.6024 1.66667 18.3333 5.39763 18.3333 10Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
  };

  // ---- Enhanced Glassmorphism Styles ----
  const style = document.createElement("style");
  style.textContent = `
  .pano-glass-container {
    font-family: "Satoshi", system-ui, -apple-system, Segoe UI, Roboto, sans-serif !important;
  }

  /* Main Sidebar Container */
  .pano-glass-sidebar {
    position: fixed;
    top: 50%;
    right: 24px;
    transform: translateY(-50%);
    width: 380px;
    max-height: 82vh;
    background: rgba(255, 255, 255, 0.08);
    backdrop-filter: blur(40px) saturate(180%);
    -webkit-backdrop-filter: blur(40px) saturate(180%);
    border: 1px solid rgba(255, 255, 255, 0.15);
    border-radius: 24px;
    z-index: 10000;
    padding: 0;
    overflow: hidden;
    box-shadow: 
      0 25px 50px rgba(0, 0, 0, 0.25),
      inset 0 1px 0 rgba(255, 255, 255, 0.1),
      0 0 0 1px rgba(255, 255, 255, 0.05);
    animation: pano-sidebarSlideIn 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
  }

  /* Header Section */
  .pano-sidebar-header {
    padding: 24px 20px 20px;
    background: linear-gradient(180deg, rgba(255,255,255,0.12) 0%, transparent 100%);
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    position: relative;
  }

  .pano-header-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16px;
  }

  .pano-logo-section {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .pano-logo-icon {
    width: 36px;
    height: 36px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-weight: 700;
    font-size: 16px;
    position: relative;
    overflow: hidden;
    box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
  }

  .pano-logo-icon::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.15), transparent);
    border-radius: 12px;
  }

  .pano-header-title {
    font-weight: 700;
    font-size: 20px;
    color: white;
    letter-spacing: -0.02em;
    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
  }

  .pano-close-btn {
    width: 32px;
    height: 32px;
    border: none;
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(20px);
    color: rgba(255, 255, 255, 0.8);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    position: relative;
    overflow: hidden;
  }

  .pano-close-btn:hover {
    background: rgba(239, 68, 68, 0.25);
    color: white;
    transform: rotate(90deg) scale(1.1);
    box-shadow: 0 4px 15px rgba(239, 68, 68, 0.3);
  }

  /* Search Section */
  .pano-search-section {
    position: relative;
  }

  .pano-search-input {
    width: 100%;
    height: 42px;
    background: rgba(255, 255, 255, 0.08);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.15);
    border-radius: 14px;
    padding: 0 42px 0 16px;
    color: white;
    font-size: 14px;
    font-weight: 500;
    transition: all 0.3s ease;
    font-family: "Satoshi", sans-serif;
  }

  .pano-search-input::placeholder {
    color: rgba(255, 255, 255, 0.5);
    font-weight: 400;
  }

  .pano-search-input:focus {
    outline: none;
    background: rgba(255, 255, 255, 0.12);
    border-color: rgba(255, 255, 255, 0.25);
    box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.1);
  }

  .pano-search-icon {
    position: absolute;
    right: 14px;
    top: 50%;
    transform: translateY(-50%);
    color: rgba(255, 255, 255, 0.6);
    width: 18px;
    height: 18px;
    pointer-events: none;
  }

  /* Content Section */
  .pano-sidebar-content {
    padding: 20px;
    max-height: calc(82vh - 132px);
    overflow-y: auto;
    scrollbar-width: thin;
    scrollbar-color: rgba(255, 255, 255, 0.15) transparent;
  }

  .pano-sidebar-content::-webkit-scrollbar {
    width: 6px;
  }

  .pano-sidebar-content::-webkit-scrollbar-track {
    background: transparent;
    margin: 4px 0;
  }

  .pano-sidebar-content::-webkit-scrollbar-thumb {
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.1));
    border-radius: 10px;
    border: 1px solid rgba(255, 255, 255, 0.05);
  }

  .pano-sidebar-content::-webkit-scrollbar-thumb:hover {
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.25), rgba(255, 255, 255, 0.15));
  }

  /* Panorama Grid */
  .pano-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 12px;
  }

  /* Panorama Card */
  .pano-panorama-card {
    position: relative;
    height: 160px;
    background: rgba(255, 255, 255, 0.08);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 18px;
    overflow: hidden;
    cursor: pointer;
    transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    animation: pano-cardAppear 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
    box-shadow: 
      0 8px 25px rgba(0, 0, 0, 0.2),
      inset 0 1px 0 rgba(255, 255, 255, 0.08);
  }

  .pano-panorama-card:hover {
    transform: translateY(-4px) scale(1.02);
    border-color: rgba(255, 255, 255, 0.2);
    box-shadow: 
      0 15px 35px rgba(0, 0, 0, 0.3),
      inset 0 1px 0 rgba(255, 255, 255, 0.1);
    background: rgba(255, 255, 255, 0.12);
  }

  .pano-panorama-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    filter: brightness(0.9);
  }

  .pano-panorama-card:hover .pano-panorama-image {
    transform: scale(1.08);
    filter: brightness(1);
  }

  .pano-card-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(
      to bottom,
      transparent 0%,
      rgba(0, 0, 0, 0.1) 30%,
      rgba(0, 0, 0, 0.4) 70%,
      rgba(0, 0, 0, 0.7) 100%
    );
    opacity: 0.8;
    transition: opacity 0.3s ease;
  }

  .pano-panorama-card:hover .pano-card-overlay {
    opacity: 0.6;
  }

  .pano-card-content {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    padding: 16px;
    transform: translateY(0);
    transition: all 0.3s ease;
  }

  .pano-panorama-card:hover .pano-card-content {
    transform: translateY(-2px);
  }

  .pano-panorama-label {
    color: white;
    font-size: 14px;
    font-weight: 600;
    line-height: 1.4;
    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.6);
    margin: 0;
    letter-spacing: -0.01em;
    font-family: "Satoshi", sans-serif;
  }

  .pano-card-badge {
    position: absolute;
    top: 12px;
    right: 12px;
    background: rgba(0, 0, 0, 0.6);
    backdrop-filter: blur(10px);
    color: white;
    padding: 5px 8px;
    border-radius: 10px;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    border: 1px solid rgba(255, 255, 255, 0.1);
    display: flex;
    align-items: center;
    gap: 4px;
    font-family: "Satoshi", sans-serif;
  }

  /* Loading State */
  .pano-loading-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 180px;
    color: rgba(255, 255, 255, 0.7);
    font-size: 14px;
    font-weight: 500;
    gap: 16px;
    font-family: "Satoshi", sans-serif;
  }

  .pano-loading-spinner {
    width: 40px;
    height: 40px;
    border: 3px solid rgba(255, 255, 255, 0.1);
    border-top: 3px solid #667eea;
    border-radius: 50%;
    animation: pano-spin 1.2s linear infinite;
    position: relative;
  }

  .pano-loading-spinner::before {
    content: '';
    position: absolute;
    top: -3px;
    left: -3px;
    right: -3px;
    bottom: -3px;
    border: 3px solid transparent;
    border-top: 3px solid #764ba2;
    border-radius: 50%;
    animation: pano-spin 1s linear infinite reverse;
  }

  /* Error State */
  .pano-error-state {
    background: rgba(239, 68, 68, 0.15);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(239, 68, 68, 0.2);
    border-radius: 18px;
    padding: 28px 20px;
    text-align: center;
    color: #fca5a5;
    font-size: 14px;
    font-weight: 500;
    animation: pano-shake 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    font-family: "Satoshi", sans-serif;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }

  /* Empty State */
  .pano-empty-state {
    background: rgba(255, 255, 255, 0.06);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 18px;
    padding: 40px 24px;
    text-align: center;
    color: rgba(255, 255, 255, 0.6);
    font-size: 14px;
    font-weight: 500;
    font-style: italic;
    font-family: "Satoshi", sans-serif;
  }

  /* Animations */
  @keyframes pano-sidebarSlideIn {
    from {
      opacity: 0;
      transform: translateY(-50%) translateX(80px) scale(0.95);
    }
    to {
      opacity: 1;
      transform: translateY(-50%) translateX(0) scale(1);
    }
  }

  @keyframes pano-cardAppear {
    from {
      opacity: 0;
      transform: translateY(20px) scale(0.95);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  @keyframes pano-spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }

  @keyframes pano-shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-6px); }
    75% { transform: translateX(6px); }
  }

  @keyframes pano-ripple {
    to {
      transform: scale(2.5);
      opacity: 0;
    }
  }

  /* Stagger animation for cards */
  .pano-panorama-card:nth-child(1) { animation-delay: 0.05s; }
  .pano-panorama-card:nth-child(2) { animation-delay: 0.08s; }
  .pano-panorama-card:nth-child(3) { animation-delay: 0.11s; }
  .pano-panorama-card:nth-child(4) { animation-delay: 0.14s; }
  .pano-panorama-card:nth-child(5) { animation-delay: 0.17s; }
  .pano-panorama-card:nth-child(6) { animation-delay: 0.20s; }

  /* Mobile responsiveness */
  @media (max-width: 768px) {
    .pano-glass-sidebar {
      width: calc(100vw - 32px);
      right: 16px;
      max-height: 75vh;
      border-radius: 20px;
    }
    
    .pano-sidebar-content {
      max-height: calc(75vh - 132px);
      padding: 16px;
    }

    .pano-sidebar-header {
      padding: 20px 16px 16px;
    }

    .pano-panorama-card {
      height: 140px;
      border-radius: 16px;
    }
  }

  /* Reduced motion support */
  @media (prefers-reduced-motion: reduce) {
    .pano-glass-sidebar,
    .pano-panorama-card {
      animation: none;
    }
    
    .pano-panorama-card:hover {
      transform: none;
    }
  }
  `;
  document.head.appendChild(style);

  // ---- Create Main Sidebar ----
  const sidebar = document.createElement("div");
  sidebar.className = "pano-glass-sidebar";
  sidebar.innerHTML = `
    <div class="pano-sidebar-header">
      <div class="pano-header-top">
        <div class="pano-logo-section">
          <div class="pano-logo-icon">P</div>
          <div class="pano-header-title">Panorama Explorer</div>
        </div>
        <button class="pano-close-btn" aria-label="Close panorama sidebar">
          ${icons.close}
        </button>
      </div>
      <div class="pano-search-section">
        <input type="text" class="pano-search-input" placeholder="Search panoramas..." />
        <div class="pano-search-icon">${icons.search}</div>
      </div>
    </div>
    <div class="pano-sidebar-content" id="pano-content-area">
      <div class="pano-loading-state">
        <div class="pano-loading-spinner"></div>
        <div>Loading Panoramas</div>
      </div>
    </div>
  `;

  document.body.appendChild(sidebar);

  // ---- Ripple Effect Function ----
  function createRippleEffect(element) {
    const ripple = document.createElement("div");
    ripple.style.cssText = `
      position: absolute;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 70%);
      transform: scale(0);
      animation: pano-ripple 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94);
      pointer-events: none;
      z-index: 1;
    `;

    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 1.5;
    const x = rect.width / 2;
    const y = rect.height / 2;

    ripple.style.width = ripple.style.height = size + "px";
    ripple.style.left = x - size / 2 + "px";
    ripple.style.top = y - size / 2 + "px";

    element.style.transform = "scale(0.98)";
    element.appendChild(ripple);

    setTimeout(() => {
      element.style.transform = "";
      ripple.remove();
    }, 700);
  }

  // ---- Panorama Card Creation ----
  function createPanoramaCard(thumbnail, label, index) {
    const panoramaCard = document.createElement("div");
    panoramaCard.className = "pano-panorama-card";
    panoramaCard.setAttribute("data-label", label);
    panoramaCard.style.animationDelay = `${0.05 + index * 0.03}s`;
    
    panoramaCard.innerHTML = `
      <img src="${thumbnail.thumb}" alt="${label}" class="pano-panorama-image" loading="lazy">
      <div class="pano-card-overlay"></div>
      <div class="pano-card-content">
        <h3 class="pano-panorama-label">${label}</h3>
      </div>
      <div class="pano-card-badge">
        ${icons.panorama}
        Panorama
      </div>
    `;

    // Add panorama card interaction
    panoramaCard.addEventListener("click", function() {
      createRippleEffect(this);
      
      // Panorama selection logic
      if (typeof window.tour !== "undefined" && typeof window.tour.setMediaByName === "function") {
        window.tour.setMediaByName(label);
      } else {
        console.log("Panorama selected:", label);
      }
    });

    return panoramaCard;
  }

  // ---- Search Functionality ----
  function setupSearch(panoramas) {
    const searchInput = sidebar.querySelector('.pano-search-input');
    const contentArea = document.getElementById('pano-content-area');
    
    searchInput.addEventListener('input', function(e) {
      const searchTerm = e.target.value.toLowerCase().trim();
      const filteredPanoramas = panoramas.filter(pano => 
        pano.label.toLowerCase().includes(searchTerm)
      );
      
      renderPanoramaGrid(filteredPanoramas, contentArea);
    });
  }

  // ---- Render Panorama Grid ----
  function renderPanoramaGrid(panoramas, container) {
    if (panoramas.length === 0) {
      container.innerHTML = `
        <div class="pano-empty-state">
          No panoramas found matching your search
        </div>
      `;
      return;
    }

    const grid = document.createElement('div');
    grid.className = 'pano-grid';
    
    panoramas.forEach((panorama, index) => {
      const card = createPanoramaCard(panorama, panorama.label, index);
      grid.appendChild(card);
    });
    
    container.innerHTML = '';
    container.appendChild(grid);
  }

  // ---- Loading State ----
  function showLoading() {
    const contentArea = document.getElementById('pano-content-area');
    contentArea.innerHTML = `
      <div class="pano-loading-state">
        <div class="pano-loading-spinner"></div>
        <div>Loading Panoramas</div>
      </div>
    `;
  }

  // ---- Error State ----
  function showError(message) {
    const contentArea = document.getElementById('pano-content-area');
    contentArea.innerHTML = `
      <div class="pano-error-state">
        ${icons.error}
        ${message}
      </div>
    `;
  }

  // ---- Empty State ----
  function showEmptyState() {
    const contentArea = document.getElementById('pano-content-area');
    contentArea.innerHTML = `
      <div class="pano-empty-state">
        No panoramas available
      </div>
    `;
  }

  // ---- Data Helpers ----
  async function getScriptCode() {
    try {
      const res = await fetch("./script_general.js");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.text();
    } catch (err) {
      console.error("script_general.js not found:", err);
      return null;
    }
  }

  // ---- FIXED: getLabelOrder function ----
  async function getLabelOrder() {
    try {
      const res = await fetch("./locale/en.txt");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const txt = await res.text();
      
      return txt
        .split("\n")
        .map((line) => {
          // Use the same regex pattern as the working version
          const match = line.match(/panorama_([A-Z0-9_]+)\.label\s*=\s*(.+)/);
          return match
            ? {
                id: match[1].trim(),
                label: match[2].trim().replace(/^"|"$/g, ""),
              }
            : null;
        })
        .filter(Boolean);
    } catch (err) {
      console.error("Failed to load en.txt:", err);
      // Fallback: Try alternative file paths
      return await getLabelOrderFallback();
    }
  }

  // ---- Fallback method for label extraction ----
  async function getLabelOrderFallback() {
    const fallbackPaths = [
      "./locale/en.txt",
      "./en.txt",
      "../locale/en.txt",
      "../en.txt"
    ];
    
    for (const path of fallbackPaths) {
      try {
        const res = await fetch(path);
        if (res.ok) {
          const txt = await res.text();
          return extractLabelsFromText(txt);
        }
      } catch (err) {
        console.log(`Failed to load from ${path}:`, err);
      }
    }
    
    // Last resort: try to extract from script_general.js
    try {
      const scriptCode = await getScriptCode();
      if (scriptCode) {
        return extractLabelsFromScript(scriptCode);
      }
    } catch (err) {
      console.error("Failed to extract labels from script:", err);
    }
    
    return [];
  }

  // ---- Extract labels from text content ----
  function extractLabelsFromText(txt) {
    const labels = [];
    const lines = txt.split("\n");
    
    for (const line of lines) {
      // Multiple pattern matching for different label formats
      const patterns = [
        /panorama_([A-Z0-9_]+)\.label\s*=\s*(.+)/,
        /"panorama_([A-Z0-9_]+)\.label"\s*:\s*"(.+)"/,
        /([A-Z0-9_]+)\s*=\s*(.+)/
      ];
      
      for (const pattern of patterns) {
        const match = line.match(pattern);
        if (match) {
          labels.push({
            id: match[1].trim(),
            label: match[2].trim().replace(/^"|"$/g, "")
          });
          break;
        }
      }
    }
    
    return labels;
  }

  // ---- Extract labels from script content ----
  function extractLabelsFromScript(scriptCode) {
    const labels = [];
    const panoramaRegex = /panorama_[A-Z0-9_]+\.label\s*=\s*"[^"]+"/g;
    const matches = scriptCode.match(panoramaRegex);
    
    if (matches) {
      matches.forEach(match => {
        const labelMatch = match.match(/panorama_([A-Z0-9_]+)\.label\s*=\s*"([^"]+)"/);
        if (labelMatch) {
          labels.push({
            id: labelMatch[1],
            label: labelMatch[2]
          });
        }
      });
    }
    
    return labels;
  }

  async function sendToAPI(scriptCode) {
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "text/plain" },
        body: scriptCode,
      });

      if (!res.ok) throw new Error(`API returned ${res.status}`);

      const result = await res.json();
      return result.thumbnails || [];
    } catch (err) {
      console.error("Failed to fetch thumbnails:", err);
      throw err;
    }
  }

  // ---- Enhanced Close Interaction ----
  sidebar.querySelector(".pano-close-btn").addEventListener("click", () => {
    sidebar.style.animation = "pano-sidebarSlideIn 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94) reverse both";

    setTimeout(() => {
      sidebar.remove();
    }, 400);
  });

  // ---- Initialize ----
  try {
    const [scriptCode, labelOrder] = await Promise.all([
      getScriptCode(),
      getLabelOrder(),
    ]);

    if (!scriptCode) {
      showError("Could not load script configuration");
      return;
    }

    console.log("Found labels:", labelOrder); // Debug log

    if (!labelOrder.length) {
      showError("No panorama labels found. Please check your en.txt file format.");
      return;
    }

    const thumbnails = await sendToAPI(scriptCode);
    
    const orderedPanoramas = labelOrder
      .map(({ id, label }) => {
        const match = thumbnails.find((t) => t.id.includes(id));
        return match ? { ...match, label } : null;
      })
      .filter(Boolean);

    if (!orderedPanoramas.length) {
      showEmptyState();
      return;
    }

    renderPanoramaGrid(orderedPanoramas, document.getElementById('pano-content-area'));
    setupSearch(orderedPanoramas);

  } catch (err) {
    console.error("Panorama sidebar error:", err);
    showError("Failed to load panoramas: " + err.message);
  }
})();