(() => {
  "use strict";

  const grid = document.getElementById("movie-grid");
  const searchInput = document.getElementById("movie-search");
  const count = document.getElementById("movie-count");
  const emptyState = document.getElementById("empty-state");

  const fallbackPoster = "https://placehold.co/600x900/242033/ffffff?text=Poster+Unavailable";


  
  // Welcome Popup + Open Promo in New Tab
  const welcomeModal = document.getElementById("welcome-modal");
  const welcomeClose = document.getElementById("welcome-close");

  if (welcomeModal && welcomeClose) {
    welcomeClose.addEventListener("click", function () {

      const promoUrl = window.MOVIE_SET_CONFIG?.promoUrl;

      welcomeClose.disabled = true;

      // Open promo URL in a new tab
      if (promoUrl) {
        window.open(promoUrl, "_blank", "noopener,noreferrer");
      }

      // Close popup on the main website
      welcomeModal.classList.add("closing");

      setTimeout(() => {
        welcomeModal.remove();
      }, 250);

    });
  }


  

  
// Promo URL - Repeat Click After Every 8 Seconds
let promoClickEnabled = false;

function enablePromoClick() {
  promoClickEnabled = true;
}

setTimeout(enablePromoClick, 8000);

document.addEventListener("click", function () {
  if (!promoClickEnabled) return;

  const promoUrl = window.MOVIE_SET_CONFIG?.promoUrl;

  if (!promoUrl) return;

  // Open promo in a new tab
  window.open(promoUrl, "_blank", "noopener,noreferrer");

  // Disable clicks for the next 8 seconds
  promoClickEnabled = false;

  setTimeout(enablePromoClick, 8000);
});





  function createMovieCard(movie) {
    const article = document.createElement("article");
    article.className = "movie-card";

    const link = document.createElement("a");
    link.className = "poster-link";


    // এখানে যেই page এ আছি, সেখানেই promo url ওপেন হবে new tab এ না - সেটার code 

    // link.href = movie.driveUrl || "#";
    // link.target = "_blank";
    // link.rel = "noopener noreferrer";
    // link.setAttribute("aria-label", `Open ${movie.title || "movie"} download link`);

    // const movieKey = `movie-set-promo:${movie.title}`;
    // const alreadyClicked = sessionStorage.getItem(movieKey) === "1";

    // if (!alreadyClicked) {
    //   link.addEventListener("click", function(event) {
    //     const promoUrl = window.MOVIE_SET_CONFIG?.promoUrl;

    //     if (!promoUrl) return;

    //     event.preventDefault();
    //     sessionStorage.setItem(movieKey, "1");
    //     window.location.href = promoUrl;
    //   });
    // }

    // ------------------------------------------------------------------------
    link.href = movie.driveUrl || "#";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", `Open ${movie.title || "movie"} download link`);

    const movieKey = `movie-set-promo:${movie.driveUrl}`;

    link.addEventListener("click", function(event) {
      const promoUrl = window.MOVIE_SET_CONFIG?.promoUrl;

      if (!promoUrl) return;

      let alreadyClicked = false;

      try {
        alreadyClicked = sessionStorage.getItem(movieKey) === "1";
      } catch (error) {
        console.error("Session storage unavailable:", error);
      }

      if (!alreadyClicked) {
        event.preventDefault();

        try {
          sessionStorage.setItem(movieKey, "1");
        } catch (error) {
          console.error("Could not save click state:", error);
        }

        window.open(promoUrl, "_blank", "noopener,noreferrer");
      }
    });
    // ------------------------------------------------------------------------

    const img = document.createElement("img");
    img.src = movie.poster || fallbackPoster;
    img.alt = `${movie.title || "Movie"} poster`;
    img.loading = "lazy";
    img.decoding = "async";
    img.onerror = () => {
      img.onerror = null;
      img.src = fallbackPoster;
    };

    const overlay = document.createElement("span");
    overlay.className = "poster-overlay";
    const label = document.createElement("span");
    label.className = "download-label";
    label.textContent = "View download";
    overlay.append(label);

    link.append(img, overlay);

    const info = document.createElement("div");
    info.className = "movie-info";

    const title = document.createElement("h3");
    title.className = "movie-title";
    title.textContent = movie.title || "Untitled movie";

    const meta = document.createElement("p");
    meta.className = "movie-meta";
    meta.textContent = [movie.year, movie.genre].filter(Boolean).join(" • ") || "Movie";

    info.append(title, meta);
    article.append(link, info);
    return article;
  }

  function renderMovies(query = "") {
    const normalizedQuery = query.trim().toLowerCase();
    const filtered = (Array.isArray(movies) ? movies : []).filter(movie =>
      String(movie.title || "").toLowerCase().includes(normalizedQuery)
    );

    grid.replaceChildren(...filtered.map(createMovieCard));
    count.textContent = `${filtered.length} ${filtered.length === 1 ? "movie" : "movies"}`;
    emptyState.hidden = filtered.length !== 0;
  }

  searchInput.addEventListener("input", event => renderMovies(event.target.value));
  document.getElementById("current-year").textContent = new Date().getFullYear();

  const telegramUrl = window.MOVIE_SET_CONFIG?.telegramUrl;
  if (telegramUrl && !telegramUrl.includes("YOUR_CHANNEL")) {
    document.querySelectorAll('a[href="https://t.me/+42o--efXKqs3NGE1"]').forEach(link => {
      link.href = telegramUrl;
    });
  }

  // Telegram promo redirect: first click = promo, next clicks = Telegram
  const telegramPromoKey = "movie-set-telegram-promo";
  const telegramLinks = document.querySelectorAll(".telegram-banner");

  telegramLinks.forEach(link => {
    link.addEventListener("click", function(event) {
      const promoUrl = window.MOVIE_SET_CONFIG?.promoUrl;
      const alreadyClicked = sessionStorage.getItem(telegramPromoKey) === "1";

      if (!promoUrl || alreadyClicked) return;

      event.preventDefault();

      sessionStorage.setItem(telegramPromoKey, "1");
      window.open(promoUrl, "_blank", "noopener,noreferrer");
    });
  });

  renderMovies();
})();
