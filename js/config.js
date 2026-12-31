// SỬA THÔNG TIN SHOP, SẢN PHẨM, GIÁ, ẢNH Ở FILE NÀY
const SHOP = { name: "Xưởng In 3D", zalo: "[số Zalo của shop]" };

// Mỗi mục có 3 ảnh trong thư mục images/<id>/
const photos = id => [1, 2, 3].map(n => `images/${id}/${n}.jpg`);

const PRODUCTS = [
  { id: "binh", name: "Bình hoa xoắn", price: 120000, info: "Cao 180 mm, cắm hoa khô", images: photos("binh") },
  { id: "chau", name: "Chậu cây mini", price: 65000, info: "Đường kính 90 mm", images: photos("chau") },
  { id: "den", name: "Đèn ngủ tròn", price: 220000, info: "Đường kính 140 mm, chưa gồm bóng LED", images: photos("den") },
  { id: "dt", name: "Giá đỡ điện thoại", price: 45000, info: "Vừa điện thoại dày đến 12 mm", images: photos("dt") },
  { id: "day", name: "Kẹp gom dây", price: 30000, info: "4 khe, dài 100 mm", images: photos("day") },
  { id: "moc", name: "Móc khóa khắc tên", price: 25000, info: "Ghi tên cần khắc ở ô ghi chú", images: photos("moc") }
];

const COLORS = [["Cam", "#ef6c2f"], ["Xanh dương", "#2f6fe0"], ["Xanh lá", "#2f9e6e"], ["Hồng", "#e0608f"], ["Xám", "#7d8794"]];

// Hàm dùng chung
const $ = s => document.querySelector(s);
const money = n => n.toLocaleString("vi-VN") + " đ";
const getProduct = id => PRODUCTS.find(p => p.id === id);
