document.addEventListener("DOMContentLoaded", function () {
  //Selected Elements
  const promotionsContainer = document.querySelector("#promotions-container");
  const navBarItem = document.querySelectorAll(".navbar-item");

  //Listeners
  navBarItem.forEach((item) => {
    item.addEventListener("click", (e) => {
      const currentCategory = e.currentTarget.dataset.category;
      showCategory(currentCategory);
    });
  });

  //Functions
  const getProducts = async (category) => {
    try {
      const response = await fetch("../data/products.json");
      const data = await response.json();
      const toUseData = data.products[category];

      if (!toUseData) {
        console.warn("Categoría no encontrada", category);
        return [];
      }
      // console.log(toUseData);
      return toUseData;
    } catch (error) {
      console.error("Error al obtener JSON", error);
      return [];
    }
  };

  const showCategory = async (category) => {
    const filteredProducts = await getProducts(category);
    renderProducts(filteredProducts);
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

  showCategory("promotions");
});
