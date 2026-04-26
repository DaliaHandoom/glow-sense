const skinTypeSelect = document.getElementById("skinType");
const concernCheckboxes = document.querySelectorAll('.concerns-grid input[type="checkbox"]');
const recommendBtn = document.getElementById("recommendBtn");
const clearBtn = document.getElementById("clearBtn");

const ingredientName = document.getElementById("ingredientName");
const ingredientDescription = document.getElementById("ingredientDescription");
const ingredientBenefits = document.getElementById("ingredientBenefits");
const ingredientImage = document.getElementById("ingredientImage");

const productsContainer = document.getElementById("productsContainer");
const favoritesContainer = document.getElementById("favoritesContainer");
const message = document.getElementById("message");
const navFavBtn = document.getElementById("navFavBtn");

let favorites = [];
let allSkinProducts = [];

const faceProductsDatabase = [
    {
        id: 1,
        title: "Salicylic Acid 2% Face Serum",
        brand: "ClearSkin",
        active: "Salicylic Acid",
        type: "Face Serum",
        skinTypes: ["oily", "combination"],
        concerns: ["acne", "oiliness", "large-pores"],
        price: 89,
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=700",
        description: "A facial serum for oily and acne-prone skin that helps unclog pores and reduce breakouts."
    },
    {
        id: 2,
        title: "BHA Pore Clearing Treatment",
        brand: "PureCare",
        active: "Salicylic Acid",
        type: "Face Treatment",
        skinTypes: ["oily", "combination"],
        concerns: ["acne", "large-pores"],
        price: 105,
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700",
        description: "A lightweight facial treatment designed for pores, blackheads, and acne-prone skin."
    },
    {
        id: 3,
        title: "Niacinamide 10% Face Serum",
        brand: "SkinMuse",
        active: "Niacinamide",
        type: "Face Serum",
        skinTypes: ["oily", "combination", "normal"],
        concerns: ["large-pores", "oiliness", "dark-spots", "dullness"],
        price: 85,
        image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=700",
        description: "Helps reduce the look of pores, balance oil, and improve uneven skin texture."
    },
    {
        id: 4,
        title: "Niacinamide Barrier Cream",
        brand: "SageLab",
        active: "Niacinamide",
        type: "Face Cream",
        skinTypes: ["combination", "normal", "sensitive"],
        concerns: ["large-pores", "dullness", "sensitivity"],
        price: 99,
        image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=700",
        description: "A lightweight face cream that supports the skin barrier and helps smooth the skin."
    },
    {
        id: 5,
        title: "Hyaluronic Acid Hydrating Serum",
        brand: "HydraSkin",
        active: "Hyaluronic Acid",
        type: "Face Serum",
        skinTypes: ["dry", "normal", "sensitive"],
        concerns: ["dryness", "sensitivity"],
        price: 95,
        image: "https://images.unsplash.com/photo-1629198688000-71f23e745b6e?w=700",
        description: "A hydrating facial serum that helps dry skin feel soft, smooth, and plump."
    },
    {
        id: 6,
        title: "Ceramide Barrier Repair Cream",
        brand: "BarrierCare",
        active: "Ceramides",
        type: "Face Cream",
        skinTypes: ["dry", "sensitive"],
        concerns: ["dryness", "redness", "sensitivity"],
        price: 120,
        image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=700",
        description: "A face cream that supports the skin barrier and helps calm sensitive skin."
    },
    {
        id: 7,
        title: "Vitamin C Brightening Serum",
        brand: "GlowLab",
        active: "Vitamin C",
        type: "Face Serum",
        skinTypes: ["normal", "dry", "combination"],
        concerns: ["dark-spots", "dullness"],
        price: 115,
        image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=700",
        description: "A brightening facial serum for dullness, dark spots, and uneven skin tone."
    },
    {
        id: 8,
        title: "Retinol Night Face Serum",
        brand: "RenewSkin",
        active: "Retinol",
        type: "Night Face Serum",
        skinTypes: ["normal", "oily", "combination"],
        concerns: ["dullness", "large-pores", "dark-spots"],
        price: 140,
        image: "https://images.unsplash.com/photo-1617897903246-719242758050?w=700",
        description: "A night serum that helps improve skin texture, pores, and uneven tone."
    }
];

const ingredientDatabase = [
    {
        name: "Salicylic Acid",
        productType: "Acne serum or BHA treatment",
        skinTypes: ["oily", "combination"],
        concerns: ["acne", "oiliness", "large-pores"],
        description: "Best for oily and acne-prone skin. It helps unclog pores, reduce breakouts, and control excess oil.",
        benefits: ["Unclogs pores", "Helps acne", "Controls oil"]
    },
    {
        name: "Niacinamide",
        productType: "Balancing serum or lightweight cream",
        skinTypes: ["oily", "combination", "normal", "sensitive"],
        concerns: ["large-pores", "oiliness", "dark-spots", "dullness"],
        description: "Helps balance oil, improve skin texture, reduce the look of pores, and support an even skin tone.",
        benefits: ["Balances oil", "Improves texture", "Helps pores"]
    },
    {
        name: "Hyaluronic Acid",
        productType: "Hydrating serum or moisturizer",
        skinTypes: ["dry", "normal", "sensitive"],
        concerns: ["dryness", "sensitivity"],
        description: "Attracts moisture and helps dry skin feel softer, smoother, and more hydrated.",
        benefits: ["Hydrates skin", "Softens dryness", "Plumps skin"]
    },
    {
        name: "Ceramides",
        productType: "Barrier repair face cream",
        skinTypes: ["dry", "sensitive"],
        concerns: ["redness", "sensitivity", "dryness"],
        description: "Supports the skin barrier and helps calm dryness, redness, and irritation.",
        benefits: ["Repairs barrier", "Calms redness", "Good for sensitivity"]
    },
    {
        name: "Vitamin C",
        productType: "Brightening serum",
        skinTypes: ["normal", "dry", "combination"],
        concerns: ["dark-spots", "dullness"],
        description: "Helps brighten dull skin and improve the appearance of dark spots and uneven tone.",
        benefits: ["Brightens skin", "Helps spots", "Improves glow"]
    },
    {
        name: "Retinol",
        productType: "Night treatment serum",
        skinTypes: ["normal", "oily", "combination"],
        concerns: ["dullness", "large-pores", "dark-spots"],
        description: "Helps improve texture, pores, and uneven tone. It is usually used at night and introduced slowly.",
        benefits: ["Smooths texture", "Refines pores", "Night treatment"]
    }
];

function getSelectedConcerns() {
    return Array.from(concernCheckboxes)
        .filter(box => box.checked)
        .map(box => box.value);
}

function showMessage(text, error = false) {
    message.textContent = text;
    message.style.color = error ? "#b4455d" : "#6f7b65";
}

async function fetchSkinCareProducts(ingredientName = "") {
    try {
        const apiRes = await fetch(
            `https://world.openbeautyfacts.org/cgi/search.pl?search_terms=${ingredientName}&search_simple=1&action=process&json=1&page_size=10`
        );

        const apiData = await apiRes.json();
        const apiProducts = apiData.products || [];

        const externalProducts = apiProducts
            .filter(p => p.product_name)
            .slice(0, 3)
            .map((p, index) => ({
                id: p.code || `api-${index}`,
                title: p.product_name || "Skincare product",
                brand: p.brands || "Unknown Brand",
                description:
                    p.ingredients_text ||
                    p.generic_name ||
                    "No detailed description available from API.",
                active: ingredientName || "Skincare",
                type: "Face Skincare",
                price: "Price not available"
            }));

        return externalProducts;

    } catch (error) {
        console.log("API failed");
        return [];
    }
}

function findBestIngredient(skinType, concerns) {
    let best = null;
    let bestScore = -1;

    ingredientDatabase.forEach(item => {
        let score = 0;

        if (item.skinTypes.includes(skinType)) {
            score += 4;
        }

        concerns.forEach(concern => {
            if (item.concerns.includes(concern)) {
                score += 3;
            }
        });

        if (skinType === "sensitive" && item.name === "Retinol") {
            score -= 6;
        }

        if (score > bestScore) {
            bestScore = score;
            best = item;
        }
    });

    return best || ingredientDatabase[0];
}

function updateIngredientCard(ingredient) {
    ingredientName.textContent = ingredient.name;

    ingredientDescription.innerHTML = `
    <strong>Best product type:</strong> ${ingredient.productType}<br>
    <strong>Active ingredient:</strong> ${ingredient.name}<br><br>
    ${ingredient.description}
  `;

    ingredientBenefits.innerHTML = "";

    ingredient.benefits.forEach(benefit => {
        const box = document.createElement("div");
        box.className = "benefit-box";
        box.textContent = benefit;
        ingredientBenefits.appendChild(box);
    });

    if (ingredientImage) {
        ingredientImage.src = "ingredient-placeholder.png";
        ingredientImage.alt = ingredient.name;
    }
}
function createProductCard(product, ingredient = null, isFavorite = false) {
    const card = document.createElement("div");
    card.className = "product-card";

    const title = product.title || product.product_name || "Skincare product";
    const brand = product.brand || product.brands || "Unknown Brand";
    const active = ingredient ? ingredient.name : (product.active || "Skincare");
    const type = product.type || "Face Skincare";
    const price = typeof product.price === "number" ? `${product.price} SAR` : product.price;
    const fullDescription = product.description || "A skincare product selected for your skin needs.";

    const shortDescription =
        fullDescription.length > 120
            ? fullDescription.split(" ").slice(0, 18).join(" ") + "..."
            : fullDescription;

    const hasLongDescription = fullDescription.length > 120;
    card.innerHTML = `
    <p class="product-brand">${brand}</p>
    <h3 class="product-name">${title}</h3>
    <p class="product-info">
  <strong>Description:</strong>
  <span class="desc-text">${shortDescription}</span>
</p>
${!isFavorite ? `<small class="save-hint">Double click to add to favorites</small>` : ""}
${hasLongDescription ? `<button class="read-more-btn">Read more</button>` : ""}
    <p class="product-info"><strong>Active ingredient:</strong> ${active}</p>
    <p class="product-info"><strong>Type:</strong> ${type}</p>
    ${price ? `<p class="product-price">${price}</p>` : ""}
  `;

    if (isFavorite) {
        const removeBtn = document.createElement("button");
        removeBtn.className = "remove-btn";
        removeBtn.type = "button";
        removeBtn.textContent = "Remove";
        removeBtn.addEventListener("click", () => removeFromFavorites(product));
        card.appendChild(removeBtn);
    } else {
        card.addEventListener("dblclick", () => addToFavorites(product, ingredient));
    }
    const readMoreBtn = card.querySelector(".read-more-btn");
    const descText = card.querySelector(".desc-text");

    if (readMoreBtn) {
        let expanded = false;

        readMoreBtn.addEventListener("click", () => {
            expanded = !expanded;

            descText.textContent = expanded ? fullDescription : shortDescription;
            readMoreBtn.textContent = expanded ? "Show less" : "Read more";
        });
    }
    return card;
}

function renderRandomProducts(products) {
    productsContainer.innerHTML = "";

    products.slice(0, 8).forEach(product => {
        productsContainer.appendChild(createProductCard(product));
    });

    showMessage(`Showing ${Math.min(products.length, 8)} skincare products.`);
}

function renderRecommendedProducts(products, ingredient) {
    productsContainer.innerHTML = "";

    const recommended = products.filter(product => product.active === ingredient.name);

    if (recommended.length === 0) {
        productsContainer.innerHTML = `
      <div class="empty-box">
        No products found for ${ingredient.name}.
      </div>
    `;
        return;
    }

    recommended.forEach(product => {
        productsContainer.appendChild(createProductCard(product, ingredient));
    });
}

async function handleRecommendation() {
    const skinType = skinTypeSelect.value;
    const concerns = getSelectedConcerns();

    if (!skinType && concerns.length === 0) {
        showMessage("⚠️ Please complete the form before getting recommendations.", true);
        return;
    }

    if (!skinType) {
        showMessage("⚠️ Please select your skin type.", true);
        return;
    }

    if (concerns.length === 0) {
        showMessage("⚠️ Please select at least one skin concern.", true);
        return;
    }

    const bestIngredient = findBestIngredient(skinType, concerns);
    updateIngredientCard(bestIngredient);

    const localProducts = faceProductsDatabase
        .filter(product => product.active === bestIngredient.name)
        .slice(0, 2);

    const apiProducts = await fetchSkinCareProducts(bestIngredient.name);

    const finalProducts = [...localProducts, ...apiProducts];

    productsContainer.innerHTML = "";

    finalProducts.forEach(product => {
        productsContainer.appendChild(createProductCard(product, bestIngredient));
    });

    showMessage(`Recommended active: ${bestIngredient.name}. Showing ${finalProducts.length} matching products.`);

    document.querySelector(".ingredient-section").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}
function showMessage(text, error = false) {
    message.textContent = text;
    message.style.color = error ? "red" : "#6f7b65";
}
function clearAll() {
    skinTypeSelect.value = "";
    concernCheckboxes.forEach(box => box.checked = false);

    ingredientName.textContent = "Your best skin match";
    ingredientDescription.textContent =
        "Choose your skin type and concerns, then click Recommend to see the best active ingredient and product type for your skin.";

    ingredientBenefits.innerHTML = `
    <div class="benefit-box">Personalized ingredient</div>
    <div class="benefit-box">Suitable product type</div>
    <div class="benefit-box">Clear skin benefit</div>
  `;

    if (ingredientImage) {
        ingredientImage.src = "ingredient-placeholder.png";
        ingredientImage.alt = "Ingredient visual";
    }

    showMessage("");
}

function addToFavorites(product, ingredient) {
    const exists = favorites.some(item => item.product.id === product.id);

    if (exists) {
        showMessage("This product is already in favorites.");
        return;
    }

    favorites.push({ product, ingredient });
    renderFavorites();
    showMessage("Product added to favorites.");
}

function removeFromFavorites(product) {
    favorites = favorites.filter(item => item.product.id !== product.id);
    renderFavorites();
    showMessage("Product removed from favorites.");
}

function renderFavorites() {
    favoritesContainer.innerHTML = "";

    if (favorites.length === 0) {
        favoritesContainer.innerHTML = `
      <div class="empty-fav">
        <span class="fav-heart">♡</span>
        <div>
          <p>You haven’t saved any products yet.</p>
          <small>Double click on a product card to add it here.</small>
        </div>
      </div>
    `;
        return;
    }

    const grid = document.createElement("div");
    grid.className = "products-grid";

    favorites.forEach(item => {
        grid.appendChild(createProductCard(item.product, item.ingredient, true));
    });

    favoritesContainer.appendChild(grid);
}
const startBtn = document.getElementById("startBtn");

if (startBtn) {
    startBtn.addEventListener("click", () => {
        document.getElementById("step1").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
}

async function initPage() {
    allSkinProducts = faceProductsDatabase;

    renderRandomProducts(faceProductsDatabase);
    renderFavorites();

    ingredientName.textContent = "Your best skin match";
    ingredientDescription.textContent =
        "Choose your skin type and concerns, then click Recommend to see the best active ingredient and product type for your skin.";

    ingredientBenefits.innerHTML = `
    <div class="benefit-box">Personalized ingredient</div>
    <div class="benefit-box">Suitable product type</div>
    <div class="benefit-box">Clear skin benefit</div>
  `;
}

recommendBtn.addEventListener("click", handleRecommendation);

clearBtn.addEventListener("click", () => {
    clearAll();
    renderRandomProducts(allSkinProducts);
});


navFavBtn.addEventListener("click", () => {
    document.getElementById("favorites").scrollIntoView({ behavior: "smooth" });
});

initPage();