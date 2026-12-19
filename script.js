const CATS = {
  all:{n:"Всё подряд",e:"🎲"},
  anime:{n:"Аниме",e:"🌸"},
  movie:{n:"Фильмы",e:"🎬"},
  series:{n:"Сериалы",e:"📺"},
  cartoon:{n:"Мультфильмы",e:"🧸"},
  game:{n:"Игры",e:"🎮"}
};

const DATA = {
  anime:[
    ["Стальной алхимик: Братство",2009,"Приключения","Два брата ищут способ вернуть утраченное после неудачной алхимии."],
    ["Тетрадь смерти",2006,"Триллер","Школьник находит тетрадь, убивающую по имени, и начинает дуэль с гениальным сыщиком."],
    ["Атака титанов",2013,"Экшен","Человечество прячется за стенами от гигантов, но правда оказывается страшнее."],
    ["Ковбой Бибоп",1998,"Фантастика","Охотники за головами бороздят космос под джазовый саундтрек."],
    ["Врата Штейна",2011,"Фантастика","Чудаковатый учёный случайно создаёт способ отправлять сообщения в прошлое."],
    ["Унесённые призраками",2001,"Фэнтези","Девочка попадает в мир духов и должна спасти родителей."],
    ["Виолетта Эвергарден",2018,"Драма","Бывшая солдат учится понимать чувства, сочиняя письма за других."],
    ["Ванпанчмен",2015,"Комедия","Герой, побеждающий любого одним ударом, скучает по настоящему вызову."],
    ["Хантер х Хантер",2011,"Приключения","Мальчик отправляется на поиски отца и сдаёт экзамен охотников."],
    ["Твоё имя",2016,"Романтика","Двое подростков внезапно меняются телами и ищут друг друга."],
    ["Провожающая в последний путь Фрирен",2023,"Фэнтези","Эльфийка-маг вспоминает путешествие героев после их победы."],
    ["Моб Психо 100",2016,"Комедия","Школьник с огромной силой пытается жить обычной жизнью."],
    ["Волейбол!!",2014,"Спорт","Невысокий парень мечтает стать лучшим на площадке."],
    ["Семья шпиона",2022,"Комедия","Шпион, убийца и телепатка изображают обычную семью."]
  ],
  movie:[
    ["Интерстеллар",2014,"Фантастика","Экспедиция сквозь червоточину ради спасения человечества."],
    ["Побег из Шоушенка",1994,"Драма","История дружбы и надежды в стенах тюрьмы."],
    ["Начало",2010,"Триллер","Вор внедряет идеи в чужие сны, но сны выходят из-под контроля."],
    ["Паразиты",2019,"Триллер","Бедная семья постепенно проникает в дом богачей."],
    ["Криминальное чтиво",1994,"Криминал","Переплетённые истории бандитов и боксёров в Лос-Анджелесе."],
    ["Матрица",1999,"Фантастика","Хакер узнаёт, что привычный мир — симуляция."],
    ["Гладиатор",2000,"Экшен","Генерал, ставший рабом, мстит императору на арене."],
    ["Прочь",2017,"Ужасы","Визит к родителям девушки превращается в кошмар."],
    ["Бегущий по лезвию 2049",2017,"Фантастика","Блэйдраннер раскрывает тайну, способную изменить мир."],
    ["Амели",2001,"Романтика","Скромная официантка тайно делает людей счастливее."],
    ["Мальчишник в Вегасе",2009,"Комедия","Друзья просыпаются после гулянки и не помнят ничего."],
    ["Дюна",2021,"Фантастика","Юный наследник попадает на опасную планету со специей."],
    ["Зелёная миля",1999,"Драма","Надзиратель встречает заключённого с необычным даром."],
    ["Джон Уик",2014,"Экшен","Бывший киллер возвращается ради мести."]
  ],
  series:[
    ["Во все тяжкие",2008,"Драма","Учитель химии начинает производить наркотики."],
    ["Шерлок",2010,"Детектив","Современный Лондон и самый известный сыщик."],
    ["Игра престолов",2011,"Фэнтези","Борьба великих домов за Железный трон."],
    ["Очень странные дела",2016,"Фантастика","Исчезновение мальчика открывает дверь в иное измерение."],
    ["Чернобыль",2019,"Драма","Хроника катастрофы и тех, кто ликвидировал последствия."],
    ["Офис",2005,"Комедия","Будни сотрудников бумажной компании в формате мокьюментари."],
    ["Рик и Морти",2013,"Комедия","Безумный учёный и его внук путешествуют по вселенным."],
    ["Тьма",2017,"Фантастика","Исчезновения детей запускают цепочку событий во времени."],
    ["Мандалорец",2019,"Приключения","Одинокий охотник за головами и загадочный малыш."],
    ["Настоящий детектив",2014,"Детектив","Два детектива десятилетиями ищут одного убийцу."],
    ["Сёгун",2024,"Драма","Английский штурман попадает в самурайскую Японию."],
    ["Фарго",2014,"Криминал","Чёрная комедия о неожиданных преступлениях в тихом городе."]
  ],
  cartoon:[
    ["Шрек",2001,"Комедия","Ворчливый огр отправляется спасать принцессу."],
    ["Тайна Коко",2017,"Семейный","Мальчик попадает в мир мёртвых в День мертвецов."],
    ["Вверх",2009,"Приключения","Пожилой мужчина летит на воздушных шарах в Южную Америку."],
    ["ВАЛЛ-И",2008,"Фантастика","Робот-уборщик на пустой Земле находит друга."],
    ["Рататуй",2007,"Комедия","Крыса мечтает стать шеф-поваром в Париже."],
    ["Человек-паук: Через вселенные",2018,"Экшен","Майлз Моралес знакомится с другими пауками."],
    ["Головоломка",2015,"Семейный","Эмоции девочки управляют её жизнью изнутри."],
    ["Как приручить дракона",2010,"Фэнтези","Викинг-подросток дружит с драконом вопреки традициям."],
    ["Зверополис",2016,"Комедия","Крольчиха-полицейский и хитрый лис раскрывают дело."],
    ["Холодное сердце",2013,"Мюзикл","Сёстры, лёд и песня, которую знают все."]
  ],
  game:[
    ["The Witcher 3: Wild Hunt",2015,"RPG","Охотник на чудовищ ищет приёмную дочь в огромном мире."],
    ["Hades",2020,"Рогалик","Сын Аида пытается вырваться из подземного мира."],
    ["Stardew Valley",2016,"Симулятор","Уютная ферма, рыбалка и знакомства с жителями."],
    ["Portal 2",2011,"Головоломка","Пространственные загадки с порталами и ядовитым юмором."],
    ["Hollow Knight",2017,"Метроидвания","Рыцарь исследует мрачное подземное королевство жуков."],
    ["Disco Elysium",2019,"RPG","Детектив-алкоголик расследует убийство и собственное прошлое."],
    ["Celeste",2018,"Платформер","Сложное восхождение на гору и борьба с тревогой."],
    ["Red Dead Redemption 2",2018,"Экшен","Банда на Диком Западе в эпоху заката бандитов."],
    ["Minecraft",2011,"Песочница","Строй, добывай ресурсы и выживай в блочном мире."],
    ["Elden Ring",2022,"Экшен-RPG","Открытый мир и сложные битвы от создателей Dark Souls."],
    ["Baldur's Gate 3",2023,"RPG","Партия героев против загадочной угрозы, множество решений."],
    ["It Takes Two",2021,"Кооператив","Супруги в теле кукол проходят игру вдвоём."],
    ["Slay the Spire",2017,"Карточная","Собери колоду и поднимись на вершину башни."],
    ["Among Us",2018,"Кооператив","Найди предателя на космическом корабле."]
  ]
};

const $ = id => document.getElementById(id);
const store = {
  get(k,d){ try{ return JSON.parse(localStorage.getItem(k)) ?? d }catch(e){ return d } },
  set(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)) }catch(e){} }
};

let cat = "all", genre = "all", current = null, rolling = false;
let seen = new Set(), hist = store.get("hist",[]), saved = store.get("saved",[]), skipped = new Set(store.get("skipped",[]));

const pool = () => {
  const keys = cat==="all" ? Object.keys(DATA) : [cat];
  return keys.flatMap(k => DATA[k].map(x => ({k, t:x[0], y:x[1], g:x[2], d:x[3]})));
};

function buildCats(){
  $("cats").innerHTML = "";
  Object.entries(CATS).forEach(([k,v]) => {
    const b = document.createElement("button");
    b.className = "chip"; b.textContent = v.e+" "+v.n;
    b.setAttribute("aria-pressed", k===cat);
    b.onclick = () => { cat = k; genre = "all"; seen.clear(); buildCats(); buildGenres(); };
    $("cats").appendChild(b);
  });
}
function buildGenres(){
  const gs = [...new Set(pool().map(x=>x.g))].sort((a,b)=>a.localeCompare(b,"ru"));
  const s = $("genre"); s.innerHTML = "";
  [["all","Любой жанр"],...gs.map(g=>[g,g])].forEach(([v,t]) => {
    const o = document.createElement("option"); o.value = v; o.textContent = t; s.appendChild(o);
  });
  s.value = genre;
}
$("genre").onchange = e => { genre = e.target.value; seen.clear(); };

function hue(s){ let h=0; for(const c of s) h=(h*31+c.charCodeAt(0))%360; return h; }
function show(item, rollingNow){
  $("title").textContent = item.t;
  $("desc").textContent = item.d;
  $("poster").textContent = CATS[item.k].e;
  $("poster").style.setProperty("--h", hue(item.t));
  $("tags").innerHTML = "";
  [CATS[item.k].n, item.g, item.y].forEach(t => {
    const s = document.createElement("span"); s.className = "tag"; s.textContent = t; $("tags").appendChild(s);
  });
  $("card").classList.toggle("rolling", !!rollingNow);
}

function roll(){
  if(rolling) return;
  let list = pool().filter(x => (genre==="all" || x.g===genre) && !skipped.has(x.t));
  if($("norepeat").checked){
    const fresh = list.filter(x => !seen.has(x.t));
    if(fresh.length) list = fresh; else if(list.length){ seen.clear(); toast("Все варианты показаны — начинаем заново"); }
  }
  if(!list.length){ toast("Ничего не найдено. Смени фильтры или сбрось «Уже знаю»"); return; }
  const result = list[Math.floor(Math.random()*list.length)];
  rolling = true; $("roll").disabled = true;
  let n = 0;
  const tick = setInterval(() => {
    show(list[Math.floor(Math.random()*list.length)], true);
    if(++n >= 12){
      clearInterval(tick);
      current = result; seen.add(result.t); show(result, false);
      $("actions").hidden = false;
      hist.unshift({t:result.t, k:result.k}); hist = hist.slice(0,8); store.set("hist",hist);
      renderLists(); rolling = false; $("roll").disabled = false;
      $("roll").textContent = "🎲 Выбрать ещё раз";
    }
  }, 70);
}
$("roll").onclick = roll;
document.addEventListener("keydown", e => {
  if((e.code==="Space"||e.code==="Enter") && !/BUTTON|SELECT|INPUT/.test(document.activeElement.tagName)){ e.preventDefault(); roll(); }
});

$("save").onclick = () => {
  if(!current) return;
  if(saved.some(x=>x.t===current.t)) return toast("Уже в списке");
  saved.unshift({t:current.t, k:current.k}); store.set("saved",saved); renderLists(); toast("Добавлено в список");
};
$("skip").onclick = () => {
  if(!current) return;
  skipped.add(current.t); store.set("skipped",[...skipped]); toast("Больше не покажу: "+current.t); roll();
};
$("copy").onclick = async () => {
  if(!current) return;
  const text = `${current.t} (${current.y}) — ${current.g}`;
  try{ await navigator.clipboard.writeText(text); toast("Скопировано"); }catch(e){ toast(text); }
};

function renderLists(){
  fill($("saved"), saved, "Пока пусто. Нажми «В мой список» на понравившемся.", true);
  fill($("hist"), hist, "Здесь появится история выбора.", false);
}
function fill(ul, arr, emptyText, removable){
  ul.innerHTML = "";
  if(!arr.length){ const li = document.createElement("li"); li.className="empty"; li.textContent = emptyText; ul.appendChild(li); return; }
  arr.forEach((x,i) => {
    const li = document.createElement("li");
    const a = document.createElement("div"); a.textContent = x.t;
    const s = document.createElement("span"); s.textContent = CATS[x.k].e+" "+CATS[x.k].n;
    li.append(a, s);
    if(removable){
      const b = document.createElement("button"); b.textContent = "✕"; b.setAttribute("aria-label","Удалить");
      b.onclick = () => { saved.splice(i,1); store.set("saved",saved); renderLists(); };
      li.appendChild(b);
    }
    ul.appendChild(li);
  });
}
$("clearSaved").onclick = () => { saved = []; store.set("saved",saved); renderLists(); };
$("clearHist").onclick = () => { hist = []; store.set("hist",hist); renderLists(); };

let tt;
function toast(msg){
  const t = $("toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(tt); tt = setTimeout(()=>t.classList.remove("show"), 2200);
}

function setTheme(t){
  document.documentElement.dataset.theme = t;
  $("theme").textContent = t==="dark" ? "🌙" : "☀️";
  store.set("theme",t);
}
$("theme").onclick = () => setTheme(document.documentElement.dataset.theme==="dark" ? "light" : "dark");
setTheme(store.get("theme","dark"));

buildCats(); buildGenres(); renderLists();


const charForm = $("char-search-form");
const charInput = $("char-input");
const charResult = $("char-result");
const charBtn = $("char-btn");


const esc = s => String(s).replace(/[&<>"']/g, c => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[c]));

charForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const searchName = charInput.value.trim();
  if (!searchName) return;


  charBtn.disabled = true;
  charBtn.textContent = "Ищу...";
  charResult.innerHTML = `<div class="rounded-2xl border border-white/10 bg-[#151821] p-4 text-center text-sm text-[#8b93a7]">Загрузка данных...</div>`;

  try {
    const query = `
  query ($search: String) {
    Character(search: $search) {
      name { full native }
      image { large }
      description
      favourites
    }
  }`;

const response = await fetch("https://graphql.anilist.co", {
  method: "POST",
  headers: { "Content-Type": "application/json", "Accept": "application/json" },
  body: JSON.stringify({ query, variables: { search: searchName } })
});

if (!response.ok) {
  throw new Error("HTTP " + response.status);
}

const json = await response.json();
const c = json?.data?.Character;
const char = c && {
  name: c.name.full,
  name_kanji: c.name.native,
  about: (c.description || "").replace(/<[^>]*>/g, "").replace(/~!|!~/g, ""),
  favorites: c.favourites,
  images: { jpg: { image_url: c.image.large } }
};


    if (!char) {
      charResult.innerHTML = `<div class="rounded-2xl border border-red-500/20 bg-[#151821] p-4 text-center text-sm text-[#ff8fa3]">Персонаж «${esc(searchName)}» не найден. Попробуйте ввести имя на английском.</div>`;
      return;
    }

    const about = char.about || "Описание отсутствует.";
    const cleanDesc = about.length > 220 ? about.slice(0, 220) + "..." : about;


    charResult.innerHTML = `
      <article class="flex w-full gap-4 overflow-hidden rounded-3xl border border-white/[0.06] bg-[#151821] p-4 text-[#f2f4f8] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)] sm:gap-6 sm:p-5">
        <div class="relative aspect-[2/3] w-28 shrink-0 overflow-hidden rounded-2xl bg-[#2a1f4d] sm:w-36">
          <img
            src="${esc(char.images.jpg.image_url)}"
            alt="${esc(char.name)}"
            class="absolute inset-0 h-full w-full object-cover"
          />
          <div class="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-[#0b0d12]/80 px-2.5 py-1 text-xs font-bold backdrop-blur-md">
            ❤️ ${esc(char.favorites)}
          </div>
        </div>

        <div class="flex min-w-0 flex-1 flex-col">
          <h2 class="text-xl font-bold leading-tight sm:text-2xl">${esc(char.name)}</h2>
          <p class="mt-1 text-xs text-[#8b93a7] sm:text-sm">${esc(char.name_kanji || "")}</p>
          <p class="mt-3 text-xs leading-relaxed text-[#c4c9d4] sm:text-sm">
            ${esc(cleanDesc)}
          </p>
        </div>
      </article>
    `;
  } catch (err) {

    console.error(err);
    charResult.innerHTML = `<div class="rounded-2xl border border-red-500/20 bg-[#151821] p-4 text-center text-sm text-[#ff8fa3]">Ошибка при подключении к API: ${esc(err.message)}</div>`;
  } finally {
    charBtn.disabled = false;
    charBtn.textContent = "Найти";
  }
});

const quoteBtn = $("quote-btn");
const quoteBox = $("quote-result");
const QUOTE_CARD = "rounded-2xl border bg-[#151821] p-4 text-sm";

const quoteViews = {

  empty: (msg) => `
    <div class="${QUOTE_CARD} border-white/10 text-center text-[#8b93a7]">
      💬 ${esc(msg)}
    </div>`,


  loading: () => `
    <div class="${QUOTE_CARD} animate-pulse border-white/10" aria-busy="true">
      <div class="h-3 w-4/5 rounded bg-white/10"></div>
      <div class="mt-2 h-3 w-3/5 rounded bg-white/10"></div>
      <div class="mt-4 h-2.5 w-2/5 rounded bg-white/5"></div>
    </div>`,


  error: (msg) => `
    <div class="${QUOTE_CARD} flex items-center justify-between gap-3 border-red-500/20 text-[#ff8fa3]">
      <span>⚠️ ${esc(msg)}</span>
      <button type="button" id="quote-retry"
        class="shrink-0 rounded-xl border border-[#ff4d6d] px-3 py-1.5 text-xs font-semibold text-[#ff4d6d] transition hover:bg-[#ff4d6d] hover:text-white">
        Повторить
      </button>
    </div>`,


  success: (q) => `
    <figure class="${QUOTE_CARD} border-white/10 text-[#f2f4f8]">
      <blockquote class="italic leading-relaxed">«${esc(q.text)}»</blockquote>
      <figcaption class="mt-2 text-xs text-[#8b93a7]">
        ${esc([q.character, q.anime].filter(Boolean).join(" — "))}
      </figcaption>
    </figure>`
};

function setQuoteState(state, payload) {
  quoteBox.dataset.state = state;
  quoteBox.innerHTML = quoteViews[state](payload);
}

async function loadQuote() {
  const name = charInput.value.trim();
  const url = new URL("https://api.animechan.io/v1/quotes/random");
  if (name) url.searchParams.set("character", name);

  quoteBtn.disabled = true;
  setQuoteState("loading");

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);

  try {
    const res = await fetch(url, { signal: ctrl.signal });

    if (res.status === 404) {
      setQuoteState("empty", name
        ? `Для «${name}» цитат не найдено. Попробуйте другое имя или очистите поле.`
        : "Цитат не найдено.");
      return;
    }
    if (!res.ok) throw new Error("HTTP " + res.status);

    const json = await res.json();
    const q = json.data ?? json;
    const text = q.content ?? q.quote;

    if (!text) {
      setQuoteState("empty", "API вернул пустой ответ.");
      return;
    }

    setQuoteState("success", {
      text,
      character: q.character?.name ?? q.character ?? "",
      anime: q.anime?.name ?? q.anime ?? ""
    });
  } catch (err) {
    console.error(err);
    const msg =
      err.name === "AbortError" ? "Сервер слишком долго отвечает." :
      err.message === "HTTP 429" ? "Слишком много запросов, подождите немного." :
      "Не удалось получить цитату. Возможно, API недоступен.";
    setQuoteState("error", msg);
  } finally {
    clearTimeout(timer);
    quoteBtn.disabled = false;
  }
}

quoteBtn.addEventListener("click", loadQuote);
quoteBox.addEventListener("click", (e) => {
  if (e.target.closest("#quote-retry")) loadQuote();
});

setQuoteState("empty", "Нажмите «Цитата», чтобы получить случайную или по имени персонажа.");