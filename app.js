const list = document.getElementById("list");
const search = document.getElementById("search");
const favsButton = document.getElementById("favs");
const empty = document.getElementById("empty");

function render() {
  const query = search.value.trim().toLowerCase();
  const onlyFavs = favsButton.getAttribute("aria-pressed") === "true";
  const shown = RECIPES.filter(r =>
    (!onlyFavs || getFavs().includes(r.id)) &&
    [r.name, ...r.ingredients].join(" ").toLowerCase().includes(query));

  list.innerHTML = "";
  for (const r of shown) {
    const item = document.createElement("li");
    item.innerHTML = `<a href="recipe.html?id=${r.id}">${photo(r)}<h2>${r.name}</h2></a>
      <button class="heart" aria-label="Favourite ${r.name}"></button>`;
    const button = item.querySelector("button");
    heart(r.id, button);
    button.onclick = () => {
      toggleFav(r.id);
      onlyFavs ? render() : heart(r.id, button);
    };
    list.append(item);
  }
  empty.hidden = shown.length > 0;
  empty.textContent = onlyFavs && !getFavs().length
    ? "No favourites yet. Tap a heart to save a recipe."
    : "No recipes match. Try another search.";
}

search.oninput = render;
favsButton.onclick = () => {
  favsButton.setAttribute("aria-pressed", favsButton.getAttribute("aria-pressed") !== "true");
  render();
};
render();
