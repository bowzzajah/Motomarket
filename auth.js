
function getUser() {
  return JSON.parse(localStorage.getItem("user"));
}

function isLogin() {
  return localStorage.getItem("isLogin") === "true";
}


document.getElementById("registerForm")?.addEventListener("submit", function (e) {
  e.preventDefault();

  const nama = document.getElementById("regNama").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const hp = document.getElementById("regHp").value.trim();
  const password = document.getElementById("regPassword").value;

  if (!nama || !email || !hp || !password) {
    alert("Semua data wajib diisi!");
    return;
  }

  const user = {
    nama,
    email,
    hp,
    password
  };

  localStorage.setItem("user", JSON.stringify(user));
  localStorage.setItem("isLogin", "true");

  alert("Registrasi berhasil!");
  window.location.href = "index.html";
});


document.getElementById("loginForm")?.addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;

  const user = getUser();

  if (!user) {
    alert("User belum terdaftar!");
    return;
  }

  if (user.email !== email || user.password !== password) {
    alert("Email atau password salah!");
    return;
  }

  localStorage.setItem("isLogin", "true");

  alert("Login berhasil!");
  window.location.href = "home.html";
});


function cekLogin() {
  if (!isLogin()) {
    alert("Silakan login terlebih dahulu");
    window.location.href = "index.html";
  }
}


function logout() {
  localStorage.removeItem("isLogin");
  localStorage.removeItem("user");
  window.location.href = "index.html";
}
