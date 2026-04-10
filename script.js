const inputBox = document.querySelector("#inputbox");
const searchBtn = document.querySelector("#search-btn");
const itemGrid = document.querySelector(".item-grid");

const fetchRecipe = async () => {
  const recipeName = inputBox.value.trim();

  const response = await fetch(
    `https://api.spoonacular.com/recipes/complexSearch?apiKey=c544f54faa9c48a099b3d0f10bba6b02&query=${recipeName}`,
  );
  const data = await response.json();

  console.log(data);

  itemGrid.innerHTML = ""; // optional: clear old results
  getRecipe(data.results);
};

const getRecipe = (items) => {
  items.forEach((recipe) => {
    const card = document.createElement("div");
    card.classList.add("recipe-card");
    card.dataset.id = recipe.id;

    card.innerHTML = `
      <h3 class="recipe-title">${recipe.title}</h3>
      <img src="${recipe.image}" alt="">
      <div class="recipe-content">
        <button class="recipe-btn">View Recipe</button>
      </div>
    `;

    const recipeBtn = card.querySelector(".recipe-btn");

    recipeBtn.addEventListener("click", () => {
      let id = card.dataset.id;

      getModal(id);
    });

    itemGrid.appendChild(card);
  });
};

const getModal = async (id) => {
  const response = await fetch(
    `https://api.spoonacular.com/recipes/${id}/information?apiKey=c544f54faa9c48a099b3d0f10bba6b02`,
  );

  const data = await response.json();
  const modal = document.querySelector(".modal");
  const content = modal.querySelector(".modal-content");

  console.log(data);
  modal.style.display = "flex";

  content.innerHTML = `
   <span id="close-btn">&times;</span>
    <h2 id="modal-title">${data.title}</h2>
    <p id="modal-body">${data.instructions}</p>`;

  const closeBtn = modal.querySelector("#close-btn");
  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });
};

searchBtn.addEventListener("click", fetchRecipe);
