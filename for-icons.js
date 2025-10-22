// for-icons.js — Joy University Apps Menu (mounts hidden, controllable via CARDS_WIDGET API)
(() => {
  const ROOT_ID = "cards-widget-root";
  if (document.getElementById(ROOT_ID)) return; // guard

  // ---------- Config ----------
  const ICONS_BASE = "https://raw.githubusercontent.com/Ruthramsocialmedia/Icons/main/";
  const CLOSE_ICON = `${ICONS_BASE}close.svg`;

  const CFG = {
    items: [
      {
        label: "Call",
        href: "tel:+91 7026 422 288",
        target: "_blank",
        icon: "phone-call.svg",
      },
      {
        label: "Mail",
        href: "mailto:admission@joyuniversity.edu.in",
        target: "_blank",
        icon: "at.svg",
      },
      {
        label: "Website",
        href: "https://joyuniversity.edu.in/",
        target: "_blank",
        icon: "site-alt.svg",
      },
      { label: "GSV", href: "#", target: "_self", icon: "street-view.svg" },
      { label: "VR", href: "#", target: "_self", icon: "head-vr.svg" },
      {
        label: "Facebook",
        href: "https://www.facebook.com/JU.JoyUniversity",
        target: "_blank",
        icon: "facebook.svg",
      },
      {
        label: "Instagram",
        href: "https://www.instagram.com/ju.joyuniversity/",
        target: "_blank",
        icon: "instagram.svg",
      },
      {
        label: "Info",
        href: "https://joyuniversity.edu.in/About-Us",
        target: "_blank",
        icon: "information.svg",
      },
      {
        label: "Location",
        href: "https://maps.app.goo.gl/Q8qfyJvyj4B5dsfJ8",
        target: "_blank",
        icon: "marker.svg",
      },
      {
        label: "Youtube",
        href: "https://www.youtube.com/channel/UCwCoUuoAHUpZh2bHpWrYB_w",
        target: "_blank",
        icon: "youtube.svg",
      },
    ],
  };

  // ---------- Font (Satoshi) ----------
  const fontHref =
    "https://fonts.googleapis.com/css2?family=Satoshi:wght@300;400;500;600;700&display=swap";
  if (
    ![...document.querySelectorAll('link[rel="stylesheet"]')].some((l) =>
      l.href.includes(fontHref)
    )
  ) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = fontHref;
    document.head.appendChild(link);
  }

  // ---------- CSS (Modern Glassmorphism) ----------
  const css = `
#${ROOT_ID} * { margin:0; padding:0; box-sizing:border-box; }
#${ROOT_ID} {
  position: fixed;
  inset: 0;
  z-index: 2147483647;
  display: none;
  justify-content: center;
  align-items: center;
  font-family: "Satoshi", system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
  opacity: 0;
  transition: opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Glassmorphism Backdrop */
#${ROOT_ID}::before {
  content: '';
  position: absolute;
  inset: 0;
  background: rgba(255, 255, 255, 0.50);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  pointer-events: all;
}

#${ROOT_ID}.active {
  display: flex;
  opacity: 1;
}

#${ROOT_ID}.closing { 
  opacity: 0; 
}

#${ROOT_ID} .stage {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  width: min(1200px, 95vw);
  max-height: 90vh;
  padding: 40px 0;
}

/* Close Button - Modern Glass */
#${ROOT_ID} .close-btn {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 
    0 8px 32px rgba(0, 0, 0, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.6);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
}

#${ROOT_ID} .close-btn::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(159, 28, 32, 0.1), rgba(199, 90, 94, 0.05));
  opacity: 0;
  transition: opacity 0.3s ease;
}

#${ROOT_ID} .close-btn:hover {
  transform: scale(1.08) rotate(90deg);
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 
    0 12px 40px rgba(159, 28, 32, 0.15),
    inset 0 1px 0 rgba(255, 255, 255, 0.8);
}

#${ROOT_ID} .close-btn:hover::before {
  opacity: 1;
}

#${ROOT_ID} .close-btn img {
  width: 20px;
  height: 20px;
  object-fit: contain;
  transition: transform 0.3s ease;
  filter: brightness(0.7);
}

#${ROOT_ID} .close-btn:hover img {
  transform: scale(1.1);
  filter: brightness(1);
}

/* Cards Container */
#${ROOT_ID} .container {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 24px;
  width: 100%;
  padding: 20px;
}

/* Modern Glass Cards */
#${ROOT_ID} .card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  width: 120px;
  height: 120px;
  padding: 16px;
  text-decoration: none;
  border-radius: 20px;
  position: relative;
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  
  /* Glassmorphism Base */
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(15px);
  -webkit-backdrop-filter: blur(15px);
  border: 1px solid rgba(255, 255, 255, 0.4);
  box-shadow: 
    0 8px 32px rgba(0, 0, 0, 0.08),
    inset 0 1px 0 rgba(255, 255, 255, 0.6),
    inset 0 -1px 0 rgba(0, 0, 0, 0.05);
}

/* Animated Gradient Border */
#${ROOT_ID} .card::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 20px;
  padding: 2px;
  background: linear-gradient(
    135deg,
    rgba(159, 28, 32, 0.3),
    rgba(199, 90, 94, 0.1),
    rgba(159, 28, 32, 0.3)
  );
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: xor;
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  opacity: 0;
  transition: opacity 0.4s ease;
}

#${ROOT_ID} .card:hover::before {
  opacity: 1;
  animation: shimmer 2s ease-in-out infinite;
}

@keyframes shimmer {
  0%, 100% { opacity: 0.7; }
  50% { opacity: 1; }
}

#${ROOT_ID} .card:hover {
  transform: translateY(-8px) scale(1.05);
  background: rgba(255, 255, 255, 0.85);
  box-shadow: 
    0 20px 40px rgba(159, 28, 32, 0.15),
    inset 0 1px 0 rgba(255, 255, 255, 0.8),
    inset 0 -1px 0 rgba(0, 0, 0, 0.05);
}

#${ROOT_ID} .card img {
  width: 36px;
  height: 36px;
  object-fit: contain;
  transition: all 0.3s ease;
  filter: brightness(0.8);
}

#${ROOT_ID} .card:hover img {
  transform: scale(1.15);
  filter: brightness(1) drop-shadow(0 2px 4px rgba(159, 28, 32, 0.2));
}

#${ROOT_ID} .card h2 {
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.3px;
  color: #333;
  margin: 0;
  text-align: center;
  transition: all 0.3s ease;
  background: linear-gradient(135deg, #9F1C20, #c75a5e);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

#${ROOT_ID} .card:hover h2 {
  font-weight: 700;
  letter-spacing: 0.5px;
}

/* Staggered Animation for Cards */
#${ROOT_ID}.active .card {
  animation: cardSlideUp 0.6s cubic-bezier(0.4, 0, 0.2, 1) both;
}

#${ROOT_ID}.active .card:nth-child(1) { animation-delay: 0.05s; }
#${ROOT_ID}.active .card:nth-child(2) { animation-delay: 0.1s; }
#${ROOT_ID}.active .card:nth-child(3) { animation-delay: 0.15s; }
#${ROOT_ID}.active .card:nth-child(4) { animation-delay: 0.2s; }
#${ROOT_ID}.active .card:nth-child(5) { animation-delay: 0.25s; }
#${ROOT_ID}.active .card:nth-child(6) { animation-delay: 0.3s; }
#${ROOT_ID}.active .card:nth-child(7) { animation-delay: 0.35s; }
#${ROOT_ID}.active .card:nth-child(8) { animation-delay: 0.4s; }
#${ROOT_ID}.active .card:nth-child(9) { animation-delay: 0.45s; }
#${ROOT_ID}.active .card:nth-child(10) { animation-delay: 0.5s; }
#${ROOT_ID}.active .card:nth-child(11) { animation-delay: 0.55s; }

@keyframes cardSlideUp {
  from {
    opacity: 0;
    transform: translateY(30px) scale(0.9);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

/* Responsive Design */
@media (max-width: 768px) {
  #${ROOT_ID} .stage {
    gap: 20px;
    padding: 30px 0;
  }
  
  #${ROOT_ID} .container {
    gap: 16px;
    padding: 15px;
  }
  
  #${ROOT_ID} .card {
    width: 100px;
    height: 100px;
    gap: 8px;
  }
  
  #${ROOT_ID} .card img {
    width: 28px;
    height: 28px;
  }
  
  #${ROOT_ID} .card h2 {
    font-size: 12px;
  }
  
  #${ROOT_ID} .close-btn {
    width: 44px;
    height: 44px;
  }
}

@media (max-width: 480px) {
  #${ROOT_ID} .container {
    gap: 12px;
  }
  
  #${ROOT_ID} .card {
    width: 85px;
    height: 85px;
  }
  
  #${ROOT_ID} .card img {
    width: 24px;
    height: 24px;
  }
  
  #${ROOT_ID} .card h2 {
    font-size: 11px;
  }
}
  `.trim();

  const styleEl = document.createElement("style");
  styleEl.textContent = css;
  document.head.appendChild(styleEl);

  // ---------- HTML ----------
  const root = document.createElement("div");
  root.id = ROOT_ID;
  root.innerHTML = `
    <div class="stage" role="dialog" aria-label="Quick Links">
      <button class="close-btn" aria-label="Close menu">
        <img src="${CLOSE_ICON}" alt="Close">
      </button>
      <div class="container"></div>
    </div>
  `;
  document.body.appendChild(root);

  // ---------- Build Cards ----------
  const container = root.querySelector(".container");
  function makeCard(item) {
    const a = document.createElement("a");
    a.className = "card";
    a.href = item.href || "#";
    if (item.target) a.target = item.target;
    a.setAttribute("aria-label", item.label);

    const img = document.createElement("img");
    img.alt = item.label;
    img.src = `${ICONS_BASE}/${item.icon}`;

    const h2 = document.createElement("h2");
    h2.textContent = item.label;

    a.appendChild(img);
    a.appendChild(h2);
    return a;
  }
  (CFG.items || []).forEach((it) => container.appendChild(makeCard(it)));

  // ---------- Open/Close callbacks ----------
  const openCbs = new Set();
  const closeCbs = new Set();
  function emit(name) {
    window.dispatchEvent(new CustomEvent(`CARDS_WIDGET:${name}`));
    const set = name === "opened" ? openCbs : closeCbs;
    set.forEach((cb) => {
      try {
        cb();
      } catch {}
    });
  }

  // ---------- API ----------
  function show() {
    if (root.classList.contains("active")) return;
    root.classList.remove("closing");
    root.classList.add("active");
    emit("opened");
  }
  function hide() {
    if (!root.classList.contains("active")) return;
    root.classList.add("closing");
    setTimeout(() => {
      root.classList.remove("active");
      root.classList.remove("closing");
      emit("closed");
    }, 300);
  }
  function toggle() {
    (root.classList.contains("active") ? hide : show)();
  }
  function destroy() {
    if (root.classList.contains("active")) emit("closed");
    try {
      styleEl.remove();
    } catch {}
    try {
      root.remove();
    } catch {}
    delete window.CARDS_WIDGET;
  }
  function onOpen(cb) {
    if (typeof cb === "function") openCbs.add(cb);
    return () => openCbs.delete(cb);
  }
  function onClose(cb) {
    if (typeof cb === "function") closeCbs.add(cb);
    return () => closeCbs.delete(cb);
  }

  window.CARDS_WIDGET = { show, hide, toggle, destroy, onOpen, onClose };

  // ---------- Interactions ----------
  root.querySelector(".close-btn").addEventListener("click", hide);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") hide();
  });
})();