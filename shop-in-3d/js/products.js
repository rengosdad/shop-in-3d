// HIỂN THỊ SẢN PHẨM: 3 ảnh, chọn màu, nút thêm vào giỏ
$("#brand").textContent = SHOP.name;
$("#heroImg").src = PRODUCTS[0].images[0];

PRODUCTS.forEach(p => {
  let color = 0;
  const el = document.createElement("article");
  el.className = "item";
  el.innerHTML = `
    <div class="bed"><img class="main" src="${p.images[0]}" alt="${p.name}"></div>
    <div class="thumbs">${p.images.map((src, i) =>
      `<button type="button" aria-label="Ảnh ${i + 1}" aria-pressed="${i === 0}"><img src="${src}" alt=""></button>`).join("")}</div>
    <h3>${p.name}</h3><p class="mute">${p.info}</p>
    <div class="row"><div class="sw">${COLORS.map((c, i) =>
      `<button type="button" style="background:${c[1]}" aria-label="Màu ${c[0]}" aria-pressed="${i === 0}"></button>`).join("")}</div>
      <span class="mute cn">${COLORS[0][0]}</span></div>
    <div class="row"><span class="price">${money(p.price)}</span><button type="button" class="add">Thêm vào giỏ</button></div>`;

  const press = (list, n) => list.forEach((b, i) => b.setAttribute("aria-pressed", i === n));
  const thumbs = el.querySelectorAll(".thumbs button");
  const swatches = el.querySelectorAll(".sw button");

  thumbs.forEach((b, i) => b.onclick = () => {
    el.querySelector(".main").src = p.images[i];
    press(thumbs, i);
  });
  swatches.forEach((b, i) => b.onclick = () => {
    color = i;
    el.querySelector(".cn").textContent = COLORS[i][0];
    press(swatches, i);
  });
  el.querySelector(".add").onclick = e => {
    addToCart(p.id, COLORS[color][0]);
    e.target.textContent = "Đã thêm";
    setTimeout(() => e.target.textContent = "Thêm vào giỏ", 900);
  };
  $("#grid").append(el);
});
