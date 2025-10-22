(async function () {
  // ---- Guard: avoid double-injection ----
  const MUSIC_ID = "bgMusic";
  if (document.getElementById(MUSIC_ID)) return;

  // ---- Create <audio> element ----
  const audioEl = document.createElement("audio");
  audioEl.id = MUSIC_ID;
  audioEl.loop = true;
  audioEl.autoplay = true;

  // Source
  const source = document.createElement("source");
  source.src = "chillout-7-1350.mp3";  // put file in same folder as index.html
  source.type = "audio/mpeg";
  audioEl.appendChild(source);

  // Fallback text
  audioEl.appendChild(
    document.createTextNode("Your browser does not support the audio element.")
  );

  // Inject into DOM
  document.body.appendChild(audioEl);

  // ---- Autoplay policy: browsers block until user interaction ----
  try {
    await audioEl.play();
    console.log("Background music started automatically 🎵");
  } catch (err) {
    console.warn("Autoplay blocked, waiting for user interaction:", err);

    // Resume on first click/tap/keypress
    const resume = async () => {
      try {
        await audioEl.play();
        console.log("Background music resumed after user gesture 🎶");
        document.removeEventListener("click", resume);
        document.removeEventListener("keydown", resume);
      } catch (e) {
        console.error("Music play failed:", e);
      }
    };
    document.addEventListener("click", resume);
    document.addEventListener("keydown", resume);
  }
})();
