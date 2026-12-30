const RECIPES = [
  { id: "chicken-alfredo", name: "Chicken Alfredo Pasta", serves: 4, ingredients: [
    "400 g fettuccine", "2 chicken breasts", "2 tbsp butter", "3 garlic cloves, minced",
    "2 cups heavy cream", "1 cup grated Parmesan", "1 tbsp olive oil", "Salt and pepper", "Parsley, chopped"] },
  { id: "omelette", name: "Omelette", serves: 1, ingredients: [
    "3 eggs", "1/4 cup shredded cheese", "2 tbsp diced bell pepper", "6 leaves baby spinach", "Salt and pepper"] },
  { id: "lasagna", name: "Lasagna", serves: 8, ingredients: [
    "12 lasagna sheets", "500 g ground beef", "1 onion, diced", "3 garlic cloves, minced",
    "700 ml tomato pasta sauce", "2 cups ricotta", "1 egg", "3 cups shredded mozzarella",
    "1/2 cup grated Parmesan", "2 tsp Italian seasoning", "Salt and pepper"] },
  { id: "red-velvet-cake", name: "Red Velvet Cake", serves: 12, ingredients: [
    "2 1/2 cups flour", "1 1/2 cups sugar", "1 tbsp cocoa powder", "1 tsp baking soda", "1 tsp salt",
    "1 1/2 cups vegetable oil", "1 cup buttermilk", "2 eggs", "2 tbsp red food colouring",
    "1 tsp vanilla", "1 tsp white vinegar",
    "Frosting: 450 g cream cheese", "Frosting: 1/2 cup butter", "Frosting: 4 cups icing sugar"] },
  { id: "orange-chicken", name: "Orange Chicken", serves: 4, ingredients: [
    "700 g boneless chicken thighs", "1/2 cup cornstarch", "1 egg", "Oil for frying",
    "3/4 cup orange juice", "1 tbsp orange zest (optional)", "1/4 cup soy sauce", "1/4 cup sugar",
    "2 tbsp rice vinegar", "2 garlic cloves, minced", "1 tsp grated ginger", "Green onions"] },
  { id: "curried-chicken", name: "Curried Chicken", serves: 4, ingredients: [
    "1 kg chicken pieces", "3 tbsp curry powder", "1 onion, sliced", "3 garlic cloves, minced",
    "1 tbsp grated ginger", "2 potatoes, cubed", "2 sprigs thyme", "2 green onions",
    "1 Scotch bonnet pepper (optional)", "2 tbsp oil", "2 cups water", "Salt"] }
];

// Favourites are saved in the visitor's browser
function getFavs() {
  try { return JSON.parse(localStorage.getItem("favs")) || []; } catch { return []; }
}
function toggleFav(id) {
  const favs = getFavs();
  const next = favs.includes(id) ? favs.filter(f => f !== id) : [...favs, id];
  try { localStorage.setItem("favs", JSON.stringify(next)); } catch {}
}
function heart(id, button) {
  const on = getFavs().includes(id);
  button.textContent = on ? "♥" : "♡";
  button.setAttribute("aria-pressed", on);
}
function photo(r) {
  return `<span class="photo">Photo coming soon<img src="images/${r.id}.jpg" alt="${r.name}" onerror="this.remove()"></span>`;
}
