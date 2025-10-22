// Montfort Matriculation Logo Component
const montfortLogo = (function () {
  // Create styles
  const style = document.createElement("style");
  style.textContent = `
        .montfort-logo-container {
            position: fixed;
            top: 24px;
            left: 24px;
            z-index: 10000;
        }
        
        .logo-card {
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            width: 140px;
            height: 140px;
            border-radius: 20px;
            position: relative;
            overflow: hidden;
            transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            animation: gentle-float 6s ease-in-out infinite;
            padding: 15px;
            box-sizing: border-box;
        }
        
        /* Glassmorphism Backdrop */
        .logo-card::before {
            content: '';
            position: absolute;
            inset: 0;
            background: rgba(255, 255, 255, 0.70);
            backdrop-filter: blur(20px) saturate(180%);
            -webkit-backdrop-filter: blur(20px) saturate(180%);
            pointer-events: all;
            border-radius: 20px;
            border: 1px solid rgba(255, 255, 255, 0.3);
            box-shadow: 
                0 8px 32px rgba(0, 0, 0, 0.1),
                0 4px 12px rgba(0, 0, 0, 0.08),
                inset 0 1px 0 rgba(255, 255, 255, 0.4),
                inset 0 -1px 0 rgba(255, 255, 255, 0.2);
        }
        
        /* Shine Effect Layer */
        .logo-card::after {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 50%;
            height: 100%;
            background: linear-gradient(
                to right,
                transparent,
                rgba(255, 255, 255, 0.4),
                transparent
            );
            transform: skewX(-20deg);
            transition: left 0.75s ease-in-out;
            border-radius: 20px;
            pointer-events: none;
        }
        
        /* Subtle gradient overlay */
        .logo-card .overlay {
            position: absolute;
            inset: 0;
            background: linear-gradient(
                135deg,
                rgba(255, 255, 255, 0.1) 0%,
                rgba(255, 255, 255, 0.05) 50%,
                rgba(255, 255, 255, 0.1) 100%
            );
            border-radius: 20px;
            pointer-events: none;
            z-index: 1;
        }
        
        .logo-image {
            width: 60px;
            height: 60px;
            object-fit: contain;
            filter: brightness(1.05) contrast(1.1) saturate(1.1);
            transition: all 0.4s ease;
            position: relative;
            z-index: 2;
            margin-bottom: 8px;
        }
        
        /* School Name Styling */
        .school-name {
            font-family: 'Satoshi', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            font-weight: 700;
            font-size: 11px;
            color: #2c3e50;
            text-align: center;
            letter-spacing: 0.02em;
            line-height: 1.2;
            position: relative;
            z-index: 2;
            transition: all 0.3s ease;
            text-transform: uppercase;
        }
        
        .school-name-main {
            display: block;
            font-size: 12px;
            font-weight: 800;
            margin-bottom: 2px;
        }
        
        .school-name-sub {
            display: block;
            font-size: 9px;
            font-weight: 600;
            opacity: 0.9;
        }
        
        /* Hover States */
        .logo-card:hover {
            transform: translateY(-2px) scale(1.02);
            animation-play-state: paused;
        }
        
        .logo-card:hover::before {
            background: rgba(255, 255, 255, 0.55);
            backdrop-filter: blur(25px) saturate(200%);
            -webkit-backdrop-filter: blur(25px) saturate(200%);
            box-shadow: 
                0 12px 40px rgba(0, 0, 0, 0.15),
                0 6px 20px rgba(0, 0, 0, 0.1),
                inset 0 1px 0 rgba(255, 255, 255, 0.5),
                inset 0 -1px 0 rgba(255, 255, 255, 0.25);
        }
        
        /* Shine effect on hover */
        .logo-card:hover::after {
            left: 100%;
        }
        
        .logo-card:hover .logo-image {
            transform: scale(1.08);
            filter: brightness(1.15) contrast(1.2) saturate(1.2);
        }
        
        .logo-card:hover .school-name {
            transform: translateY(-1px);
        }
        
        .logo-card:hover .school-name-main {
            letter-spacing: 0.03em;
        }
        
        /* Active State */
        .logo-card:active {
            transform: translateY(0px) scale(1);
            transition-duration: 0.1s;
        }
        
        .logo-card:active::before {
            background: rgba(255, 255, 255, 0.45);
            backdrop-filter: blur(18px) saturate(170%);
            -webkit-backdrop-filter: blur(18px) saturate(170%);
        }
        
        /* Animations */
        @keyframes gentle-float {
            0%, 100% {
                transform: translateY(0px);
            }
            50% {
                transform: translateY(-4px);
            }
        }
        
        /* Focus State for Accessibility */
        .logo-card:focus {
            outline: 2px solid rgba(255, 255, 255, 0.6);
            outline-offset: 2px;
        }
        
        /* Responsive Design */
        @media (max-width: 768px) {
            .montfort-logo-container {
                top: 20px;
                left: 20px;
            }
            
            .logo-card {
                width: 120px;
                height: 120px;
                border-radius: 18px;
                padding: 12px;
            }
            
            .logo-card::before {
                border-radius: 18px;
            }
            
            .logo-card::after {
                border-radius: 18px;
            }
            
            .logo-card .overlay {
                border-radius: 18px;
            }
            
            .logo-image {
                width: 50px;
                height: 50px;
                margin-bottom: 6px;
            }
            
            .school-name {
                font-size: 10px;
            }
            
            .school-name-main {
                font-size: 11px;
            }
            
            .school-name-sub {
                font-size: 8px;
            }
            
            @keyframes gentle-float {
                0%, 100% {
                    transform: translateY(0px);
                }
                50% {
                    transform: translateY(-3px);
                }
            }
        }
        
        @media (max-width: 480px) {
            .montfort-logo-container {
                top: 16px;
                left: 16px;
            }
            
            .logo-card {
                width: 100px;
                height: 100px;
                border-radius: 16px;
                padding: 10px;
            }
            
            .logo-card::before {
                border-radius: 16px;
                backdrop-filter: blur(16px) saturate(180%);
                -webkit-backdrop-filter: blur(16px) saturate(180%);
            }
            
            .logo-card::after {
                border-radius: 16px;
            }
            
            .logo-card .overlay {
                border-radius: 16px;
            }
            
            .logo-image {
                width: 40px;
                height: 40px;
                margin-bottom: 4px;
            }
            
            .school-name {
                font-size: 9px;
            }
            
            .school-name-main {
                font-size: 10px;
            }
            
            .school-name-sub {
                font-size: 7px;
            }
        }
        
        /* Reduced motion support */
        @media (prefers-reduced-motion: reduce) {
            .logo-card {
                animation: none;
            }
            
            .logo-card::after {
                transition: none;
                animation: none;
            }
            
            .logo-card:hover {
                transform: none;
            }
            
            .logo-card:hover::after {
                left: -100%;
            }
            
            .logo-card:hover .logo-image {
                transform: none;
            }
            
            .logo-card:hover .school-name {
                transform: none;
            }
        }
        
        /* Dark mode adjustments */
        @media (prefers-color-scheme: dark) {
            .logo-card::before {
                background: rgba(255, 255, 255, 0.25);
                border: 1px solid rgba(255, 255, 255, 0.2);
            }
            
            .logo-card:hover::before {
                background: rgba(255, 255, 255, 0.3);
            }
            
            .logo-card::after {
                background: linear-gradient(
                    to right,
                    transparent,
                    rgba(255, 255, 255, 0.3),
                    transparent
                );
            }
            
            .school-name {
                color: #ecf0f1;
            }
        }
    `;
  document.head.appendChild(style);

  // Create container
  const container = document.createElement("div");
  container.className = "montfort-logo-container";

  // Create logo card
  const logoCard = document.createElement("div");
  logoCard.className = "logo-card";
  logoCard.setAttribute("role", "img");
  logoCard.setAttribute("aria-label", "Montfort Matriculation School Logo");
  logoCard.tabIndex = 0; // Make it focusable for accessibility

  // Create overlay div
  const overlay = document.createElement("div");
  overlay.className = "overlay";

  // Create image
  const img = document.createElement("img");
  img.className = "logo-image";
  img.src = "./Asset 1.png";
  img.alt = "Montfort Logo";
  img.loading = "eager";

  // Create school name element
  const schoolName = document.createElement("div");
  schoolName.className = "school-name";
  
  const schoolNameMain = document.createElement("span");
  schoolNameMain.className = "school-name-main";
  schoolNameMain.textContent = "MONTFORT";
  
  const schoolNameSub = document.createElement("span");
  schoolNameSub.className = "school-name-sub";
  schoolNameSub.textContent = "MATRICULATION";

  // Build structure
  schoolName.appendChild(schoolNameMain);
  schoolName.appendChild(schoolNameSub);
  logoCard.appendChild(overlay);
  logoCard.appendChild(img);
  logoCard.appendChild(schoolName);
  container.appendChild(logoCard);
  document.body.appendChild(container);

  // Add error handling for image
  img.onerror = function () {
    console.warn("Montfort logo image failed to load");
    const fallbackText = document.createElement("div");
    fallbackText.style.cssText = `
            position: relative;
            z-index: 2;
            color: #333;
            font-weight: 600;
            font-size: 14px;
            text-align: center;
            font-family: 'Satoshi', sans-serif;
            margin-bottom: 8px;
        `;
    fallbackText.textContent = "MONTFORT";
    logoCard.insertBefore(fallbackText, schoolName);
  };
})();