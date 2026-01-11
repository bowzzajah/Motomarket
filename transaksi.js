const metodeDetail = {
  bca: { nama: "Bank BCA", no: "1234567890", an: "MotoMarket Official" },
  bri: { nama: "Bank BRI", no: "9876543210", an: "MotoMarket Official" },
  bni: { nama: "Bank BNI", no: "1122334455", an: "MotoMarket Official" },
  mandiri: { nama: "Bank Mandiri", no: "1357924680", an: "MotoMarket Official" },
  dana: { nama: "DANA", no: "081234567890", an: "MotoMarket" },
  gopay: { nama: "GoPay", no: "081398765432", an: "MotoMarket" },
  ovo: { nama: "OVO", no: "081122334455", an: "MotoMarket" }
};

const product =
  JSON.parse(localStorage.getItem("selectedProduct")) ||
  JSON.parse(localStorage.getItem("products"))?.[
    localStorage.getItem("checkoutProduct")
  ];

const user =
  JSON.parse(localStorage.getItem("user")) ||
  localStorage.getItem("currentUser");

if (!product || !user) {
  alert("Data transaksi tidak ditemukan!");
  window.location.href = "home.html";
}

document.getElementById("img").src = product.gambar;
document.getElementById("judul").innerText = product.judul;
document.getElementById("deskripsi").innerText = product.deskripsi;

const harga = Number(product.harga);
const dp = Math.round(harga * 0.3);
const sisa = harga - dp;

document.getElementById("harga").innerText = harga.toLocaleString("id-ID");
document.getElementById("dp").value = "Rp " + dp.toLocaleString("id-ID");
document.getElementById("pelunasan").value = "Rp " + sisa.toLocaleString("id-ID");
document.getElementById("total").innerText = harga.toLocaleString("id-ID");

let transaksiAktif = JSON.parse(localStorage.getItem("transaksiAktif"));

if (transaksiAktif && transaksiAktif.status === "Menunggu Pelunasan") {
  document.getElementById("btnDP").disabled = true;
  document.getElementById("btnPelunasan").disabled = false;
  document.getElementById("total").innerText = sisa.toLocaleString("id-ID");
  tampilkanInfo(transaksiAktif.metodeDP);
}

function tampilkanInfo(metode) {
  const info = metodeDetail[metode];
  if (!info) return;

  document.getElementById("infoPembayaran").innerHTML = `
    <small>
      <b>${info.nama}</b><br>
      No: ${info.no}<br>
      A/N: ${info.an}
    </small><br><br>
  `;
}

function bayarDP() {
  const metode = document.getElementById("metode").value;
  if (!metode) return alert("Pilih metode pembayaran!");

  transaksiAktif = {
    produk: product.judul,
    produkId: product.id || "-",
    pembeli: user.nama || user,
    harga: harga,
    dp: dp,
    sisaPelunasan: sisa,
    metodeDP: metode,
    status: "Menunggu Pelunasan",
    tanggalDP: new Date().toLocaleString("id-ID")
  };

  localStorage.setItem("transaksiAktif", JSON.stringify(transaksiAktif));

  tampilkanInfo(metode);
  document.getElementById("total").innerText = sisa.toLocaleString("id-ID");

  alert("✅ DP BERHASIL DIBAYAR\nStatus: Menunggu Pelunasan");

  document.getElementById("btnDP").disabled = true;
  document.getElementById("btnPelunasan").disabled = false;
}

function bayarPelunasan() {
  const metode = document.getElementById("metode").value;
  if (!metode) return alert("Pilih metode pembayaran!");

  transaksiAktif.metodePelunasan = metode;
  transaksiAktif.status = "Lunas";
  transaksiAktif.tanggalPelunasan = new Date().toLocaleString("id-ID");

  const transaksi = JSON.parse(localStorage.getItem("transaksi")) || [];
  transaksi.push(transaksiAktif);

  localStorage.setItem("transaksi", JSON.stringify(transaksi));
  localStorage.removeItem("transaksiAktif");

  alert("🎉 PEMBAYARAN LUNAS!\nTerima kasih telah bertransaksi di MotoMarket");
  window.location.href = "home.html";
}

function logout() {
  localStorage.removeItem("user");
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
}
