// тут quest1, quest2 и тд  как в select
// статы по порядку сила, ловкость, выносливость и интеллект
const heroes = {
  quest1: {
    name: "Громила",
    color: "red",
    stats: [15, 8, 12, 3],
    items: [["Меч", "sword"], ["Щит", "shield"], ["Зелье здоровья", "potion"]],
    quest: "Победи дракона, который охраняет мост к замку."
  },
  quest2: {
    name: "Квакша",
    color: "green",
    stats: [7, 14, 9, 8],
    items: [["Кувшинка", "lotus"], ["Щит", "shield"], ["Ключ", "key"]],
    quest: "Найди ключ на дне пруда и освободи жителей затопленного замка."
  },
  quest3: {
    name: "Колобок",
    color: "purple",
    stats: [4, 12, 15, 7],
    items: [["Пшеница", "wheat"], ["Рюкзак", "bag"], ["Зелье здоровья", "potion"]],
    quest: "Обхитри лису и докатись до мельницы до заката."
  },
  quest4: {
    name: "Магистр",
    color: "blue",
    stats: [5, 10, 8, 15],
    items: [["Посох", "staff"], ["Гримуар", "book"], ["Зелье здоровья", "potion"]],
    quest: "Расколдуй ворота и зажги маяк на вершине башни."
  },
  quest5: {
    name: "Тень",
    color: "teal",
    stats: [9, 15, 6, 8],
    items: [["Кинжал", "dagger"], ["Ключ", "key"], ["Рюкзак", "bag"]],
    quest: "Прокрадись мимо стражи и верни украденную корону."
  }
};

const card = document.getElementById("card");
const select = document.getElementById("quest-select");
const stats = document.querySelectorAll("#attributes p");
const items = document.querySelectorAll(".inventory li");

function changeHero() {
  const hero = heroes[select.value];
  card.className = "card " + hero.color;
  card.querySelector("h1").textContent = hero.name;
  document.getElementById("quest-text").textContent = hero.quest;

  stats.forEach((row, i) => {
    row.querySelector("b").textContent = hero.stats[i];
    row.querySelector(".bar").style.setProperty("--value", hero.stats[i]);
  });

  items.forEach((item, i) => {
    const [name, icon] = hero.items[i];
    item.querySelector("span").textContent = name;
    item.querySelector("img").src = "images/" + icon + ".png";
  });
}

select.addEventListener("change", changeHero);
changeHero();

// тут active вешаю и на кнопку и на саму вкладку
const tabs = document.querySelectorAll(".tabs button");
tabs.forEach(button => {
  button.addEventListener("click", () => {
    for (const tab of tabs) {
      const active = tab === button;
      const panel = document.getElementById(tab.getAttribute("aria-controls"));
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-pressed", active);
      panel.classList.toggle("active", active);
    }
  });

  button.addEventListener("keydown", event => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      const other = button === tabs[0] ? tabs[1] : tabs[0];
      other.focus();
      other.click();
    }
  });
});

// опыт вынес отдельно чтоб при смене перса  не обнулялся
let xp = 0;
const experience = document.getElementById("experience");
document.getElementById("complete").addEventListener("click", () => {
  xp += 10;
  experience.textContent = xp;
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    experience.animate([{ transform: "scale(1.5)" }, { transform: "scale(1)" }], 250);
  }
});

// чтоб пока открыт квест нельзя было тыкать по карточке
const overlay = document.getElementById("overlay");
const questButton = document.getElementById("quest");
const closeButton = document.getElementById("close-alert");

function showQuest(open) {
  overlay.classList.toggle("active", open);
  card.inert = open;
  if (open) {
    closeButton.focus();
  } else {
    questButton.focus();
  }
}

questButton.addEventListener("click", () => showQuest(true));
closeButton.addEventListener("click", () => showQuest(false));
overlay.addEventListener("click", event => {
  if (event.target === overlay) showQuest(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && overlay.classList.contains("active")) {
    showQuest(false);
  }
});
