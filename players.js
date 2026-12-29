
/* =================================
   VORTEX - PLAYER DATA
================================= */

/*
  選手情報はこの配列を編集してください。

  number  : 選手番号
  name    : 選手名
  category: player / creator / staff
  role    : 役職・ポジション
  region  : 活動地域
  bio     : プロフィール
  photo   : 写真のファイルパス
  SNS  　  : SNSのURL

  画像の例：
  photo: "images/player01.jpg"

  SNSの例：
  social: "https://x.com/username"
*/

const players = [
{
    number: "01",
    name: "Skywalke",
    category: "player",
    role: "競技選手",
    region: "日本",
    bio: "対空特化型選手です建築は戦術がなくてできません",
    photo: "aikon.jpg",
    icon: "aikon.jpg",
    SNS: "https://www.tiktok.com/@vortex_ellte"
},

{
    number: "01",
    name: "名前非公開",
    category: "カテゴリーなし",
    role: "競技選手",
    region: "日本",
    bio: "自己紹介非公開",
    photo: "あいこん",
    icon: "あいこん",
    SNS: ""
},

{
    number: "01",
    name: "名前非公開",
    category: "カテゴリーなし",
    role: "競技選手",
    region: "日本",
    bio: "自己紹介非公開",
    photo: "あいこん",
    icon: "あいこん",
    SNS: ""
},

];


/* =================================
   CATEGORY SETTINGS
================================= */

const categoryLabels = {
    player: "PLAYER",
    creator: "CREATOR",
    staff: "STAFF"
};


/* =================================
   ELEMENTS
================================= */

const grid = document.getElementById("player-grid");

const searchInput = document.getElementById("player-search");

const countLabel = document.getElementById("member-count");

const emptyMessage = document.getElementById("empty-message");

const filterButtons = document.querySelectorAll(".filter-button");

let activeFilter = "all";


/* =================================
   PLAYER CARD
================================= */

function createPlayerCard(player) {

    const card = document.createElement("article");

    card.className = "player-card";


    /* 画像エリア */

    const visual = document.createElement("div");

    visual.className = "player-visual";


    /* 選手番号 */

    const number = document.createElement("span");

    number.className = "player-number";

    number.textContent = player.number || "—";

    visual.appendChild(number);


    /* カテゴリー */

    const type = document.createElement("span");

    type.className = "player-type";

    type.textContent =
        categoryLabels[player.category] || "MEMBER";

    visual.appendChild(type);


    /* 選手画像 */

    if (player.photo) {

        const image = document.createElement("img");

        image.src = player.photo;

        image.alt = `${player.name}の写真`;

        image.loading = "lazy";

        image.addEventListener("error", () => {

            image.remove();

            addPlaceholder(visual);

        }, { once: true });

        visual.appendChild(image);

    } else {

        addPlaceholder(visual);

    }


    /* プロフィールエリア */

    const details = document.createElement("div");

    details.className = "player-details";


    /* カテゴリー名 */

    const label = document.createElement("div");

    label.className = "player-label";

    label.textContent =
        categoryLabels[player.category] || "MEMBER";


    /* 選手名 */

    const name = document.createElement("h3");

    name.className = "player-name";

    name.textContent = player.name;


    /* 役職・地域 */

    const meta = document.createElement("div");

    meta.className = "player-meta";

    [player.role, player.region]
        .filter(Boolean)
        .forEach(value => {

            const tag = document.createElement("span");

            tag.textContent = value;

            meta.appendChild(tag);

        });


    details.append(label, name, meta);


    /* 自己紹介 */

    if (player.bio) {

        const bio = document.createElement("p");

        bio.className = "player-bio";

        bio.textContent = player.bio;

        details.appendChild(bio);

    }


    /* SNSリンク */

    if (player.SNS) {

        const SNS = document.createElement("a");

        SNS.className = "player-SNS";

        SNS.href = player.SNS;

        SNS.target = "_blank";

        SNS.rel = "noopener noreferrer";

        SNS.textContent = "SNSを見る ↗";

        details.appendChild(SNS);

    }


    card.append(visual, details);

    return card;

}


/* =================================
   IMAGE PLACEHOLDER
================================= */

function addPlaceholder(container) {

    const placeholder = document.createElement("span");

    placeholder.className = "photo-placeholder";

    placeholder.textContent = "V";

    placeholder.setAttribute("aria-hidden", "true");

    container.appendChild(placeholder);

}


/* =================================
   RENDER PLAYERS
================================= */

function renderPlayers() {

    const keyword = searchInput.value
        .trim()
        .toLowerCase();


    /* 検索・カテゴリーで絞り込み */

    const filteredPlayers = players.filter(player => {

        const matchesCategory =
            activeFilter === "all" ||
            player.category === activeFilter;


        const searchableText = [

            player.name,
            player.role,
            player.region,
            player.bio

        ].join(" ").toLowerCase();


        const matchesSearch =
            searchableText.includes(keyword);


        return matchesCategory && matchesSearch;

    });


    /* 選手カードを表示 */

    grid.replaceChildren(
        ...filteredPlayers.map(createPlayerCard)
    );


    /* 人数表示 */

    countLabel.textContent =
        `${String(filteredPlayers.length).padStart(2, "0")} PLAYERS`;


    /* 該当者がいない場合 */

    emptyMessage.hidden =
        filteredPlayers.length !== 0;

}


/* =================================
   CATEGORY FILTER
================================= */

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        activeFilter = button.dataset.filter;


        /* ボタンの選択状態を更新 */

        filterButtons.forEach(item => {

            const selected = item === button;

            item.classList.toggle("active", selected);

            item.setAttribute(
                "aria-pressed",
                String(selected)
            );

        });


        renderPlayers();

    });

});


/* =================================
   SEARCH
================================= */

searchInput.addEventListener("input", () => {

    renderPlayers();

});


/* =================================
   INITIALIZE
================================= */

renderPlayers();
