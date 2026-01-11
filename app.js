
let allProducts = JSON.parse(localStorage.getItem("productsList")) || [];

    if (allProducts.length === 0) {
  allProducts = [
    {
      id: 3,
      judul: "Honda Vario 125 2021",
      harga: 16500000,
      deskripsi: "Motor bekas kondisi sangat baik. Mesin halus, pajak hidup.",
      gambar: "image/vario.jpg",
      user: "Admin"
    },
    {
      id: 4,
      judul: "Honda Scoopy 2020",
      harga: 13000000,
      deskripsi: "Motor matic irit dan nyaman. Surat lengkap.",
      gambar: "image/scoopy.jpg",
      user: "Admin"
    },
    {
      id: 5,
      judul: "Yamaha NMAX 155 2020",
      harga: 22000000,
      deskripsi: "Motor bekas touring. Mesin sehat dan body mulus.",
      gambar: "image/nmax.jpg",
      user: "Admin"
    },
    {
      id: 6,
      judul: "Honda CBR 150R 2019",
      harga: 26500000,
      deskripsi: "Motor sport bekas, tarikan responsif.",
      gambar: "image/cbr.jpg",
      user: "Admin"
    },
    {
      id: 7,
      judul: "Yamaha R15 V3 2019",
      harga: 24000000,
      deskripsi: "Sport fairing, mesin normal dan terawat.",
      gambar: "image/r15v3.jpg",
      user: "Admin"
    },

    {
      id: 8,
      judul: "Knalpot Racing ARM luster v2",
      harga: 1800000,
      deskripsi: "Knalpot racing bekas, suara halus dan tidak bocor.",
      gambar: "image/luster.jpg",
      user: "Admin"
    },
    {
      id: 9,
      judul: "Shockbreaker YSS Tabung",
      harga: 1200000,
      deskripsi: "Shock premium bekas, masih empuk.",
      gambar: "image/shock.jpg",
      user: "Admin"
    },
    {
      id: 10,
      judul: "Velg Racing VND Ring 14",
      harga: 1700000,
      deskripsi: "Velg ringan dan kuat. Bekas pakai wajar.",
      gambar: "image/velg.jpg",
      user: "Admin"
    },
    {
      id: 11,
      judul: "Ban Pirelli Diablo Rosso Sport",
      harga: 600000,
      deskripsi: "Ban sport bekas, tapak masih tebal, baru jalan 2 minggu.",
      gambar: "image/ban.jpg",
      user: "Admin"
    },
    {
      id: 12,
      judul: "Cakram Depan KTC",
      harga: 350000,
      deskripsi: "Cakram bekas, tidak peyang dan pakem.",
      gambar: "image/cakram.jpg",
      user: "Admin"
    },
  ];

  localStorage.setItem("productsList", JSON.stringify(allProducts));
}

let products = [...allProducts];

function renderProducts() {
  const list = document.getElementById("productList");
  if (!list) return;

  if (products.length === 0) {
    list.innerHTML = "<p>Produk tidak ditemukan</p>";
    return;
  }

  list.innerHTML = products.map(p => `
    <div class="card">
      <img 
        src="${p.gambar}" 
        alt="${p.judul}" 
        width="100%"
        onerror="this.src='https://cdn.pixabay.com/photo/2016/11/18/15/07/motorcycle-1836965_1280.jpg'"
      >
      <h4>${p.judul}</h4>
      <strong>Rp ${p.harga.toLocaleString("id-ID")}</strong>
      <p>${p.deskripsi}</p>
      <small>Posting oleh: ${p.user}</small><br><br>
      <button onclick="checkout(${p.id})">Beli</button>
    </div>
  `).join("");
}

function searchProduct() {
  const key = document.getElementById("searchInput").value.toLowerCase().trim();

  products = allProducts.filter(p =>
    p.judul.toLowerCase().includes(key) ||
    p.deskripsi.toLowerCase().includes(key) ||
    String(p.harga).includes(key)
  );

  renderProducts();
}

function checkout(id) {
  const product = allProducts.find(p => p.id === id);
  if (!product) {
    alert("Produk tidak ditemukan");
    return;
  }

  localStorage.setItem("selectedProduct", JSON.stringify(product));
  window.location.href = "transaksi.html";
}

document.addEventListener("DOMContentLoaded", renderProducts);
