
const menuBtns = document.querySelectorAll(".category-list a");
const container = document.querySelector(".article-list");

const data = [
  {
    img: "https://raw.githubusercontent.com/hexschool/2022-web-layout-training/015dd339d657d3c861618d8d633f920c6b6da4f0/2026-web-camp/blog_1.png",
    tag: "UIUX 設計・網頁設計・前端技術",
    title: "網頁裡的微互動藝術：利用 CSS 與 JS 動畫為諮詢網站注入靈魂並提升用戶轉化率",
    date: "Oct 16, 2022",
    views: "110 views",
    shares: "2 shares"
  },
  {
    img: "https://raw.githubusercontent.com/hexschool/2022-web-layout-training/015dd339d657d3c861618d8d633f920c6b6da4f0/2026-web-camp/blog_2.png",
    tag: "UIUX 設計・網頁設計・前端技術",
    title: "10年職人手記：如何運用 Figma 與 Storybook 打造美感與邏輯兼具的企業級設計系統",
    date: "Oct 16, 2022",
    views: "110 views",
    shares: "2 shares"
  },
    {
    img: "https://raw.githubusercontent.com/hexschool/2022-web-layout-training/015dd339d657d3c861618d8d633f920c6b6da4f0/2026-web-camp/blog_3.png",
    tag: "品牌設計・平面設計・UIUX 設計",
    title: "從平面識別到數位體驗：以「植感生活」為例，探討跨媒體品牌視覺在網頁上的精準轉譯",
    date: "Oct 16, 2022",
    views: "110 views",
    shares: "2 shares"
  },
    {
    img: "https://raw.githubusercontent.com/hexschool/2022-web-layout-training/015dd339d657d3c861618d8d633f920c6b6da4f0/2026-web-camp/blog_4.png",
    tag: "UIUX 設計・前端技術・AI 趨勢應用",
    title: "當 AI 遇上介面設計：資深設計師如何利用生成式工具重塑前端開發工作流與視覺想像力",
    date: "Oct 16, 2022",
    views: "110 views",
    shares: "2 shares"
  },
    {
    img: "https://raw.githubusercontent.com/hexschool/2022-web-layout-training/015dd339d657d3c861618d8d633f920c6b6da4f0/2026-web-camp/blog_5.png",
    tag: "前端技術・後端架構・AI 趨勢應用",
    title: "揭開金融 App 的設計密碼：如何優化 Open Bank API 的複雜數據呈現與後端串接安全性",
    date: "Oct 16, 2022",
    views: "110 views",
    shares: "2 shares"
  }
];

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

function render(listData) {
  container.innerHTML = listData.map(item => `
    <div class="card">
      <div class="card-img">
        <img src="${item.img}" />
      </div>

      <div class="card-content">
        <p class="tag">${item.tag}</p>

        <h2 class="title">${item.title}</h2>

        <div class="meta">
          <span>${item.date}</span>
          <span>👁 ${item.views}</span>
          <span>🔗 ${item.shares}</span>
        </div>
      </div>
    </div>
  `).join("");
}


menuBtns.forEach(btn => {
  btn.addEventListener("click", e => {
    e.preventDefault();

    document.querySelectorAll(".category-list li")
      .forEach(li => li.classList.remove("active"));

    btn.parentElement.classList.add("active");

    const category = btn.textContent;

    const result =
      category === "全部"
        ? data
        : data.filter(item =>
            item.tag.includes(category)
          );

    render(result);
  });
});


render(data);