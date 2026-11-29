const list = document.getElementById("list");
const searchInput = document.getElementById("search");

async function loadGames(query = "") {
  const res = await fetch(`/api/games?q=${encodeURIComponent(query)}`);
  const games = await res.json();

  list.innerHTML = "";
  for (const m of games) {
    const li = document.createElement("li");
    li.textContent = `${m.title} (${m.year ?? "n/a"})`; // textContent avoids XSS
    list.appendChild(li);
  }
}
searchInput.addEventListener("input", () => loadMovies(searchInput.value));
document.getElementById("addBtn").addEventListener("click", async () => {
  const title = document.getElementById("title").value.trim();
  const year = Number(document.getElementById("year").value) || null;
  if (!title) return;
  await fetch("/api/movies", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, year }),
  });
  document.getElementById("title").value = "";
  document.getElementById("year").value = "";
  loadMovies(searchInput.value);
});
loadMovies();
