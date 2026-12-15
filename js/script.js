const cardsSection = document.getElementById("cards");
const countEl = document.getElementById("count");
const currentYear = new Date().getFullYear();

function getAge(singer) {
  return currentYear - singer.year;
}

// פונקציה 1: יצירת כרטיס והוספתו ל-section
function createCard(singer, container) {
  const article = document.createElement("article");

  const h2 = document.createElement("h2");
  h2.textContent = singer.name;
  article.appendChild(h2);

  const meta = document.createElement("p");
  meta.className = "meta";
  const kind = singer.gentar === "female" ? "זמרת" : "זמר";
  meta.textContent = `${kind} | שנת לידה: ${singer.year} | גיל: ${getAge(singer)}`;
  article.appendChild(meta);

  const bio = document.createElement("p");
  bio.className = "bio";
  bio.textContent = singer.descripsion.trim();
  article.appendChild(bio);

  const img = document.createElement("img");
  img.src = singer.pic;
  img.alt = singer.name;
  img.width = 200;
  img.height = 200;
  article.appendChild(img);

  container.appendChild(article);
}

// פונקציה 2: הצגת הכרטיסים
function showCards(list, label) {
  cardsSection.innerHTML = "";
  list.forEach(singer => createCard(singer, cardsSection));
  countEl.textContent = `${label} (${list.length})`;
}

// סינונים
const filters = {
  btnAll:         { label: "כל הזמרים והזמרות", fn: () => true },
  btnFemale:      { label: "זמרות",              fn: s => s.gentar === "female" },
  btnMale:        { label: "זמרים",              fn: s => s.gentar === "male" },
  btnUnder30:     { label: "מתחת לגיל 30",       fn: s => getAge(s) < 30 },
  btnMaleOver30:  { label: "זמרים מעל גיל 30",   fn: s => s.gentar === "male" && getAge(s) > 30 },
  btnFemaleOver28:{ label: "זמרות מעל גיל 28",   fn: s => s.gentar === "female" && getAge(s) > 28 }
};

function applyFilter(id) {
  const { label, fn } = filters[id];
  showCards(singers.filter(fn), label);
  document.querySelectorAll(".filters button")
    .forEach(b => b.classList.toggle("active", b.id === id));
}

Object.keys(filters).forEach(id => {
  document.getElementById(id).addEventListener("click", () => applyFilter(id));
});

applyFilter("btnAll");
