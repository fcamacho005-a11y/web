// =============================
// Obras iniciales
// =============================
const animals = [
  { name: "León", habitat: "Óleo sobre lienzo", price: "$12,000 USD", img: "https://upload.wikimedia.org/wikipedia/commons/7/73/Lion_waiting_in_Namibia.jpg" },
  { name: "Oso Polar", habitat: "Óleo sobre lienzo", price: "$9,800 USD", img: "https://okdiario.com/img/2023/01/31/los-datos-mas-sorprendentes-del-oso-polar.jpg" },
  { name: "Panda Gigante", habitat: "Óleo sobre lienzo", price: "$14,200 USD", img: "https://upload.wikimedia.org/wikipedia/commons/0/0f/Grosser_Panda.JPG" }
];

const container = document.getElementById("animalsContainer");
const cart = document.getElementById("cart");
const cartCount = document.getElementById("cartCount");
let totalItems = 0;

// Renderizar una obra
function renderCard(animal) {
  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <img src="${animal.img}" alt="${animal.name}">
    <h3>${animal.name}</h3>
    <p>${animal.habitat}</p>
    <p class="price">${animal.price}</p>
    <input type="number" min="1" value="1" class="form-control mb-2 quantity-input">
    <button class="buy-btn">Adquirir obra</button>
  `;

  container.appendChild(card);
}

// Renderizar todas las obras iniciales
animals.forEach(renderCard);

// =============================
// Carrito de compras
// =============================
container.addEventListener("click", (e) => {
  if (e.target.classList.contains("buy-btn")) {
    const card = e.target.closest(".card");
    const obra = card.querySelector("h3").textContent;
    const qty = parseInt(card.querySelector(".quantity-input").value);

    if (qty > 0) {
      totalItems += qty;
      cartCount.textContent = totalItems;

      const li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between align-items-center";
      li.textContent = `${obra} (x${qty})`;

      const removeBtn = document.createElement("button");
      removeBtn.textContent = "Eliminar";
      removeBtn.className = "btn btn-sm btn-danger ms-2";

      removeBtn.addEventListener("click", () => {
        totalItems -= qty;
        if (totalItems < 0) totalItems = 0;
        cartCount.textContent = totalItems;
        li.remove();
      });

      li.appendChild(removeBtn);
      cart.appendChild(li);
    }
  }
});

// =============================
// Agregar nueva obra desde URL
// =============================
const addImageBtn = document.getElementById("addImageBtn");
const imageUrl = document.getElementById("imageUrl");
const imageTitle = document.getElementById("imageTitle");
const imagePrice = document.getElementById("imagePrice");
const urlError = document.getElementById("urlError");

addImageBtn.addEventListener("click", () => {
  const url = imageUrl.value.trim();
  const title = imageTitle.value.trim() || "Obra sin título";
  const price = imagePrice.value.trim() || "Precio no definido";

  if (!url.match(/^https?:\/\/.+\.(jpg|jpeg|png|gif)$/i)) {
    urlError.classList.remove("d-none");
    return;
  }

  urlError.classList.add("d-none");

  const newAnimal = {
    name: title,
    habitat: "Óleo sobre lienzo",
    price: price,
    img: url
  };

  renderCard(newAnimal);

  imageUrl.value = "";
  imageTitle.value = "";
  imagePrice.value = "";
});

// =============================
// Lista de tareas (Sesión 24)
// =============================
const taskList = document.getElementById("taskList");
const addTaskBtn = document.getElementById("addTaskBtn");
const newTaskInput = document.getElementById("newTaskInput");
const removeTaskBtn = document.getElementById("removeTaskBtn");
let taskCounter = 4;

// Agregar tarea
addTaskBtn.addEventListener("click", () => {
  const text = newTaskInput.value.trim();
  if (text) {
    const li = document.createElement("li");
    li.className = "list-group-item";
    li.id = "task" + taskCounter++;
    li.textContent = text;
    taskList.appendChild(li);
    newTaskInput.value = "";
  }
});

// Eliminar primera tarea
removeTaskBtn.addEventListener("click", () => {
  if (taskList.firstElementChild) {
    taskList.firstElementChild.remove();
  }
});

// =============================
// Pago en carrito
// =============================
const payBtn = document.getElementById("payBtn");

payBtn.addEventListener("click", () => {
  if (totalItems === 0) {
    alert("⚠️ El carrito está vacío, agrega productos primero.");
  } else {
    alert("✅ Pago exitoso, gracias por tu compra.");
    // Reiniciar carrito
    cart.innerHTML = "";
    totalItems = 0;
    cartCount.textContent = totalItems;
  }
});

// Fondo dinámico con mousemove en tonos dorados
document.body.addEventListener('mousemove', function(e) {
  const x = e.clientX / window.innerWidth;
  const y = e.clientY / window.innerHeight;

  // Tonos dorados dinámicos
  const hueBase = 45; // dorado principal
  const hue1 = hueBase + Math.round(x * 20);  // cambia en eje X
  const hue2 = hueBase + Math.round(y * 20);  // cambia en eje Y

  // Degradado con saturación y luminosidad variables
  const color1 = `hsl(${hue1}, 85%, ${40 + y * 20}%)`;
  const color2 = `hsl(${hue2}, 95%, ${50 + x * 20}%)`;

  document.body.style.background = `linear-gradient(135deg, ${color1}, ${color2})`;
});

