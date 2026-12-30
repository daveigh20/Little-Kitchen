// Add a recipe by copying a block. Photos go in images/<id>.jpg
const RECIPES = [
  { id: "omelette", steps: [
    "Whisk the eggs, milk, salt and pepper.",
    "Melt half the butter in a pan over medium heat. Cook the pepper and onion for 2–3 minutes, then set aside.",
    "Melt the remaining butter and pour in the eggs. Gently push the edges inward so raw egg flows underneath.",
    "When nearly set, add the vegetables and cheese to one half.",
    "Fold, cook 1 minute until the egg is set, and serve."
], name: "Omelette", serves: 1, ingredients: [
    "3 eggs", "1 tbsp milk", "1 tbsp butter", "1/4 cup shredded cheese",
    "2 tbsp diced bell pepper", "2 tbsp diced onion", "Salt and pepper"] },
  { id: "lasagna", steps: [
    "Heat the oven to 190°C (375°F).",
    "Brown the beef with the onion, then add the garlic for 1 minute. Drain the fat, add the sauce and Italian seasoning, and simmer 10 minutes.",
    "Mix the ricotta, egg, half the Parmesan, salt and pepper.",
    "If your sheets are not oven-ready, boil them first.",
    "In a baking dish, layer sauce, sheets, ricotta and mozzarella, repeating to finish with sauce, mozzarella and Parmesan.",
    "Cover with foil and bake 25 minutes. Uncover and bake 20 minutes more, then rest 15 minutes."
], name: "Lasagna", serves: 8, ingredients: [
    "12 lasagna sheets", "500 g ground beef", "1 onion, diced", "3 garlic cloves, minced",
    "700 ml tomato pasta sauce", "2 cups ricotta", "1 egg", "3 cups shredded mozzarella",
    "1/2 cup grated Parmesan", "2 tsp Italian seasoning", "Salt and pepper"] },
  { id: "chicken-alfredo", steps: [
    "Boil the fettuccine in salted water until al dente. Save 1/2 cup of the water, then drain.",
    "Season the chicken with salt and pepper. Cook in the oil over medium heat, 6–8 minutes per side, until it reaches 74°C (165°F). Rest, then slice.",
    "In the same pan, melt the butter and cook the garlic for 1 minute.",
    "Add the cream and simmer 3–4 minutes. Stir in the Parmesan until smooth.",
    "Toss the pasta in the sauce, loosening with pasta water. Top with chicken and parsley."
], name: "Chicken Alfredo Pasta", serves: 4, ingredients: [
    "400 g fettuccine", "2 chicken breasts", "2 tbsp butter", "3 garlic cloves, minced",
    "2 cups heavy cream", "1 cup grated Parmesan", "1 tbsp olive oil", "Salt and pepper", "Parsley, chopped"] },
  { id: "orange-chicken", steps: [
    "Cut the chicken into bite-size pieces. Coat in the beaten egg, then the cornstarch.",
    "Fry in batches in oil at about 175°C (350°F) for 5–7 minutes, until golden and 74°C (165°F) inside. Drain.",
    "Simmer the orange juice, zest, soy sauce, sugar, vinegar, garlic and ginger until thickened, about 8 minutes.",
    "Toss the chicken in the sauce and top with green onions."
], name: "Orange Chicken", serves: 4, ingredients: [
    "700 g boneless chicken thighs", "1/2 cup cornstarch", "1 egg", "Oil for frying",
    "3/4 cup orange juice", "1 tbsp orange zest", "1/4 cup soy sauce", "1/4 cup sugar",
    "2 tbsp rice vinegar", "2 garlic cloves, minced", "1 tsp grated ginger", "Green onions"] },
  { id: "curried-chicken", steps: [
    "Season the chicken with salt, 1 tbsp curry powder, the garlic and ginger. Rest in the fridge for at least 30 minutes.",
    "Heat the oil and stir the remaining curry powder for 1 minute.",
    "Add the chicken and brown for 5–7 minutes.",
    "Add the onion, thyme, green onions, pepper and water. Cover and simmer 20 minutes.",
    "Add the potatoes and cook 20 minutes more, until tender and the chicken reaches 74°C (165°F)."
], name: "Curried Chicken", serves: 4, ingredients: [
    "1 kg chicken pieces", "3 tbsp curry powder", "1 onion, sliced", "3 garlic cloves, minced",
    "1 tbsp grated ginger", "2 potatoes, cubed", "2 sprigs thyme", "2 green onions",
    "1 Scotch bonnet pepper (optional)", "2 tbsp oil", "2 cups water", "Salt"] },
    { id: "red-velvet-cake", steps: [
    "Heat the oven to 175°C (350°F). Grease and line two 23 cm (9 inch) round pans.",
    "Whisk the flour, sugar, cocoa, baking soda and salt.",
    "In another bowl, whisk the oil, buttermilk, eggs, food colouring, vanilla and vinegar.",
    "Mix the wet ingredients into the dry until just smooth.",
    "Divide between the pans and bake 30–35 minutes, until a toothpick comes out clean.",
    "Cool completely.",
    "Beat the softened cream cheese and butter, then add the icing sugar. Frost between the layers and all over."
], name: "Red Velvet Cake", serves: 12, ingredients: [
    "2 1/2 cups flour", "1 1/2 cups sugar", "1 tbsp cocoa powder", "1 tsp baking soda", "1 tsp salt",
    "1 1/2 cups vegetable oil", "1 cup buttermilk", "2 eggs", "2 tbsp red food colouring",
    "1 tsp vanilla", "1 tsp white vinegar",
    "Frosting: 450 g cream cheese", "Frosting: 1/2 cup butter", "Frosting: 4 cups icing sugar"] }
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
