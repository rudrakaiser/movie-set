(() => {
  "use strict";

  const grid = document.getElementById("movie-grid");
  const searchInput = document.getElementById("movie-search");
  const count = document.getElementById("movie-count");
  const emptyState = document.getElementById("empty-state");

  const fallbackPoster = "https://placehold.co/600x900/242033/ffffff?text=Poster+Unavailable";

  function createMovieCard(movie) {
    const article = document.createElement("article");
    article.className = "movie-card";

    const link = document.createElement("a");
    link.className = "poster-link";
    link.href = movie.driveUrl || "#";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", `Open ${movie.title || "movie"} download link`);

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
    document.querySelectorAll('a[href="https://t.me/YOUR_CHANNEL"]').forEach(link => {
      link.href = telegramUrl;
    });
  }

  renderMovies();
})();
