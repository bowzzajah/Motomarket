const chatBox = document.getElementById("chatBox");

function getChat() {
  return JSON.parse(localStorage.getItem("chat")) || [];
}

function saveChat(chat) {
  localStorage.setItem("chat", JSON.stringify(chat));
}

function loadChat() {
  chatBox.innerHTML = "";
  const chat = getChat();

  chat.forEach(item => {
    const div = document.createElement("div");
    div.className = `chat ${item.pengirim}`;
    div.innerHTML = `
      <p>${item.pesan}</p>
      <span class="time">${item.waktu}</span>
    `;
    chatBox.appendChild(div);
  });

  chatBox.scrollTop = chatBox.scrollHeight;
}

function kirimPesan() {
  const pesanInput = document.getElementById("pesan");
  const pesan = pesanInput.value.trim();
  if (!pesan) return;

  const chat = getChat();

  chat.push({
    pengirim: "user",
    pesan: pesan,
    waktu: new Date().toLocaleTimeString()
  });

 
  chat.push({
    pengirim: "seller",
    pesan: "Terima kasih, pesan Anda sudah kami terima ",
    waktu: new Date().toLocaleTimeString()
  });

  saveChat(chat);
  pesanInput.value = "";
  loadChat();
}

const transaksi = JSON.parse(localStorage.getItem("transaksi"));
if (transaksi) {
  const chat = getChat();

  
  const sudahAda = chat.some(c =>
    c.pesan.includes("menanyakan transaksi")
  );

  if (!sudahAda) {
    chat.push({
      pengirim: "user",
      pesan: `Saya ingin menanyakan transaksi tanggal ${transaksi.tanggal}`,
      waktu: new Date().toLocaleTimeString()
    });
    saveChat(chat);
  }
}

loadChat();
