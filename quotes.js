const quotes = [
  // 인생
  { text: "나이가 들수록 중요한 것은 얼마나 오래 사느냐가 아니라, 어떻게 사느냐이다.", author: "세네카", category: "life" },
  { text: "인생은 속도가 아니라 방향이다.", author: "괴테", category: "life" },
  { text: "오늘 할 수 있는 일을 내일로 미루지 말라.", author: "벤자민 프랭클린", category: "life" },
  { text: "넘어지는 것은 실패가 아니다. 넘어진 채로 있는 것이 실패다.", author: "메리 피커드", category: "life" },
  { text: "지나온 길을 돌아보면 모든 것이 이유가 있었다.", author: "작자 미상", category: "life" },
  { text: "인생에서 가장 중요한 것은 지금 이 순간을 충실히 사는 것이다.", author: "톨스토이", category: "life" },
  { text: "나이는 숫자에 불과하다. 마음이 젊으면 항상 젊다.", author: "작자 미상", category: "life" },
  { text: "살아온 날들이 쌓여 지혜가 되고, 지혜가 쌓여 인생이 된다.", author: "작자 미상", category: "life" },
  { text: "후회하는 삶보다 도전하는 삶이 아름답다.", author: "작자 미상", category: "life" },
  { text: "천천히 걸어도 앞으로 가고 있으면 된다.", author: "작자 미상", category: "life" },

  // 건강
  { text: "건강은 최고의 재산이다.", author: "히포크라테스", category: "health" },
  { text: "건강한 몸에 건강한 정신이 깃든다.", author: "유베날리스", category: "health" },
  { text: "잘 먹고 잘 자는 것이 최고의 보약이다.", author: "작자 미상", category: "health" },
  { text: "오늘 걸으면 내일 건강하다.", author: "작자 미상", category: "health" },
  { text: "웃음은 가장 좋은 약이다.", author: "작자 미상", category: "health" },
  { text: "마음이 편해야 몸도 편하다.", author: "작자 미상", category: "health" },
  { text: "하루 삼십 분 걷는 것이 백 가지 약보다 낫다.", author: "작자 미상", category: "health" },

  // 가족
  { text: "가족은 내가 힘들 때 기댈 수 있는 가장 따뜻한 울타리다.", author: "작자 미상", category: "family" },
  { text: "자식의 웃음이 부모의 보약이다.", author: "작자 미상", category: "family" },
  { text: "가정의 행복은 서로를 아끼는 마음에서 시작된다.", author: "작자 미상", category: "family" },
  { text: "부모의 사랑은 조건이 없고, 자식의 사랑은 끝이 없다.", author: "작자 미상", category: "family" },
  { text: "함께하는 밥 한 끼가 최고의 선물이다.", author: "작자 미상", category: "family" },
  { text: "가족은 멀리 있어도 마음은 항상 함께다.", author: "작자 미상", category: "family" },

  // 행복
  { text: "행복은 멀리 있지 않다. 지금 이 순간이 행복이다.", author: "작자 미상", category: "happiness" },
  { text: "작은 것에 감사할 줄 아는 사람이 가장 행복하다.", author: "작자 미상", category: "happiness" },
  { text: "행복은 찾는 것이 아니라 느끼는 것이다.", author: "작자 미상", category: "happiness" },
  { text: "오늘 하루도 살아있다는 것이 기적이다.", author: "작자 미상", category: "happiness" },
  { text: "비교하지 않을 때 비로소 행복이 찾아온다.", author: "작자 미상", category: "happiness" },
  { text: "웃으며 살기에도 인생은 짧다.", author: "작자 미상", category: "happiness" },
  { text: "좋아하는 사람과 함께하는 평범한 하루가 가장 큰 행복이다.", author: "작자 미상", category: "happiness" },

  // 감사
  { text: "감사하는 마음이 풍요로운 삶을 만든다.", author: "작자 미상", category: "gratitude" },
  { text: "오늘 하루 숨 쉴 수 있음에 감사하라.", author: "작자 미상", category: "gratitude" },
  { text: "감사는 받는 것이 아니라 느끼는 것이다.", author: "작자 미상", category: "gratitude" },
  { text: "당연한 것은 없다. 모든 것이 감사한 선물이다.", author: "작자 미상", category: "gratitude" },
  { text: "감사한 마음을 가지면 더 많은 것을 받게 된다.", author: "작자 미상", category: "gratitude" },
  { text: "나를 아끼는 사람이 곁에 있다는 것, 그것만으로 충분하다.", author: "작자 미상", category: "gratitude" },
];

const categoryNames = {
  life: "인생",
  health: "건강",
  family: "가족",
  happiness: "행복",
  gratitude: "감사",
};

// 오늘의 글 (날짜 기반으로 매일 다른 글)
function setTodayQuote() {
  const today = new Date();
  const index = (today.getFullYear() * 365 + today.getMonth() * 30 + today.getDate()) % quotes.length;
  const q = quotes[index];
  document.getElementById("todayQuote").textContent = q.text;
  document.getElementById("todayAuthor").textContent = "— " + q.author;
}

// 카드 렌더링
function renderQuotes(list) {
  const grid = document.getElementById("quotesGrid");
  grid.innerHTML = list.map((q, i) => `
    <div class="quote-card">
      <div class="quote-text">${q.text}</div>
      <div class="quote-footer">
        <span class="quote-author">— ${q.author}</span>
        <div style="display:flex; gap:6px; align-items:center;">
          <span class="quote-category cat-${q.category}">${categoryNames[q.category]}</span>
          <button class="copy-btn" onclick="copyQuote(this, '${q.text.replace(/'/g, "\\'")} — ${q.author}')">복사</button>
        </div>
      </div>
    </div>
  `).join("");
}

// 카테고리 필터
function filterQuotes(category) {
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
  event.target.classList.add("active");

  const filtered = category === "all" ? quotes : quotes.filter(q => q.category === category);
  renderQuotes(filtered);
}

// 복사
function copyQuote(btn, text) {
  navigator.clipboard.writeText(text).then(() => {
    btn.textContent = "복사됨 ✓";
    btn.classList.add("copied");
    setTimeout(() => {
      btn.textContent = "복사";
      btn.classList.remove("copied");
    }, 2000);
  });
}

// 초기 실행
setTodayQuote();
renderQuotes(quotes);
