const RecipeApp = (function () {

  // =============================
  // RECIPE DATA
  // =============================

  const recipes = [
    {
      id: 1,
      title: "Pasta Alfredo",
      difficulty: "easy",
      time: 20,
      ingredients: ["Pasta", "Butter", "Cream", "Garlic", "Cheese"],
      steps: [
        "Boil water",
        "Cook pasta",
        {
          text: "Prepare sauce",
          substeps: [
            "Heat butter",
            "Add garlic",
            "Pour cream",
            "Add cheese"
          ]
        },
        "Mix pasta with sauce",
        "Serve hot"
      ]
    },
    {
      id: 2,
      title: "Chicken Curry",
      difficulty: "medium",
      time: 45,
      ingredients: ["Chicken", "Onion", "Tomato", "Spices", "Oil"],
      steps: [
        "Heat oil",
        "Saute onions",
        {
          text: "Add spices",
          substeps: [
            "Add turmeric",
            "Add chili powder",
            {
              text: "Prepare masala",
              substeps: ["Add coriander", "Add garam masala"]
            }
          ]
        },
        "Add chicken",
        "Cook until done"
      ]
    },
    {
      id: 3,
      title: "Veg Sandwich",
      difficulty: "easy",
      time: 10,
      ingredients: ["Bread", "Butter", "Cucumber", "Tomato"],
      steps: [
        "Spread butter",
        "Add vegetables",
        "Close sandwich",
        "Cut and serve"
      ]
    }
  ];

  // =============================
  // STATE
  // =============================

  let currentFilter = "all";
  let currentSort = "none";

  const recipeContainer = document.getElementById("recipe-container");
  const filterButtons = document.querySelectorAll("[data-filter]");
  const sortButtons = document.querySelectorAll("[data-sort]");

  // =============================
  // FILTER
  // =============================

  const applyFilter = (data, type) => {
    switch (type) {
      case "easy":
        return data.filter(r => r.difficulty === "easy");
      case "medium":
        return data.filter(r => r.difficulty === "medium");
      case "hard":
        return data.filter(r => r.difficulty === "hard");
      case "quick":
        return data.filter(r => r.time < 30);
      default:
        return data;
    }
  };

  // =============================
  // SORT
  // =============================

  const applySort = (data, type) => {
    switch (type) {
      case "name":
        return [...data].sort((a, b) => a.title.localeCompare(b.title));
      case "time":
        return [...data].sort((a, b) => a.time - b.time);
      default:
        return data;
    }
  };

  // =============================
  // RECURSIVE STEPS
  // =============================

  const renderSteps = (steps, level = 0) => {
    let html = "<ul>";
    steps.forEach(step => {
      if (typeof step === "string") {
        html += `<li style="margin-left:${level * 20}px">${step}</li>`;
      } else {
        html += `<li style="margin-left:${level * 20}px">${step.text}</li>`;
        if (step.substeps) {
          html += renderSteps(step.substeps, level + 1);
        }
      }
    });
    html += "</ul>";
    return html;
  };

  // =============================
  // CARD TEMPLATE
  // =============================

  const createRecipeCard = (recipe) => `
    <div class="recipe-card">
      <h3>${recipe.title}</h3>
      <p>Difficulty: ${recipe.difficulty}</p>
      <p>Time: ${recipe.time} mins</p>

      <button class="toggle-btn" data-id="${recipe.id}" data-type="steps">
        Show Steps
      </button>

      <button class="toggle-btn" data-id="${recipe.id}" data-type="ingredients">
        Show Ingredients
      </button>

      <div class="steps hidden" id="steps-${recipe.id}">
        ${renderSteps(recipe.steps)}
      </div>

      <div class="ingredients hidden" id="ingredients-${recipe.id}">
        <ul>
          ${recipe.ingredients.map(i => `<li>${i}</li>`).join("")}
        </ul>
      </div>
    </div>
  `;

  const renderRecipes = (data) => {
    recipeContainer.innerHTML = data.map(createRecipeCard).join("");
  };

  // =============================
  // UPDATE DISPLAY
  // =============================

  const updateDisplay = () => {
    let result = recipes;
    result = applyFilter(result, currentFilter);
    result = applySort(result, currentSort);
    renderRecipes(result);
  };

  // =============================
  // TOGGLE HANDLER (EVENT DELEGATION)
  // =============================

  const handleToggle = (e) => {
    if (!e.target.classList.contains("toggle-btn")) return;

    const id = e.target.dataset.id;
    const type = e.target.dataset.type;

    const section = document.getElementById(`${type}-${id}`);
    section.classList.toggle("hidden");

    e.target.textContent = section.classList.contains("hidden")
      ? `Show ${type.charAt(0).toUpperCase() + type.slice(1)}`
      : `Hide ${type.charAt(0).toUpperCase() + type.slice(1)}`;
  };

  // =============================
  // FILTER & SORT BUTTON HANDLERS
  // =============================

  filterButtons.forEach(btn =>
    btn.addEventListener("click", () => {
      currentFilter = btn.dataset.filter;
      filterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      updateDisplay();
    })
  );

  sortButtons.forEach(btn =>
    btn.addEventListener("click", () => {
      currentSort = btn.dataset.sort;
      sortButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      updateDisplay();
    })
  );

  recipeContainer.addEventListener("click", handleToggle);

  // =============================
  // INIT
  // =============================

  const init = () => {
    updateDisplay();
  };

  return { init };

})();

document.addEventListener("DOMContentLoaded", () => {
  RecipeApp.init();
});