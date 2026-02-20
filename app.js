// =======================
// Recipe Data
// =======================

const recipes = [
  { title: "Pasta Alfredo", difficulty: "easy", time: 20 },
  { title: "Chicken Curry", difficulty: "medium", time: 45 },
  { title: "Beef Steak", difficulty: "hard", time: 60 },
  { title: "Veg Sandwich", difficulty: "easy", time: 10 },
  { title: "Fried Rice", difficulty: "medium", time: 25 },
  { title: "Chocolate Cake", difficulty: "hard", time: 90 },
  { title: "Omelette", difficulty: "easy", time: 5 },
  { title: "Paneer Butter Masala", difficulty: "medium", time: 35 }
];

// =======================
// State Management
// =======================

let currentFilter = "all";
let currentSort = "none";

// =======================
// DOM References
// =======================

const recipeContainer = document.getElementById("recipe-container");
const filterButtons = document.querySelectorAll("[data-filter]");
const sortButtons = document.querySelectorAll("[data-sort]");

// =======================
// Render Function
// =======================

const renderRecipes = (recipesArray) => {
  recipeContainer.innerHTML = "";

  recipesArray.forEach(recipe => {
    const card = document.createElement("div");
    card.classList.add("recipe-card");

    card.innerHTML = `
      <h3>${recipe.title}</h3>
      <p>Difficulty: ${recipe.difficulty}</p>
      <p>Time: ${recipe.time} mins</p>
    `;

    recipeContainer.appendChild(card);
  });
};

// =======================
// PURE FILTER FUNCTIONS
// =======================

const filterByDifficulty = (recipes, difficulty) => {
  return recipes.filter(recipe => recipe.difficulty === difficulty);
};

const filterByQuick = (recipes) => {
  return recipes.filter(recipe => recipe.time < 30);
};

const applyFilter = (recipes, filterType) => {
  switch (filterType) {
    case "easy":
      return filterByDifficulty(recipes, "easy");
    case "medium":
      return filterByDifficulty(recipes, "medium");
    case "hard":
      return filterByDifficulty(recipes, "hard");
    case "quick":
      return filterByQuick(recipes);
    default:
      return recipes;
  }
};

// =======================
// PURE SORT FUNCTIONS
// =======================

const sortByName = (recipes) => {
  return [...recipes].sort((a, b) =>
    a.title.localeCompare(b.title)
  );
};

const sortByTime = (recipes) => {
  return [...recipes].sort((a, b) =>
    a.time - b.time
  );
};

const applySort = (recipes, sortType) => {
  switch (sortType) {
    case "name":
      return sortByName(recipes);
    case "time":
      return sortByTime(recipes);
    default:
      return recipes;
  }
};

// =======================
// Update Display Function
// =======================

const updateDisplay = () => {
  let recipesToDisplay = recipes;

  recipesToDisplay = applyFilter(recipesToDisplay, currentFilter);
  recipesToDisplay = applySort(recipesToDisplay, currentSort);

  renderRecipes(recipesToDisplay);

  console.log(
    `Displaying ${recipesToDisplay.length} recipes (Filter: ${currentFilter}, Sort: ${currentSort})`
  );
};

// =======================
// Update Active Buttons
// =======================

const updateActiveButtons = () => {

  filterButtons.forEach(btn => {
    btn.classList.remove("active");
    if (btn.dataset.filter === currentFilter) {
      btn.classList.add("active");
    }
  });

  sortButtons.forEach(btn => {
    btn.classList.remove("active");
    if (btn.dataset.sort === currentSort) {
      btn.classList.add("active");
    }
  });

};

// =======================
// Event Handlers
// =======================

const handleFilterClick = (event) => {
  currentFilter = event.target.dataset.filter;
  updateActiveButtons();
  updateDisplay();
};

const handleSortClick = (event) => {
  currentSort = event.target.dataset.sort;
  updateActiveButtons();
  updateDisplay();
};

// =======================
// Setup Event Listeners
// =======================

const setupEventListeners = () => {

  filterButtons.forEach(btn =>
    btn.addEventListener("click", handleFilterClick)
  );

  sortButtons.forEach(btn =>
    btn.addEventListener("click", handleSortClick)
  );

};

// =======================
// Initialize App
// =======================

document.addEventListener("DOMContentLoaded", () => {
  updateDisplay();
  setupEventListeners();
});