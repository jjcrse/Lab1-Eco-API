
async function fetchData(url, statusEl, onSuccess) {
    statusEl.innerHTML = `<p class="loading">Cargando...</p>`;
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Error HTTP: ${res.status}`);
      const data = await res.json();
      statusEl.innerHTML = "";
      onSuccess(data);
    } catch (error) {
      statusEl.innerHTML = `<p class="error">${error.message}</p>`;
    }
  }
  

  document.getElementById("anime-form").addEventListener("submit", e => {
    e.preventDefault();
  
    const name = document.getElementById("anime-search").value.trim();
    const type = document.getElementById("anime-type").value;
    const limit = document.getElementById("anime-limit").value || 5;
    const statusEl = document.getElementById("anime-status");
    const resultsEl = document.getElementById("anime-results");
    resultsEl.innerHTML = "";
  
    if (!name) {
      statusEl.innerHTML = `<p class="empty">Ingresa un nombre de anime</p>`;
      return;
    }
  
    const url = `https://api.jikan.moe/v4/anime?q=${encodeURIComponent(name)}&type=${type}&limit=${limit}`;
    fetchData(url, statusEl, data => {
      if (!data.data.length) {
        statusEl.innerHTML = `<p class="empty">No se encontraron resultados</p>`;
        return;
      }
      data.data.forEach(anime => {
        resultsEl.innerHTML += `
          <div class="card">
            <img src="${anime.images.jpg.image_url}" alt="${anime.title}">
            <h3>${anime.title}</h3>
            <p>Tipo: ${anime.type}</p>
          </div>
        `;
      });
    });
  });
  

  document.getElementById("load-agents").addEventListener("click", () => {
    const statusEl = document.getElementById("valorant-status");
    const resultsEl = document.getElementById("valorant-results");
    resultsEl.innerHTML = "";
  
    const url = "https://valorant-api.com/v1/agents?isPlayableCharacter=true";
    fetchData(url, statusEl, data => {
      const shuffled = data.data
        .sort(() => 0.5 - Math.random()) 
        .slice(0, 5);
  
      shuffled.forEach(agent => {
        resultsEl.innerHTML += `
          <div class="card">
            <img src="${agent.displayIcon}" alt="${agent.displayName}">
            <h3>${agent.displayName}</h3>
          </div>
        `;
      });
    });
  });
  

  document.getElementById("load-cat-fact").addEventListener("click", () => {
    const statusEl = document.getElementById("cat-status");
    const resultsEl = document.getElementById("cat-result");
    resultsEl.innerHTML = "";
  
    const url = "https://catfact.ninja/fact";
    fetchData(url, statusEl, data => {
      resultsEl.innerHTML = `
        <div class="card">
          <p>${data.fact}</p>
        </div>
      `;
    });
  });
  

  document.getElementById("pokemon-form").addEventListener("submit", e => {
    e.preventDefault();
  
    const name = document.getElementById("pokemon-name").value.trim().toLowerCase();
    const statusEl = document.getElementById("pokemon-status");
    const resultsEl = document.getElementById("pokemon-result");
    resultsEl.innerHTML = "";
  
    if (!name) {
      statusEl.innerHTML = `<p class="empty">Ingresa un nombre de Pokémon</p>`;
      return;
    }
  
    const url = `https://pokeapi.co/api/v2/pokemon/${name}`;
    fetchData(url, statusEl, data => {
      resultsEl.innerHTML = `
        <div class="card">
          <img src="${data.sprites.front_default}" alt="${data.name}">
          <h3>${data.name.toUpperCase()}</h3>
          <p>Altura: ${data.height / 10} m</p>
          <p>Peso: ${data.weight / 10} kg</p>
          <p>Tipo(s): ${data.types.map(t => t.type.name).join(", ")}</p>
        </div>
      `;
    });
  });
  