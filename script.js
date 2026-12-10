const products = [
  {id:1,name:"Ripple ceramic vase",category:"home",price:42,image:"https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=700&q=80",tag:"Bestseller"},
  {id:2,name:"Cloud knit throw",category:"home",price:68,image:"https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=700&q=80",tag:"New"},
  {id:3,name:"Daily tote — oat",category:"wear",price:54,image:"https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=700&q=80"},
  {id:4,name:"Cedar & sage candle",category:"wellness",price:28,image:"https://images.unsplash.com/photo-1602607204501-2e6c6d9d4b8e?auto=format&fit=crop&w=700&q=80",tag:"New"},
  {id:5,name:"Linen everyday shirt",category:"wear",price:82,image:"https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=700&q=80"},
  {id:6,name:"Sunday morning mug",category:"home",price:24,image:"https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=700&q=80"},
  {id:7,name:"Calm room mist",category:"wellness",price:32,image:"https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=700&q=80"},
  {id:8,name:"Soft rib socks — set",category:"wear",price:18,image:"https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?auto=format&fit=crop&w=700&q=80"}
];

const onPage = (selector) => document.querySelector(selector);
const grid = onPage("#product-grid");
const cart = new Map();
const drawer = onPage("#cart-drawer");
const checkout = onPage(".checkout");
const checkoutStatus = onPage("#checkout-status");
const search = onPage("#search-input");
const searchToggle = onPage(".search-toggle");
const filters = document.querySelectorAll(".filter");
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
let activeCategory = "all";
let toastTimer;

function element(tag, className, text) {
  const node = document.createElement(tag);
  node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function productImage(product, alt) {
  const image = document.createElement("img");
  image.src = product.image;
  image.alt = alt;
  image.loading = "lazy";
  image.decoding = "async";
  return image;
}

function renderProducts() {
  const query = search.value.trim().toLowerCase();
  const matches = products.filter((product) =>
    (activeCategory === "all" || product.category === activeCategory) &&
    product.name.toLowerCase().includes(query)
  );
  onPage("#result-count").textContent = `${matches.length} ${matches.length === 1 ? "piece" : "pieces"}`;
  grid.replaceChildren(...matches.map((product) => {
    const card = element("article", "product-card");
    const media = element("div", "product-image");
    const add = element("button", "quick-add", "+");
    add.type = "button";
    add.dataset.add = product.id;
    add.setAttribute("aria-label", `Add ${product.name} to bag`);
    media.append(productImage(product, product.name));
    if (product.tag) media.append(element("span", "tag", product.tag));
    media.append(add);
    const info = element("div", "product-info");
    info.append(element("h3", "", product.name), element("p", "", money.format(product.price)));
    card.append(media, info);
    return card;
  }));
  if (!matches.length) {
    grid.append(element("p", "no-results", "No products match your search."));
  }
}

function renderCart() {
  const cartItems = onPage("#cart-items");
  const items = products.filter((product) => cart.has(product.id));
  let quantity = 0;
  let total = 0;
  cartItems.replaceChildren(...items.map((product) => {
    const count = cart.get(product.id);
    quantity += count;
    total += product.price * count;
    const row = element("div", "cart-item");
    const info = document.createElement("div");
    const remove = element("button", "remove-item", "Remove");
    remove.type = "button";
    remove.dataset.remove = product.id;
    remove.setAttribute("aria-label", `Remove ${product.name}`);
    info.append(element("h3", "", product.name), element("p", "", `${money.format(product.price)} × ${count}`), remove);
    row.append(productImage(product, ""), info);
    return row;
  }));
  if (!quantity) cartItems.append(element("p", "empty-cart", "Your bag is empty."));
  onPage("#cart-count").textContent = quantity;
  onPage("#bag-number").textContent = `(${quantity})`;
  onPage("#cart-total").textContent = money.format(total);
  checkout.disabled = quantity === 0;
  checkoutStatus.textContent = "";
}

function setSearchOpen(open) {
  onPage("#product-search").classList.toggle("open", open);
  searchToggle.setAttribute("aria-expanded", String(open));
  if (open) search.focus();
  else searchToggle.focus();
}

grid.addEventListener("click", (event) => {
  const add = event.target.closest("[data-add]");
  if (!add) return;
  const id = Number(add.dataset.add);
  cart.set(id, (cart.get(id) ?? 0) + 1);
  renderCart();
  const toast = onPage("#toast");
  toast.textContent = `Added to your bag. ${onPage("#cart-count").textContent} total.`;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
    toast.textContent = "";
  }, 2200);
});

onPage("#cart-items").addEventListener("click", (event) => {
  const remove = event.target.closest("[data-remove]");
  if (!remove) return;
  const buttons = Array.from(drawer.querySelectorAll("[data-remove]"));
  const index = buttons.indexOf(remove);
  cart.delete(Number(remove.dataset.remove));
  renderCart();
  const remaining = drawer.querySelectorAll("[data-remove]");
  (remaining[index] ?? remaining[index - 1] ?? onPage(".close-drawer")).focus();
});

onPage(".cart-toggle").addEventListener("click", () => drawer.showModal());
onPage(".close-drawer").addEventListener("click", () => drawer.close());
drawer.addEventListener("click", (event) => {
  if (event.target !== drawer) return;
  const bounds = drawer.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right) drawer.close();
});
checkout.addEventListener("click", () => {
  checkoutStatus.textContent = "Checkout preview only. No order or payment was submitted.";
});

filters.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    filters.forEach((filter) => {
      const selected = filter === button;
      filter.classList.toggle("active", selected);
      filter.setAttribute("aria-pressed", String(selected));
    });
    renderProducts();
  });
});
searchToggle.addEventListener("click", () => setSearchOpen(searchToggle.getAttribute("aria-expanded") === "false"));
onPage("#close-search").addEventListener("click", () => setSearchOpen(false));
onPage("#product-search").addEventListener("keydown", (event) => {
  if (event.key === "Escape") setSearchOpen(false);
});
search.addEventListener("input", renderProducts);

onPage("#newsletter-form").addEventListener("submit", (event) => {
  event.preventDefault();
  event.currentTarget.reset();
  const status = onPage("#newsletter-status");
  status.classList.remove("sr-only");
  status.textContent = "Signup preview complete. Your email was cleared.";
});

renderProducts();
renderCart();
