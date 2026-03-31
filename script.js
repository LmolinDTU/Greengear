console.log("Green Gear loaded");


// =====================================
// 1. LOGIN
// =====================================

// Finder den bruger som er logget ind lige nu
function getCurrentUser() {
  return localStorage.getItem("loggedInUser");
}

// Tjekker om en bruger er logget ind
function isLoggedIn() {
  return getCurrentUser() !== null;
}

// Opretter en konto
function registerUser(event) {
  event.preventDefault();

  let username = document.getElementById("registerUsername").value;
  let password = document.getElementById("registerPassword").value;
  let message = document.getElementById("registerMessage");

  if (username === "" || password === "") {
    message.textContent = "Du skal udfylde begge felter.";
    message.style.color = "red";
    return;
  }

  // Gemmer bruger i localStorage
  localStorage.setItem("savedUsername", username);
  localStorage.setItem("savedPassword", password);

  message.textContent = "Konto oprettet! Du kan nu logge ind.";
  message.style.color = "green";
}

// Logger ind
function loginUser(event) {
  event.preventDefault();

  let username = document.getElementById("loginUsername").value;
  let password = document.getElementById("loginPassword").value;
  let savedUsername = localStorage.getItem("savedUsername");
  let savedPassword = localStorage.getItem("savedPassword");
  let message = document.getElementById("loginMessage");

  if (username === "" || password === "") {
    message.textContent = "Du skal udfylde begge felter.";
    message.style.color = "red";
    return;
  }

  if (username === savedUsername && password === savedPassword) {
    localStorage.setItem("loggedInUser", username);
    message.textContent = "Login lykkedes. Velkommen " + username + "!";
    message.style.color = "green";
  } else {
    message.textContent = "Forkert brugernavn eller kodeord.";
    message.style.color = "red";
  }
}

// Logger ud
function logoutUser() {
  localStorage.removeItem("loggedInUser");

  let currentUserMessage = document.getElementById("currentUserMessage");
  if (currentUserMessage) {
    currentUserMessage.textContent = "Du er nu logget ud.";
  }
}

// Viser login-status på siden
function showLoginStatus() {
  let currentUser = getCurrentUser();
  let currentUserMessage = document.getElementById("currentUserMessage");

  if (!currentUserMessage) return;

  if (currentUser) {
    currentUserMessage.textContent = "Logget ind som: " + currentUser;
  } else {
    currentUserMessage.textContent = "Du er ikke logget ind.";
  }
}


// =====================================
// 2. PRODUKTER / ANNONCER
// =====================================

// Henter alle produkter
function getProducts() {
  let products = localStorage.getItem("products");

  if (products) {
    return JSON.parse(products);
  }

  // Standard produkter hvis der ikke er nogen endnu
  let defaultProducts = [
    {
      id: 1,
      name: "North Face Dunjakke",
      price: "350",
      location: "København",
      category: "Jakker",
      image: "jacket.jpg",
      description: "Varm og god dunjakke til vinter og outdoor ture.",
      seller: "Markus"
    },
    {
      id: 2,
      name: "Fjällräven Bukser",
      price: "400",
      location: "Aarhus",
      category: "Bukser",
      image: "pants.jpg",
      description: "Slidstærke outdoor bukser i god stand.",
      seller: "Lasse"
    },
    {
      id: 3,
      name: "Trangia Stormkøkken",
      price: "250",
      location: "Odense",
      category: "Madlavning",
      image: "cooking.jpg",
      description: "Perfekt til madlavning på tur.",
      seller: "Emma"
    },
    {
      id: 4,
      name: "Vandrerygsæk 45L",
      price: "600",
      location: "Aalborg",
      category: "Rygsække",
      image: "taske.jpg",
      description: "Stor rygsæk med god plads til længere ture.",
      seller: "Oliver"
    }
  ];

  localStorage.setItem("products", JSON.stringify(defaultProducts));
  return defaultProducts;
}

// Gemmer alle produkter
function saveProducts(products) {
  localStorage.setItem("products", JSON.stringify(products));
}

// Finder ét produkt ud fra id
function getProductById(productId) {
  let products = getProducts();
  return products.find(product => product.id == productId);
}

// Tjekker om man må gå til sælg-siden
function checkSellAccess() {
  if (!isLoggedIn()) {
    alert("Du skal være logget ind for at sælge noget.");
    window.location.href = "login.html";
  }
}

// Opretter en ny annonce
function createProduct(event) {
  event.preventDefault();

  if (!isLoggedIn()) {
    alert("Du skal være logget ind for at oprette en annonce.");
    window.location.href = "login.html";
    return;
  }

  let name = document.getElementById("productName").value;
  let price = document.getElementById("productPrice").value;
  let location = document.getElementById("productLocation").value;
  let category = document.getElementById("productCategory").value;
  let image = document.getElementById("productImage").value;
  let description = document.getElementById("productDescription").value;
  let message = document.getElementById("sellMessage");

  if (
    name === "" ||
    price === "" ||
    location === "" ||
    category === "" ||
    image === "" ||
    description === ""
  ) {
    message.textContent = "Du skal udfylde alle felter.";
    message.style.color = "red";
    return;
  }

  let products = getProducts();

  let newProduct = {
    id: Date.now(),
    name: name,
    price: price,
    location: location,
    category: category,
    image: image,
    description: description,
    seller: getCurrentUser()
  };

  products.push(newProduct);
  saveProducts(products);

  message.textContent = "Annonce oprettet!";
  message.style.color = "green";

  document.getElementById("productName").value = "";
  document.getElementById("productPrice").value = "";
  document.getElementById("productLocation").value = "";
  document.getElementById("productCategory").value = "";
  document.getElementById("productImage").value = "";
  document.getElementById("productDescription").value = "";
}


// =====================================
// 3. FAVORITTER
// =====================================

// Hver bruger får sin egen favorit-liste
function getFavoritesKey() {
  let user = getCurrentUser();
  return "favorites_" + user;
}

// Henter favoritter for den bruger der er logget ind
function getFavorites() {
  if (!isLoggedIn()) {
    return [];
  }

  let favorites = localStorage.getItem(getFavoritesKey());

  if (favorites) {
    return JSON.parse(favorites);
  }

  return [];
}

// Gemmer favoritter
function saveFavorites(favorites) {
  if (!isLoggedIn()) return;
  localStorage.setItem(getFavoritesKey(), JSON.stringify(favorites));
}

// Tilføj eller fjern favorit
function toggleFavorite(productId) {
  if (!isLoggedIn()) {
    alert("Du skal være logget ind for at gemme favoritter.");
    window.location.href = "login.html";
    return;
  }

  let favorites = getFavorites();

  if (favorites.includes(productId)) {
    favorites = favorites.filter(id => id !== productId);
    saveFavorites(favorites);
    alert("Produktet er fjernet fra favoritter.");
  } else {
    favorites.push(productId);
    saveFavorites(favorites);
    alert("Produktet er tilføjet til favoritter.");
  }

  loadSingleProduct();
}

// Fjerner favorit fra favoritsiden
function removeFavorite(productId) {
  if (!isLoggedIn()) return;

  let favorites = getFavorites();
  favorites = favorites.filter(id => id !== productId);

  saveFavorites(favorites);
  loadFavoritesPage();
}


// =====================================
// 4. KØB / CHECKOUT
// =====================================

// Sender brugeren til checkout
function goToCheckout(productId) {
  if (!isLoggedIn()) {
    alert("Du skal være logget ind for at købe noget.");
    window.location.href = "login.html";
    return;
  }

  window.location.href = "checkout.html?id=" + productId;
}

// Gennemfører købet
function completePurchase(event, productId) {
  event.preventDefault();

  let fullName = document.getElementById("fullName").value;
  let address = document.getElementById("address").value;
  let cardNumber = document.getElementById("cardNumber").value;
  let message = document.getElementById("checkoutMessage");

  if (fullName === "" || address === "" || cardNumber === "") {
    message.textContent = "Du skal udfylde alle felter.";
    message.style.color = "red";
    return;
  }

  let product = getProductById(productId);

  message.textContent = "Tak for dit køb af " + product.name + "!";
  message.style.color = "green";
}


// =====================================
// 5. SLET ANNONCER
// =====================================

// Viser brugerens egne annoncer
function loadMyAdsPage() {
  let container = document.getElementById("myAdsContainer");
  if (!container) return;

  if (!isLoggedIn()) {
    container.innerHTML = "<p>Du skal være logget ind for at se dine annoncer.</p>";
    return;
  }

  let currentUser = getCurrentUser();
  let products = getProducts();
  let myProducts = products.filter(product => product.seller === currentUser);

  container.innerHTML = "";

  if (myProducts.length === 0) {
    container.innerHTML = "<p>Du har ingen annoncer endnu.</p>";
    return;
  }

  myProducts.forEach(product => {
    container.innerHTML += `
      <div class="product-card">
        <img src="${product.image}" alt="${product.name}">
        <div class="product-info">
          <h3>${product.name}</h3>
          <p class="price">${product.price} kr.</p>
          <p>${product.category}</p>
          <p class="location">📍 ${product.location}</p>
          <a href="product.html?id=${product.id}" class="card-btn">Se annonce</a>
          <button class="remove-btn" onclick="deleteProduct(${product.id})">Slet annonce</button>
        </div>
      </div>
    `;
  });
}

// Sletter annonce
function deleteProduct(productId) {
  if (!isLoggedIn()) return;

  let product = getProductById(productId);

  if (!product) {
    alert("Annonce ikke fundet.");
    return;
  }

  if (product.seller !== getCurrentUser()) {
    alert("Du kan kun slette dine egne annoncer.");
    return;
  }

  let products = getProducts().filter(product => product.id !== productId);
  saveProducts(products);

  removeProductFromAllFavorites(productId);

  alert("Annonce slettet.");
  loadMyAdsPage();
}

// Fjerner slettet annonce fra alle favoritlister
function removeProductFromAllFavorites(productId) {
  let keys = Object.keys(localStorage);

  keys.forEach(key => {
    if (key.startsWith("favorites_")) {
      let favorites = JSON.parse(localStorage.getItem(key)) || [];
      favorites = favorites.filter(id => id !== productId);
      localStorage.setItem(key, JSON.stringify(favorites));
    }
  });
}


// =====================================
// 6. LOAD SIDER
// =====================================

// Indlæser alle produkter på buy.html
function loadProductsPage() {
  let container = document.getElementById("productsContainer");
  if (!container) return;

  let products = getProducts();

  let searchInput = document.getElementById("searchInput");
  let searchText = "";

  if (searchInput) {
    searchText = searchInput.value.toLowerCase();
  }

  // Henter kategori fra URL
  let params = new URLSearchParams(window.location.search);
  let selectedCategory = params.get("category");

  let filteredProducts = products.filter(product => {
    let matchesSearch =
      product.name.toLowerCase().includes(searchText) ||
      product.category.toLowerCase().includes(searchText) ||
      product.location.toLowerCase().includes(searchText);

    let matchesCategory =
      !selectedCategory || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  container.innerHTML = "";

  if (filteredProducts.length === 0) {
    container.innerHTML = "<p>Ingen annoncer fundet.</p>";
    return;
  }

  filteredProducts.forEach(product => {
    container.innerHTML += `
      <div class="product-card">
        <img src="${product.image}" alt="${product.name}">
        <div class="product-info">
          <h3>${product.name}</h3>
          <p class="price">${product.price} kr.</p>
          <p>${product.category}</p>
          <p class="location">📍 ${product.location}</p>
          <a href="product.html?id=${product.id}" class="card-btn">Se annonce</a>
        </div>
      </div>
    `;
  });
}

// Indlæser én annonce på product.html
function loadSingleProduct() {
  let container = document.getElementById("singleProductContainer");
  if (!container) return;

  let params = new URLSearchParams(window.location.search);
  let productId = params.get("id");
  let product = getProductById(productId);

  if (!product) {
    container.innerHTML = "<p>Annonce ikke fundet.</p>";
    return;
  }

  let favoriteButtonText = "Tilføj til favorit";

  if (isLoggedIn() && getFavorites().includes(product.id)) {
    favoriteButtonText = "Fjern fra favorit";
  }

  container.innerHTML = `
    <div class="single-product-card">
      <img src="${product.image}" alt="${product.name}" class="single-product-image">
      <div class="single-product-info">
        <h1>${product.name}</h1>
        <p class="price">${product.price} kr.</p>
        <p><strong>Kategori:</strong> ${product.category}</p>
        <p><strong>By:</strong> ${product.location}</p>
        <p><strong>Sælger:</strong> ${product.seller}</p>
        <p><strong>Beskrivelse:</strong> ${product.description}</p>

        <div class="single-product-buttons">
          <button class="login-btn" onclick="goToCheckout(${product.id})">Køb</button>
          <button class="secondary-btn" onclick="toggleFavorite(${product.id})">${favoriteButtonText}</button>
        </div>
      </div>
    </div>
  `;
}

// Indlæser favoritter
function loadFavoritesPage() {
  let container = document.getElementById("favoritesContainer");
  if (!container) return;

  if (!isLoggedIn()) {
    container.innerHTML = "<p>Du skal være logget ind for at se favoritter.</p>";
    return;
  }

  let favorites = getFavorites();
  let products = getProducts();
  let favoriteProducts = products.filter(product => favorites.includes(product.id));

  container.innerHTML = "";

  if (favoriteProducts.length === 0) {
    container.innerHTML = "<p>Du har ingen favoritter endnu.</p>";
    return;
  }

  favoriteProducts.forEach(product => {
    container.innerHTML += `
      <div class="product-card">
        <img src="${product.image}" alt="${product.name}">
        <div class="product-info">
          <h3>${product.name}</h3>
          <p class="price">${product.price} kr.</p>
          <p class="location">📍 ${product.location}</p>
          <a href="product.html?id=${product.id}" class="card-btn">Se annonce</a>
          <button class="remove-btn" onclick="removeFavorite(${product.id})">Fjern favorit</button>
        </div>
      </div>
    `;
  });
}

// Indlæser checkout-side
function loadCheckoutPage() {
  let container = document.getElementById("checkoutContainer");
  if (!container) return;

  if (!isLoggedIn()) {
    container.innerHTML = "<p>Du skal være logget ind for at købe noget.</p>";
    return;
  }

  let params = new URLSearchParams(window.location.search);
  let productId = params.get("id");
  let product = getProductById(productId);

  if (!product) {
    container.innerHTML = "<p>Produkt ikke fundet.</p>";
    return;
  }

  container.innerHTML = `
    <div class="checkout-card">
      <h1>Checkout</h1>
      <div class="checkout-product">
        <img src="${product.image}" alt="${product.name}" class="checkout-image">
        <div>
          <h2>${product.name}</h2>
          <p class="price">${product.price} kr.</p>
          <p><strong>Sælger:</strong> ${product.seller}</p>
          <p><strong>By:</strong> ${product.location}</p>
        </div>
      </div>

      <form onsubmit="completePurchase(event, ${product.id})" class="checkout-form">
        <label for="fullName">Fulde navn</label>
        <input type="text" id="fullName" placeholder="Skriv dit navn">

        <label for="address">Adresse</label>
        <input type="text" id="address" placeholder="Skriv din adresse">

        <label for="cardNumber">Kortnummer</label>
        <input type="text" id="cardNumber" placeholder="1234 5678 9012 3456">

        <button type="submit" class="login-btn">Bekræft køb</button>
      </form>

      <p id="checkoutMessage"></p>
    </div>
  `;
}