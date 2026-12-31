// ĐẶT HÀNG: ghi đơn vào Google Sheet, lỗi thì cho chép để gửi qua Zalo
const SHEET_URL = ""; // dán link Web app (kết thúc bằng /exec) vào giữa hai dấu ngoặc kép

const submitButton = $("#form button");
submitButton.textContent = "Đặt hàng";
let lastKey = "", lastId = "";

$("#form").onsubmit = async e => {
  e.preventDefault();
  if (!cart.length) {
    $("#msg").textContent = "Hãy thêm ít nhất một sản phẩm vào giỏ.";
    return;
  }
  const order = {
    name: $("#name").value,
    phone: $("#phone").value,
    addr: $("#addr").value,
    note: $("#note").value,
    total: cartTotal(),
    items: cart.map(l => `${getProduct(l.id).name} (${l.color}) x${l.qty}`).join("; ")
  };
  // Bấm gửi lại cùng một đơn thì giữ nguyên mã, Sheet không bị ghi trùng
  const key = JSON.stringify(order);
  if (key !== lastKey) { lastKey = key; lastId = "DH" + Date.now(); }
  order.id = lastId;

  const content = [
    `ĐƠN HÀNG ${order.id} - ${SHOP.name}`,
    `Sản phẩm: ${order.items}`,
    `Tạm tính: ${money(order.total)}`,
    `Người nhận: ${order.name}`,
    `SĐT: ${order.phone}`,
    `Địa chỉ: ${order.addr}`,
    `Ghi chú: ${order.note || "không"}`
  ].join("\n");

  submitButton.disabled = true;
  $("#msg").textContent = "Đang gửi đơn...";
  let ok = false;
  if (SHEET_URL) {
    try {
      const res = await fetch(SHEET_URL, { method: "POST", body: JSON.stringify(order) });
      ok = (await res.json()).ok === true;
    } catch (err) {}
  }
  submitButton.disabled = false;

  if (ok) {
    cart = [];
    drawCart();
    $("#form").reset();
    $("#msg").textContent = `Đã nhận đơn ${order.id}. Shop sẽ liên hệ với bạn.`;
  } else {
    $("#msg").textContent = "";
    $("#out").textContent = content;
    $("#send").textContent = "Chưa xác nhận được đơn. Hãy chép nội dung trên và gửi qua Zalo: " + SHOP.zalo;
    $("#result").hidden = false;
  }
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
