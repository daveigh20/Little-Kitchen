const box = document.getElementById("recipe");
const id = new URLSearchParams(location.search).get("id");
const r = RECIPES.find(x => x.id === id);

if (!r) {
  box.innerHTML = "<h1>Recipe not found</h1><p>Pick one from the home page.</p>";
} else {
  document.title = `${r.name} | Mommy’s Kitchen`;
  box.innerHTML = `${photo(r)}
    <div class="title"><h1>${r.name}</h1><button class="heart" aria-label="Favourite"></button></div>
    <p>Serves ${r.serves}</p>
    <h2>Ingredients</h2>
    <ul class="ingredients">${r.ingredients.map(i => `<li><label><input type="checkbox"> ${i}</label></li>`).join("")}</ul>
    <h2>Steps</h2>
    <ol class="steps">${r.steps.map(s => `<li>${s}</li>`).join("")}</ol>`;
  const button = box.querySelector("button");
  heart(r.id, button);
  button.onclick = () => { toggleFav(r.id); heart(r.id, button); };
}
