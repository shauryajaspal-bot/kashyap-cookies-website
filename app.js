(function () {
  "use strict";

  var WHATSAPP = "919039388696";
  var cart = {}; // product id -> { name, price, qty }

  var cartOpenBtn = document.getElementById("cartOpen");
  var cartCloseBtn = document.getElementById("cartClose");
  var drawer = document.getElementById("cartDrawer");
  var overlay = document.getElementById("cartOverlay");
  var itemsEl = document.getElementById("cartItems");
  var countEl = document.getElementById("cartCount");
  var drawerCountEl = document.getElementById("drawerCount");
  var subtotalEl = document.getElementById("subtotal");
  var checkoutBtn = document.getElementById("checkout");
  var form = document.getElementById("preorderForm");
  var dateInput = document.getElementById("f-date");
  var yearEl = document.getElementById("year");
  var lastFocus = null;

  function money(n) {
    return "₹" + n.toLocaleString("en-IN");
  }

  // Local calendar date as YYYY-MM-DD (toISOString would use UTC and can show the wrong day in India).
  function localISODate(d) {
    var mm = String(d.getMonth() + 1);
    var dd = String(d.getDate());
    return d.getFullYear() + "-" + (mm.length < 2 ? "0" + mm : mm) + "-" + (dd.length < 2 ? "0" + dd : dd);
  }

  function activeLines() {
    return Object.keys(cart)
      .map(function (id) { return cart[id]; })
      .filter(function (line) { return line.qty > 0; });
  }

  function subtotalOf(lines) {
    return lines.reduce(function (sum, line) { return sum + line.price * line.qty; }, 0);
  }

  function renderCart() {
    var lines = activeLines();
    var count = lines.reduce(function (sum, line) { return sum + line.qty; }, 0);

    countEl.textContent = String(count);
    drawerCountEl.textContent = "(" + count + ")";
    subtotalEl.textContent = money(subtotalOf(lines));
    checkoutBtn.disabled = lines.length === 0;

    itemsEl.textContent = "";
    if (!lines.length) {
      var empty = document.createElement("p");
      empty.className = "empty-cart";
      empty.textContent = "Your bag is waiting for something sweet.";
      itemsEl.appendChild(empty);
      return;
    }

    lines.forEach(function (line) {
      var row = document.createElement("div");
      row.className = "cart-line";

      var info = document.createElement("div");
      var name = document.createElement("b");
      name.textContent = line.name;
      var price = document.createElement("small");
      price.textContent = money(line.price) + " / box";
      info.appendChild(name);
      info.appendChild(price);

      var controls = document.createElement("div");
      controls.className = "qty-controls";
      var minus = document.createElement("button");
      minus.type = "button";
      minus.setAttribute("data-qty", line.id);
      minus.setAttribute("data-delta", "-1");
      minus.setAttribute("aria-label", "Remove one " + line.name);
      minus.textContent = "−";
      var qty = document.createElement("b");
      qty.textContent = String(line.qty);
      var plus = document.createElement("button");
      plus.type = "button";
      plus.setAttribute("data-qty", line.id);
      plus.setAttribute("data-delta", "1");
      plus.setAttribute("aria-label", "Add one " + line.name);
      plus.textContent = "+";
      controls.appendChild(minus);
      controls.appendChild(qty);
      controls.appendChild(plus);

      row.appendChild(info);
      row.appendChild(controls);
      itemsEl.appendChild(row);
    });
  }

  function addItem(btn) {
    var id = btn.getAttribute("data-add");
    var name = btn.getAttribute("data-name");
    var price = Number(btn.getAttribute("data-price"));
    if (!id || !name || !(price > 0)) return;

    if (!cart[id]) cart[id] = { id: id, name: name, price: price, qty: 0 };
    cart[id].qty += 1;
    renderCart();
    openDrawer();
  }

  function changeQty(id, delta) {
    var line = cart[id];
    if (!line) return;
    line.qty = Math.max(0, line.qty + delta);
    renderCart();
  }

  function openDrawer() {
    if (drawer.classList.contains("show")) return;
    lastFocus = document.activeElement;
    drawer.classList.add("show");
    overlay.classList.add("show");
    cartOpenBtn.setAttribute("aria-expanded", "true");
    cartCloseBtn.focus();
  }

  function closeDrawer() {
    if (!drawer.classList.contains("show")) return;
    drawer.classList.remove("show");
    overlay.classList.remove("show");
    cartOpenBtn.setAttribute("aria-expanded", "false");
    var back = lastFocus && document.body.contains(lastFocus) ? lastFocus : cartOpenBtn;
    back.focus();
  }

  function openWhatsApp(message) {
    window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(message), "_blank", "noopener");
  }

  // Event handling
  document.addEventListener("click", function (e) {
    var target = e.target;
    if (!(target instanceof Element)) return;

    var add = target.closest("[data-add]");
    if (add) {
      addItem(add);
      return;
    }

    var qty = target.closest("[data-qty]");
    if (qty) {
      changeQty(qty.getAttribute("data-qty"), Number(qty.getAttribute("data-delta")));
    }
  });

  cartOpenBtn.addEventListener("click", openDrawer);
  cartCloseBtn.addEventListener("click", closeDrawer);
  overlay.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeDrawer();
  });

  checkoutBtn.addEventListener("click", function () {
    var lines = activeLines();
    if (!lines.length) return;

    var items = lines.map(function (line) { return line.name + " x " + line.qty; }).join("\n");
    var message =
      "Hello Kashyap Cookies! I'd like to place an order:\n" +
      items + "\n" +
      "Estimated subtotal: " + money(subtotalOf(lines)) + "\n" +
      "Please confirm availability (3–5 days), delivery and payment details.";
    openWhatsApp(message);
  });

  // Date limit: pre-orders start from tomorrow (local time).
  var tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  dateInput.min = localISODate(tomorrow);

  function checkDate() {
    var tooSoon = dateInput.value !== "" && dateInput.value < dateInput.min;
    dateInput.setCustomValidity(tooSoon ? "Please pick a date from tomorrow onwards." : "");
  }
  dateInput.addEventListener("input", checkDate);
  dateInput.addEventListener("change", checkDate);

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    checkDate();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    var data = new FormData(form);
    var field = function (key) { return String(data.get(key) || "").trim(); };

    var message =
      "Hello Kashyap Cookies! I'd like to enquire about a pre-order.\n" +
      "Name: " + field("name") + "\n" +
      "Occasion: " + field("occasion") + "\n" +
      "Date: " + field("date") + "\n" +
      "Quantity: " + field("quantity") + "\n" +
      "Flavours: " + (field("flavours") || "Open to suggestions") + "\n" +
      "Customisation: " + (field("custom") || "None specified") + "\n" +
      "Please confirm availability, pricing and the applicable pre-order discount.";
    openWhatsApp(message);
  });

  yearEl.textContent = String(new Date().getFullYear());
  renderCart();
})();
