// GIỎ HÀNG: thêm, bớt, tính tiền, lưu trên trình duyệt
let cart = [];
try { cart = JSON.parse(localStorage.getItem("cart")) || []; } catch (e) {}
cart = cart.filter(l => getProduct(l.id));

const cartTotal = () => cart.reduce((s, l) => s + getProduct(l.id).price * l.qty, 0);

function addToCart(id, color) {
  const line = cart.find(x => x.id === id && x.color === color);
  line ? line.qty++ : cart.push({ id, color, qty: 1 });
  drawCart();
}

function drawCart() {
  $("#cart").innerHTML = cart.length ? cart.map((l, i) => {
    const p = getProduct(l.id);
    return `<div class="line"><span>${p.name}<br><span class="mute">${l.color}, ${money(p.price)}</span></span>
      <span><button class="ghost" data-i="${i}" data-d="-1" aria-label="Bớt một">−</button> ${l.qty}
      <button class="ghost" data-i="${i}" data-d="1" aria-label="Thêm một">+</button></span></div>`;
  }).join("") : `<p class="mute">Giỏ đang trống. Bấm "Thêm vào giỏ" ở sản phẩm bạn thích.</p>`;
  $("#total").textContent = money(cartTotal());
  $("#count").textContent = cart.reduce((s, l) => s + l.qty, 0);
  $("#result").hidden = true;
  try { localStorage.setItem("cart", JSON.stringify(cart)); } catch (e) {}
}

$("#cart").onclick = e => {
  const b = e.target.closest("button");
  if (!b) return;
  const line = cart[b.dataset.i];
  line.qty += +b.dataset.d;
  if (line.qty < 1) cart.splice(b.dataset.i, 1);
  drawCart();
};

drawCart();
