document.addEventListener("DOMContentLoaded", function () {
  // Selected Elements
  const promotionsContainer = document.querySelector("#promotions-container");
  const navBarLinks = document.querySelectorAll(".nav-link"); // solo links del menú
  const homeBtn = document.querySelector("#home-btn"); // logo
  const showCurrentCategory = document.querySelector("#show-current-category");

  // --------- FUNCTIONS ---------

  const getProducts = async (category) => {
    try {
      const response = await fetch("../data/products.json");
      const data = await response.json();
      const toUseData = data.products[category];

      if (!toUseData) {
        console.warn("Categoría no encontrada", category);
        return [];
      }
      return toUseData;
    } catch (error) {
      console.error("Error al obtener JSON", error);
      return [];
    }
  };

  const renderProducts = (list) => {
    promotionsContainer.innerHTML = "";

    list.forEach((product) => {
      const divCard = document.createElement("div");
      divCard.classList.add("product-card");

      divCard.innerHTML = `
        <div class="product-image-wrapper">
          <img src="${product.image}" alt="${product.name}" />
          <div class="product-overlay">
            <p class="product-description">
              ${product.description}
            </p>
          </div>
        </div>
        <h3 class="product-name">${product.name}</h3>
        <p class="product-type">${product.type}</p>
      `;

      promotionsContainer.appendChild(divCard);
    });
  };

  const showCategory = async (category) => {
    const filteredProducts = await getProducts(category);
    renderProducts(filteredProducts);

    // Mostrar categoría en el DOM
    showCurrentCategory.textContent = `${category}`;
  };

  // Maneja qué link está activo en la navbar
  const setActiveCategoryLink = (category) => {
    navBarLinks.forEach((btn) => {
      if (btn.dataset.category === category) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    });
  };

  // --------- LISTENERS ---------

  // Links de la navbar (Promotions, Outfit, Makeup, Hair)
  navBarLinks.forEach((item) => {
    item.addEventListener("click", (e) => {
      const currentCategory = e.currentTarget.dataset.category;

      setActiveCategoryLink(currentCategory); // subrayado correcto
      showCategory(currentCategory); // cargar productos
    });
  });

  // Logo: actúa como ir a "promotions"
  homeBtn.addEventListener("click", () => {
    const homeCategory = "promotions";
    setActiveCategoryLink(homeCategory);
    showCategory(homeCategory);
  });

  // --------- CARGA INICIAL ---------
  const initialCategory = "promotions";
  setActiveCategoryLink(initialCategory); // deja Promotions subrayado
  showCategory(initialCategory); // carga productos iniciales
});
