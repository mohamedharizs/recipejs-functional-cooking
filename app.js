const RecipeApp = (function () {

  const recipes = [
    {
      id: 1,
      title: "Pasta Alfredo",
      difficulty: "easy",
      time: 20,
      ingredients: ["Pasta", "Butter", "Cream"]
    },
    {
      id: 2,
      title: "Chicken Curry",
      difficulty: "medium",
      time: 45,
      ingredients: ["Chicken", "Spices", "Onion"]
    },
    {
      id: 3,
      title: "Veg Sandwich",
      difficulty: "easy",
      time: 10,
      ingredients: ["Bread", "Tomato", "Cucumber"]
    }
  ];

  let currentFilter = "all";
  let currentSort = "none";
  let searchQuery = "";
  let favorites = JSON.parse(localStorage.getItem("recipeFavorites")) || [];
  let debounceTimer;

  const recipeContainer = document.getElementById("recipe-container");
  const filterButtons = document.querySelectorAll("[data-filter]");
  const sortButtons = document.querySelectorAll("[data-sort]");
  const searchInput = document.getElementById("search-input");
  const clearSearchBtn = document.getElementById("clear-search");
  const counter = document.getElementById("recipe-counter");

  // SEARCH FUNCTION
  const applySearch = (data) => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return data;

    return data.filter(recipe =>
      recipe.title.toLowerCase().includes(query) ||
      recipe.ingredients.some(ing =>
        ing.toLowerCase().includes(query)
      )
    );
  };

  // FILTER
  const applyFilter = (data) => {
    switch (currentFilter) {
      case "easy":
        return data.filter(r => r.difficulty === "easy");
      case "medium":
        return data.filter(r => r.difficulty === "medium");
      case "hard":
        return data.filter(r => r.difficulty === "hard");
      case "quick":
        return data.filter(r => r.time < 30);
      case "favorites":
        return data.filter(r => favorites.includes(r.id));
      default:
        return data;
    }
  };

  // SORT
  const applySort = (data) => {
    switch (currentSort) {
      case "name":
        return [...data].sort((a, b) => a.title.localeCompare(b.title));
      case "time":
        return [...data].sort((a, b) => a.time - b.time);
      default:
        return data;
    }
  };

  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      favorites = favorites.filter(fav => fav !== id);
    } else {
      favorites.push(id);
    }
    localStorage.setItem("recipeFavorites", JSON.stringify(favorites));
    updateDisplay();
  };

  const createCard = (recipe) => `
    <div class="recipe-card">
      <h3>${recipe.title}</h3>
      <p>Difficulty: ${recipe.difficulty}</p>
      <p>Time: ${recipe.time} mins</p>
      <button 
        class="favorite-btn ${favorites.includes(recipe.id) ? "favorited" : ""}" 
        data-id="${recipe.id}">
        ♥
      </button>
    </div>
  `;

  const updateCounter = (shown) => {
    counter.textContent = `Showing ${shown} of ${recipes.length} recipes`;
  };

  const updateDisplay = () => {
    let result = recipes;
    result = applySearch(result);
    result = applyFilter(result);
    result = applySort(result);

    recipeContainer.innerHTML = result.map(createCard).join("");
    updateCounter(result.length);
  };

  // SEARCH HANDLER (Debounced)
  searchInput.addEventListener("input", () => {
    clearTimeout(debounceTimer);

    debounceTimer = setTimeout(() => {
      searchQuery = searchInput.value;
      clearSearchBtn.classList.toggle("hidden", !searchQuery);
      updateDisplay();
    }, 300);
  });

  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    searchQuery = "";
    clearSearchBtn.classList.add("hidden");
    updateDisplay();
  });

  // FILTER BUTTONS
  filterButtons.forEach(btn =>
    btn.addEventListener("click", () => {
      currentFilter = btn.dataset.filter;
      filterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      updateDisplay();
    })
  );

  // SORT BUTTONS
  sortButtons.forEach(btn =>
    btn.addEventListener("click", () => {
      currentSort = btn.dataset.sort;
      sortButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      updateDisplay();
    })
  );

  // FAVORITE CLICK (Event Delegation)
  recipeContainer.addEventListener("click", (e) => {
    if (e.target.classList.contains("favorite-btn")) {
      toggleFavorite(Number(e.target.dataset.id));
    }
  });

  const init = () => {
    updateDisplay();
  };

  return { init };

})();

document.addEventListener("DOMContentLoaded", () => {
  RecipeApp.init();
});