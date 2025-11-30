// Murrotal player script
document.addEventListener("DOMContentLoaded", function () {
  (function () {
    "use strict";
    const playlist = [
      {
        title: "Al-Fatihah",
        author: "Muhammad Thaha",
        src: "assets/sound/Q.S Al-Fatihah (Muhammad Taha Al Junaid).mp3",
        img: "assets/images/Muhammad Thaha.jpeg",
      },
      {
        title: "Q.S Ghafir 1-58",
        author: "Salman Al Utaybi",
        src: "assets/sound/Q.S Ghafir 1-58 (Salman Al Utaybi).mp3",
        img: "assets/images/Salman al utaybi.jpeg",
      },
      {
        title: "Q.S Furqan 61-77",
        author: "Ibrahim Idris",
        src: "assets/sound/Q.S Furqan 61 - 77 (Ibrahim Idris).mp3",
        img: "assets/images/Ibrahim idris.jpeg",
      },
      {
        title: "Q.S An Najm",
        author: "Salah Musally",
        src: "assets/sound/Q.S An Najm (Salah Musally).mp3",
        img: "assets/images/Salah Musally.jpeg",
      },
      {
        title: "Q.S Al-Araf 40-47",
        author: "Ziyad Patel",
        src: "assets/sound/Q.S Al-Araf 40-47 (Ziyad Patel).mp3",
        img: "assets/images/Ziyad Patel.jpeg",
      },
      {
        title: "Q.S Fushshilat 30-36",
        author: "Idris Al Hasyimi",
        src: "assets/sound/Q.S Fushshilat 30-36 (Idris Al Hasyimi).mp3",
        img: "assets/images/Idris Al Hasyimi.jpg",
      },
    ];

    let currentIndex = 0;
    let isPlaying = false;
    let isShuffle = false;
    let isRepeat = false;

    const audio = new Audio();
    audio.preload = "metadata";

    // Scope to a root element so the script works both embedded and on a standalone page
    const root =
      document.getElementById("murrotal") ||
      document.querySelector("section.murrotal");
    if (!root) {
      console.warn("[murrotal] root not found — skipping initialization");
      return;
    }

    // DOM (scoped inside root)
    const trackThumb = root.querySelector("#track-thumb");
    const trackTitle = root.querySelector("#track-title");
    const trackAuthor = root.querySelector("#track-author");
    const btnPlay = root.querySelector("#btn-play");
    const btnNext = root.querySelector("#btn-next");
    const btnPrev = root.querySelector("#btn-prev");
    const btnShuffle = root.querySelector("#btn-shuffle");
    const btnRepeat = root.querySelector("#btn-repeat");
    const volume = root.querySelector("#volume");
    const progressBar = root.querySelector("#progress-bar");
    const progressTrack = root.querySelector("#progress-track");
    const currentTimeEl = root.querySelector("#current-time");
    const durationEl = root.querySelector("#duration");
    const playlistEl = root.querySelector("#playlist");

    if (!playlistEl) {
      console.warn(
        "[murrotal] playlist element not found inside root — aborting"
      );
      return;
    }

    function formatTime(sec) {
      if (isNaN(sec) || sec === Infinity) return "0:00";
      const m = Math.floor(sec / 60);
      const s = Math.floor(sec % 60)
        .toString()
        .padStart(2, "0");
      return `${m}:${s}`;
    }

    function loadTrack(index) {
      const t = playlist[index];
      currentIndex = index;
      audio.src = t.src;
      audio.load();
      trackThumb.src = t.img || "assets/images/profile.png";
      // update buat text sama animate css
      if (trackTitle) {
        trackTitle.textContent = t.title;
        trackTitle.classList.remove("animate-text");
        // trigger reflow untuk restart animasi
        void trackTitle.offsetWidth;
        trackTitle.classList.add("animate-text");
      }
      if (trackAuthor) {
        trackAuthor.textContent = t.author;
        trackAuthor.classList.remove("animate-text");
        void trackAuthor.offsetWidth;
        trackAuthor.classList.add("animate-text");
      }
      updateActiveInPlaylist();
    }

    function play() {
      audio
        .play()
        .then(() => {
          isPlaying = true;
          btnPlay.classList.add("playing");
          btnPlay.innerHTML = '<i class="ri-pause-line"></i>';
        })
        .catch(() => {});
    }

    function pause() {
      audio.pause();
      isPlaying = false;
      btnPlay.classList.remove("playing");
      btnPlay.innerHTML = '<i class="ri-play-line"></i>';
    }

    // Attach control listeners if elements exist
    if (btnPlay) {
      btnPlay.addEventListener("click", () => {
        if (!audio.src) loadTrack(currentIndex);
        isPlaying ? pause() : play();
      });
    }

    if (btnNext) btnNext.addEventListener("click", nextTrack);
    if (btnPrev) btnPrev.addEventListener("click", prevTrack);

    if (btnShuffle) {
      btnShuffle.addEventListener("click", () => {
        isShuffle = !isShuffle;
        btnShuffle.classList.toggle("active", isShuffle);
      });
    }

    if (btnRepeat) {
      btnRepeat.addEventListener("click", () => {
        isRepeat = !isRepeat;
        btnRepeat.classList.toggle("active", isRepeat);
      });
    }

    if (volume) {
      volume.addEventListener("input", (e) => {
        audio.volume = parseFloat(e.target.value);
      });
    }

    audio.addEventListener("timeupdate", () => {
      const p = (audio.currentTime / (audio.duration || 1)) * 100;
      if (progressBar) progressBar.style.width = p + "%";
      if (currentTimeEl)
        currentTimeEl.textContent = formatTime(audio.currentTime);
      if (durationEl) durationEl.textContent = formatTime(audio.duration);
    });

    audio.addEventListener("loadedmetadata", () => {
      if (durationEl) durationEl.textContent = formatTime(audio.duration);
    });

    audio.addEventListener("ended", () => {
      if (isRepeat) {
        audio.currentTime = 0;
        play();
        return;
      }
      nextTrack();
    });

    if (progressTrack) {
      progressTrack.addEventListener("click", (e) => {
        const rect = progressTrack.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const pct = x / rect.width;
        audio.currentTime = pct * audio.duration;
      });
    }

    function nextTrack() {
      if (isShuffle) {
        currentIndex = Math.floor(Math.random() * playlist.length);
      } else {
        currentIndex = (currentIndex + 1) % playlist.length;
      }
      loadTrack(currentIndex);
      if (isPlaying) play();
    }

    function prevTrack() {
      if (audio.currentTime > 3) {
        audio.currentTime = 0;
        return;
      }
      currentIndex = (currentIndex - 1 + playlist.length) % playlist.length;
      loadTrack(currentIndex);
      if (isPlaying) play();
    }

    function renderPlaylist() {
      playlistEl.innerHTML = "";
      playlist.forEach((t, i) => {
        const li = document.createElement("li");
        li.className = "playlist-item";
        li.dataset.index = i;

        const img = document.createElement("img");
        img.className = "pl-thumb";
        img.src = t.img || "assets/images/profile.png";

        const meta = document.createElement("div");
        meta.className = "pl-meta";

        const title = document.createElement("span");
        title.className = "pl-title";
        title.textContent = t.title;

        const author = document.createElement("span");
        author.className = "pl-author";
        author.textContent = t.author;

        meta.appendChild(title);
        meta.appendChild(author);

        li.appendChild(img);
        li.appendChild(meta);

        li.addEventListener("click", () => {
          const idx = parseInt(li.dataset.index, 10);
          loadTrack(idx);
          play();
        });

        playlistEl.appendChild(li);
      });
      updateActiveInPlaylist();
    }

    function updateActiveInPlaylist() {
      const items = playlistEl.querySelectorAll("li");
      items.forEach((it) => it.classList.remove("active"));
      const active = playlistEl.querySelector(
        `li[data-index='${currentIndex}']`
      );
      if (active) active.classList.add("active");
    }

    // initialize
    renderPlaylist();
    loadTrack(0);
    if (volume) audio.volume = parseFloat(volume.value);
    // expose for debugging
    window._murrotal = { playlist, loadTrack };

    // animate section header/title — apply stronger animation to the h2.title
    // find the h2 inside the .title wrapper so the wrapper keeps its centering
    const sectionH2 = root.querySelector(".title h2");
    if (sectionH2) {
      sectionH2.classList.remove("animate-text-strong");
      void sectionH2.offsetWidth; // restart animation
      sectionH2.classList.add("animate-text-strong");
      // also add neon pulse after init to the span inside h2
      setTimeout(() => {
        const span = sectionH2.querySelector("span");
        if (span) span.classList.add("neon-pulse");
      }, 900);
      // animation applied to section title
    }

    // add small appear animation to playlist items
    const items = playlistEl.querySelectorAll("li");
    items.forEach((el, i) => {
      el.classList.add("playlist-entry-appear");
      el.style.animationDelay = `${i * 40}ms`;
    });
  })();
});
