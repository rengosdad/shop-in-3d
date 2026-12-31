// ĐẶT HÀNG: tạo nội dung đơn và chép để gửi qua Zalo
$("#form").onsubmit = e => {
  e.preventDefault();
  if (!cart.length) {
    $("#msg").textContent = "Hãy thêm ít nhất một sản phẩm vào giỏ.";
    return;
  }
  $("#msg").textContent = "";
  const lines = cart.map(l => {
    const p = getProduct(l.id);
    return `- ${p.name} (${l.color}) x${l.qty}: ${money(p.price * l.qty)}`;
  });
  $("#out").textContent = [
    `ĐƠN HÀNG - ${SHOP.name}`, ...lines,
    `Tạm tính: ${money(cartTotal())}`,
    `Người nhận: ${$("#name").value}`,
    `SĐT: ${$("#phone").value}`,
    `Địa chỉ: ${$("#addr").value}`,
    `Ghi chú: ${$("#note").value || "không"}`
  ].join("\n");
  $("#send").textContent = "Đơn chưa được gửi. Chép nội dung trên rồi gửi qua Zalo: " + SHOP.zalo;
  $("#result").hidden = false;
};

$("#form").oninput = () => $("#result").hidden = true;

$("#copy").onclick = () => {
  const fail = () => {
    getSelection().selectAllChildren($("#out"));
    $("#send").textContent = "Hãy tự chép phần đã bôi đen rồi gửi qua Zalo: " + SHOP.zalo;
  };
  navigator.clipboard
    ? navigator.clipboard.writeText($("#out").textContent).then(() => $("#send").textContent = "Đã chép. Dán vào Zalo: " + SHOP.zalo, fail)
    : fail();
};
