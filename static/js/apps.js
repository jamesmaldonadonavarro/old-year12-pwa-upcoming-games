const list = document.getElementById("list");
const searchInput = document.getElementById("search");

async function loadGames(query = "") {
  const res = await fetch(`/api/game_info?q=${encodeURIComponent(query)}`);
  const game_info = await res.json();

  list.innerHTML = "";
  for (const m of game_info) {
    const li = document.createElement("li");
    li.textContent = `${m.title}, ${m.genre}, ${m.developer}, ${m.platform}, ${m.releaseDate}, ${m.retailPrice}, ${m.budgetEstimate}`; // textContent avoids XSS
    list.appendChild(li);
  }
}

// help

searchInput.addEventListener("input", () => loadGames(searchInput.value));
document.getElementById("searchBtn").addEventListener("click", async () => {
  const title = document.getElementById("title").value.trim();
  const genre = document.getElementById("genre").value.trim();
  const developer = document.getElementById("developer").value.trim();
  const platform = document.getElementById("platform").value.trim();
  const releaseDate = document.getElementById("releaseDate").value.trim();
  const retailPrice = document.getElementById("retailPrice").value.trim();
  const budgetEstimate = document.getElementById("budgetEstimate").value.trim();

  if (!title) return;
  await fetch("/api/game_info", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title,
      genre,
      developer,
      platform,
      releaseDate,
      retailPrice,
      budgetEstimate,
    }),
  });
  document.getElementById("title").value = "";
  document.getElementById("genre").value = "";
  document.getElementById("developer").value = "";
  document.getElementById("platform").value = "";
  document.getElementById("releaseDate").value = "";
  document.getElementById("retailPrice").value = "";
  document.getElementById("budgetEstimate").value = "";

  loadMovies(searchInput.value);
});
loadMovies();
