document.addEventListener("DOMContentLoaded", function () {

  const ADMIN_PASSWORD = "tajna123";

  let prijave = JSON.parse(localStorage.getItem("prijave")) || [];

  const guestSection = document.getElementById("guestSection");
  const adminLogin = document.getElementById("adminLogin");
  const adminSection = document.getElementById("adminSection");

  const adminMsg = document.getElementById("adminMsg");
  const guestMsg = document.getElementById("guestMsg");

  const toggleStatusBtn = document.getElementById("toggleStatusBtn");
  const logoutBtn = document.getElementById("logoutBtn");

  const form = document.getElementById("karaokeForm");
  const playlistEl = document.getElementById("playlist");

  function showSections() {
    if (localStorage.getItem("role") === "admin") {
      guestSection.style.display = "none";
      adminLogin.style.display = "none";
      adminSection.style.display = "block";
    } else {
      guestSection.style.display = "block";
      adminLogin.style.display = "block";
      adminSection.style.display = "none";
    }
  }

  showSections();

  // ADMIN LOGIN
  document.getElementById("adminBtn").addEventListener("click", function () {
    const pass = document.getElementById("adminPass").value;

    if (pass === ADMIN_PASSWORD) {
      localStorage.setItem("role", "admin");
      location.reload();  // reload da se prikaže admin sekcija
    } else {
      adminMsg.textContent = "❌ Kriva lozinka!";
    }
  });

  // LOGOUT
  logoutBtn.addEventListener("click", function () {
    localStorage.setItem("role", "guest");
    location.reload();
  });

  // PRIJAVA PJESME
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (localStorage.getItem("status") === "CLOSED") {
      guestMsg.textContent = "Prijave su zatvorene.";
      return;
    }

    const table = document.getElementById("tableNumber").value;
    const song = document.getElementById("songName").value;

    prijave.push({ stol: table, pjesma: song });
    localStorage.setItem("prijave", JSON.stringify(prijave));

    guestMsg.textContent = "✅ Prijava poslana!";
    form.reset();
    prikaziPlaylistu();
  });

  function prikaziPlaylistu() {
    playlistEl.innerHTML = "";

    prijave.forEach((p, i) => {
      const li = document.createElement("li");
      li.textContent = `${i + 1}. Stol ${p.stol} – ${p.pjesma}`;

      const btnDelete = document.createElement("button");
      btnDelete.textContent = "Obriši";
      btnDelete.style.marginLeft = "10px";

      btnDelete.onclick = () => {
        prijave.splice(i, 1);
        localStorage.setItem("prijave", JSON.stringify(prijave));
        prikaziPlaylistu();
      };

      li.appendChild(btnDelete);
      playlistEl.appendChild(li);
    });

    const nextText = prijave.length > 0 ?
      `➡️ Sljedeći: Stol ${prijave[0].stol} – ${prijave[0].pjesma}` :
      "➡️ Sljedeći: —";

    document.getElementById("next").textContent = nextText;
    localStorage.setItem("nextText", nextText);
  }

  // PUSTI SLJEDEĆU
  document.getElementById("nextBtn").addEventListener("click", function () {
    if (localStorage.getItem("role") !== "admin") {
      alert("Samo admin može pustiti sljedeću!");
      return;
    }

    if (prijave.length === 0) {
      alert("Nema prijava!");
      return;
    }

    const sljedeca = prijave.shift();
    localStorage.setItem("prijave", JSON.stringify(prijave));
    prikaziPlaylistu();

    document.getElementById("now").textContent =
      `🎤 Sada pjeva: Stol ${sljedeca.stol} – ${sljedeca.pjesma}`;
    localStorage.setItem("nowText", document.getElementById("now").textContent);

    document.getElementById("player").innerHTML =
      `<p>🎶 Pusti pjesmu: ${sljedeca.pjesma}</p>`;
  });

  // OPEN/CLOSED
  toggleStatusBtn.addEventListener("click", function () {
    const current = localStorage.getItem("status") || "OPEN";
    const next = current === "OPEN" ? "CLOSED" : "OPEN";
    localStorage.setItem("status", next);
    alert("Status prijava: " + next);
  });

  prikaziPlaylistu();
});

