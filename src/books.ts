export interface Book {
  title: string;
  genre: string;
  atmosphere: string;
  protagonist: string;
  emoji: string;
  color: string; // Tailwind class colors for beautiful custom covers
}

export const RECOMMENDED_BOOKS: Book[] = [
  {
    title: "푸른 사자 와니니",
    genre: "모험",
    atmosphere: "감동적인",
    protagonist: "용감한 사자",
    emoji: "🦁",
    color: "from-amber-400 to-orange-500 text-amber-950"
  },
  {
    title: "마당을 나온 암탉",
    genre: "동화",
    atmosphere: "슬프지만 감동적인",
    protagonist: "용기 있는 암탉",
    emoji: "🐔",
    color: "from-amber-100 to-amber-300 text-amber-900"
  },
  {
    title: "시간 가게",
    genre: "판타지",
    atmosphere: "신비로운",
    protagonist: "시간을 되돌리고 싶은 소녀",
    emoji: "⏳",
    color: "from-indigo-400 to-purple-600 text-indigo-50"
  },
  {
    title: "빨강 연필",
    genre: "문학",
    atmosphere: "교훈적인",
    protagonist: "솔직해지고 싶은 아이",
    emoji: "✏️",
    color: "from-red-400 to-rose-600 text-rose-50"
  },
  {
    title: "담을 넘은 아이",
    genre: "역사",
    atmosphere: "긴장감 넘치는",
    protagonist: "자유를 꿈꾸는 아이",
    emoji: "🏃",
    color: "from-teal-600 to-emerald-800 text-teal-50"
  },
  {
    title: "아들 사춘기 대 갱년기",
    genre: "문학",
    atmosphere: "유쾌하고 공감되는",
    protagonist: "사춘기 아들",
    emoji: "💥",
    color: "from-yellow-300 to-lime-500 text-lime-950"
  },
  {
    title: "은하수 잡화점(하)",
    genre: "문학",
    atmosphere: "따뜻한",
    protagonist: "성장을 꿈꾸는 아이",
    emoji: "🌌",
    color: "from-slate-700 to-violet-900 text-violet-50"
  },
  {
    title: "5학년 2반 집중력 도둑",
    genre: "문학",
    atmosphere: "코믹하고 반성적인",
    protagonist: "집중력이 부족한 아이",
    emoji: "🤫",
    color: "from-amber-300 to-yellow-500 text-amber-950"
  },
  {
    title: "오늘부터 초등 지식왕 2",
    genre: "사회/철학",
    atmosphere: "흥미로운",
    protagonist: "지식을 쌓고 싶은 아이",
    emoji: "👑",
    color: "from-blue-500 to-indigo-600 text-blue-50"
  },
  {
    title: "무한은 괴물이야!",
    genre: "수학",
    atmosphere: "창의적이고 호기심 많은",
    protagonist: "수학을 좋아하는 아이",
    emoji: "♾️",
    color: "from-cyan-400 to-blue-600 text-cyan-50"
  },
  {
    title: "멈출 수 없는 우리 3",
    genre: "사회/철학",
    atmosphere: "진지하고 성찰적인",
    protagonist: "사회 문제를 고민하는 아이",
    emoji: "🌍",
    color: "from-emerald-600 to-teal-800 text-emerald-50"
  },
  {
    title: "그림자 세탁소",
    genre: "문학",
    atmosphere: "몽환적이고 따뜻한",
    protagonist: "마음을 치유하고 싶은 아이",
    emoji: "🧺",
    color: "from-fuchsia-400 to-pink-600 text-fuchsia-50"
  },
  {
    title: "스스로 공부하는 아이들",
    genre: "학습/진로",
    atmosphere: "희망적인",
    protagonist: "자기 주도적인 아이",
    emoji: "🌱",
    color: "from-green-400 to-emerald-600 text-green-950"
  },
  {
    title: "유튜브 스타 금은동",
    genre: "문학",
    atmosphere: "현실적인",
    protagonist: "인기를 얻고 싶은 아이",
    emoji: "⭐️",
    color: "from-amber-400 to-yellow-500 text-yellow-950"
  },
  {
    title: "가족을 주문해 드립니다",
    genre: "문학",
    atmosphere: "판타지적이고 감동적인",
    protagonist: "가족의 의미를 찾는 아이",
    emoji: "📦",
    color: "from-rose-400 to-pink-500 text-rose-950"
  },
  {
    title: "재판을 신청합니다",
    genre: "문학",
    atmosphere: "정의로운",
    protagonist: "억울함을 풀고 싶은 아이",
    emoji: "⚖️",
    color: "from-sky-500 to-blue-700 text-sky-50"
  },
  {
    title: "책과 노니는 집",
    genre: "역사",
    atmosphere: "감동적이고 역사적인",
    protagonist: "책을 좋아하는 아이",
    emoji: "🏡",
    color: "from-amber-700 to-amber-900 text-amber-100"
  },
  {
    title: "수일이와 수일이",
    genre: "문학",
    atmosphere: "교훈적인",
    protagonist: "자신을 돌아보는 아이",
    emoji: "👥",
    color: "from-teal-400 to-cyan-600 text-teal-950"
  },
  {
    title: "위험한 게임 마니또",
    genre: "문학",
    atmosphere: "긴장감 넘치는",
    protagonist: "비밀을 간직한 아이",
    emoji: "🕵️",
    color: "from-stone-600 to-neutral-800 text-stone-100"
  },
  {
    title: "요정 개, 올빼미 머리 그리고 나",
    genre: "문학",
    atmosphere: "따뜻하고 성장적인",
    protagonist: "동물과 교감하는 아이",
    emoji: "🦉",
    color: "from-orange-300 to-amber-500 text-amber-950"
  },
  {
    title: "과자 사면 과학 드립니다",
    genre: "과학",
    atmosphere: "호기심 가득한",
    protagonist: "과자를 좋아하는 아이",
    emoji: "🍪",
    color: "from-amber-200 to-orange-400 text-amber-950"
  },
  {
    title: "나는 지구 어디에서 서 있을까요?",
    genre: "사회",
    atmosphere: "탐구적인",
    protagonist: "지구를 여행하는 아이",
    emoji: "🗺️",
    color: "from-emerald-400 to-blue-500 text-emerald-950"
  },
  {
    title: "뇌는 정말 놀라워",
    genre: "과학",
    atmosphere: "신기한",
    protagonist: "뇌를 탐험하는 아이",
    emoji: "🧠",
    color: "from-indigo-400 to-rose-400 text-indigo-950"
  },
  {
    title: "도시 대 도시! 맞짱 세계지리 수업",
    genre: "사회",
    atmosphere: "박진감 넘치는",
    protagonist: "세계를 누비는 아이",
    emoji: "🏙️",
    color: "from-sky-500 to-fuchsia-500 text-white"
  },
  {
    title: "돈이 좋은 열한 살 : 야무지게 돈 모으는 법",
    genre: "사회",
    atmosphere: "똑똑한",
    protagonist: "경제를 배우는 아이",
    emoji: "💰",
    color: "from-emerald-400 to-yellow-400 text-emerald-950"
  },
  {
    title: "세계 미술사 여행",
    genre: "미술",
    atmosphere: "예술적인",
    protagonist: "미술을 사랑하는 아이",
    emoji: "🎨",
    color: "from-purple-400 to-pink-500 text-purple-950"
  },
  {
    title: "저어새 도도의 마지막 선택",
    genre: "국어/사회",
    atmosphere: "감동적인",
    protagonist: "자연을 지키는 도도",
    emoji: "🦤",
    color: "from-teal-300 to-cyan-500 text-teal-950"
  },
  {
    title: "판타지 미적분 탐험대 1. 미적분탑의 비밀",
    genre: "수학",
    atmosphere: "신비로운",
    protagonist: "모험을 즐기는 탐험가",
    emoji: "📐",
    color: "from-violet-500 to-blue-600 text-violet-50"
  },
  {
    title: "꼬리에 꼬리를 무는 광고 이야기",
    genre: "국어",
    atmosphere: "흥미로운",
    protagonist: "생각을 넓히는 아이",
    emoji: "📢",
    color: "from-rose-400 to-orange-400 text-rose-950"
  },
  {
    title: "도깨비 편의점 1",
    genre: "국어",
    atmosphere: "판타지적인",
    protagonist: "도깨비를 만난 아이",
    emoji: "🏪",
    color: "from-purple-500 to-indigo-700 text-purple-50"
  },
  {
    title: "뭐든 과장하는 마을",
    genre: "국어",
    atmosphere: "유쾌한",
    protagonist: "상상력이 풍부한 아이",
    emoji: "🎈",
    color: "from-lime-400 to-emerald-500 text-emerald-950"
  },
  {
    title: "숲속 가든",
    genre: "국어",
    atmosphere: "평화로운",
    protagonist: "자연과 교감하는 아이",
    emoji: "🌳",
    color: "from-green-300 to-emerald-500 text-green-950"
  },
  {
    title: "아무네 가게 2",
    genre: "국어",
    atmosphere: "따뜻한",
    protagonist: "이웃과 소통하는 아이",
    emoji: "🏪",
    color: "from-amber-200 to-amber-400 text-amber-950"
  },
  {
    title: "위험한 도서관",
    genre: "국어",
    atmosphere: "긴장감 넘치는",
    protagonist: "비밀을 파헤치는 아이",
    emoji: "📚",
    color: "from-stone-700 to-stone-900 text-stone-100"
  },
  {
    title: "주머니 쏙! 인권",
    genre: "사회",
    atmosphere: "성찰적인",
    protagonist: "정의로운 아이",
    emoji: "🤝",
    color: "from-indigo-500 to-teal-500 text-indigo-50"
  },
  {
    title: "친구 때문에 기분이 이상해!",
    genre: "사회",
    atmosphere: "공감되는",
    protagonist: "마음을 고민하는 아이",
    emoji: "💭",
    color: "from-pink-300 to-rose-400 text-rose-950"
  },
  {
    title: "돈이 좋은 열한 살 : 똑똑하게 돈 쓰는 법",
    genre: "사회",
    atmosphere: "경제적인",
    protagonist: "현명하게 소비하는 아이",
    emoji: "👛",
    color: "from-lime-300 to-cyan-400 text-cyan-950"
  },
  {
    title: "불량 탐험로봇 빨강",
    genre: "국어",
    atmosphere: "재미있는",
    protagonist: "로봇과 친구가 된 아이",
    emoji: "🤖",
    color: "from-red-500 to-orange-500 text-white"
  },
  {
    title: "이야기의 신",
    genre: "국어",
    atmosphere: "환상적인",
    protagonist: "이야기를 만드는 아이",
    emoji: "✍️",
    color: "from-purple-400 to-fuchsia-600 text-purple-50"
  },
  {
    title: "주머니 쏙! 미술",
    genre: "미술",
    atmosphere: "창의적인",
    protagonist: "예술가를 꿈꾸는 아이",
    emoji: "🎨",
    color: "from-yellow-400 to-orange-500 text-orange-950"
  },
  {
    title: "프란시스코의 나비",
    genre: "국어",
    atmosphere: "감성적인",
    protagonist: "자연을 사랑하는 아이",
    emoji: "🦋",
    color: "from-sky-300 to-indigo-400 text-indigo-950"
  },
  {
    title: "학생회장이 뭐길래!",
    genre: "사회",
    atmosphere: "열정적인",
    protagonist: "리더십 있는 아이",
    emoji: "📢",
    color: "from-rose-500 to-red-600 text-white"
  },
  {
    title: "한 권으로 읽는 과학 노벨상",
    genre: "과학",
    atmosphere: "지적인",
    protagonist: "과학자를 꿈꾸는 아이",
    emoji: "🧪",
    color: "from-blue-600 to-indigo-800 text-blue-50"
  },
  {
    title: "힘차게 흐르는 영산강 따라 너른 바다로",
    genre: "사회",
    atmosphere: "모험적인",
    protagonist: "여행을 좋아하는 아이",
    emoji: "⛵",
    color: "from-sky-400 to-teal-500 text-sky-950"
  }
];

export const GENRE_SUGGESTIONS = Array.from(new Set(RECOMMENDED_BOOKS.map(b => b.genre)));
export const ATMOSPHERE_SUGGESTIONS = Array.from(new Set(RECOMMENDED_BOOKS.map(b => b.atmosphere)));
export const PROTAGONIST_SUGGESTIONS = Array.from(new Set(RECOMMENDED_BOOKS.map(b => b.protagonist)));
