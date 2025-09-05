export interface Question {
  id: number;
  text: string;
  options: {
    label: string;
    value: 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';
  }[];
}

export interface MBTIResult {
  type: string;
  title: string;
  traits: string[];
  description: string;
  guide: {
    food: string;
    walk: string;
    toy: string;
  };
  image: string;
}

export const questions: Question[] = [
  {
    id: 1,
    text: "산책 시 다른 강아지를 만나면?",
    options: [
      { label: "먼저 다가가 인사한다", value: "E" },
      { label: "조용히 바라본다", value: "I" }
    ]
  },
  {
    id: 2,
    text: "새로운 장소에 가면?",
    options: [
      { label: "신나서 이곳저곳 탐험한다", value: "E" },
      { label: "주인 곁에서 신중하게 관찰한다", value: "I" }
    ]
  },
  {
    id: 3,
    text: "낯선 사람이 집에 오면?",
    options: [
      { label: "꼬리를 흔들며 달려간다", value: "E" },
      { label: "멀리서 지켜본다", value: "I" }
    ]
  },
  {
    id: 4,
    text: "하루 종일 혼자 있었을 때?",
    options: [
      { label: "주인이 오면 매우 신나한다", value: "E" },
      { label: "조용히 다가와 곁에 있는다", value: "I" }
    ]
  },
  {
    id: 5,
    text: "음식을 먹을 때?",
    options: [
      { label: "늘 같은 방식으로 먹는다", value: "S" },
      { label: "날마다 다른 방식으로 먹는다", value: "N" }
    ]
  },
  {
    id: 6,
    text: "산책 코스를 정할 때?",
    options: [
      { label: "늘 가던 익숙한 길을 선호한다", value: "S" },
      { label: "새로운 길을 탐험하고 싶어한다", value: "N" }
    ]
  },
  {
    id: 7,
    text: "장난감을 가지고 놀 때?",
    options: [
      { label: "한 가지 장난감을 오래 가지고 논다", value: "S" },
      { label: "여러 장난감을 번갈아 가며 논다", value: "N" }
    ]
  },
  {
    id: 8,
    text: "잠자리를 정할 때?",
    options: [
      { label: "늘 같은 자리에서 잔다", value: "S" },
      { label: "그날 기분에 따라 자리를 바꾼다", value: "N" }
    ]
  },
  {
    id: 9,
    text: "다른 강아지와 갈등이 생기면?",
    options: [
      { label: "당당하게 맞선다", value: "T" },
      { label: "피하려고 한다", value: "F" }
    ]
  },
  {
    id: 10,
    text: "주인이 슬퍼할 때?",
    options: [
      { label: "그냥 곁에 있어준다", value: "T" },
      { label: "장난을 치며 기분을 풀어준다", value: "F" }
    ]
  },
  {
    id: 11,
    text: "훈련을 받을 때?",
    options: [
      { label: "논리적으로 이해하려 한다", value: "T" },
      { label: "주인의 기분을 먼저 살핀다", value: "F" }
    ]
  },
  {
    id: 12,
    text: "다른 동물을 만났을 때?",
    options: [
      { label: "호불호가 확실하다", value: "T" },
      { label: "누구와도 친해지려 한다", value: "F" }
    ]
  },
  {
    id: 13,
    text: "일상 루틴에 대해?",
    options: [
      { label: "정해진 시간에 모든 걸 하고 싶어한다", value: "J" },
      { label: "그때그때 상황에 맞춰 행동한다", value: "P" }
    ]
  },
  {
    id: 14,
    text: "산책 시간이 되면?",
    options: [
      { label: "정시에 나가려고 한다", value: "J" },
      { label: "언제든 나갈 준비가 되어있다", value: "P" }
    ]
  },
  {
    id: 15,
    text: "새로운 명령을 배울 때?",
    options: [
      { label: "체계적으로 단계별로 배운다", value: "J" },
      { label: "즉흥적으로 시도해본다", value: "P" }
    ]
  },
  {
    id: 16,
    text: "계획이 갑자기 바뀌면?",
    options: [
      { label: "당황하거나 스트레스를 받는다", value: "J" },
      { label: "금방 적응하고 즐긴다", value: "P" }
    ]
  }
];

export const mbtiResults: Record<string, MBTIResult> = {
  ENFP: {
    type: "ENFP",
    title: "기분파 변덕쟁이",
    traits: ["호기심 많은", "사교적인", "변덕스러운"],
    description: "호기심 많고 새로운 걸 좋아하는 아이예요. 매일 다른 길을 걷고 싶어 하고, 밥도 기분 따라 달라져요.",
    guide: {
      food: "하루는 잘 먹고 하루는 거부할 수 있어요. 다양한 맛을 순환해주는 게 좋아요.",
      walk: "새로운 길과 자극 많은 환경을 좋아해요.",
      toy: "자동 공놀이기, 인터랙티브 토이가 잘 맞아요."
    },
    image: ""
  },
  ENFJ: {
    type: "ENFJ",
    title: "사교적 리더",
    traits: ["배려 깊은", "사교적인", "책임감 있는"],
    description: "다른 동물들과 잘 어울리고, 주인의 감정을 잘 읽는 따뜻한 아이예요.",
    guide: {
      food: "규칙적인 식사를 선호하며, 함께 먹는 걸 좋아해요.",
      walk: "다른 강아지들과 만날 수 있는 공원이 좋아요.",
      toy: "여러 마리가 함께 놀 수 있는 장난감을 선호해요."
    },
    image: ""
  },
  ENTP: {
    type: "ENTP",
    title: "호기심 천재",
    traits: ["창의적인", "활발한", "도전적인"],
    description: "새로운 걸 배우는 걸 좋아하고, 똑똑하고 창의적인 아이예요.",
    guide: {
      food: "다양한 퍼즐 피더로 재미있게 먹는 걸 좋아해요.",
      walk: "새로운 경험이 많은 다양한 코스가 좋아요.",
      toy: "지능형 퍼즐 장난감과 새로운 장난감을 자주 바꿔주세요."
    },
    image: ""
  },
  ENTJ: {
    type: "ENTJ",
    title: "당당한 보스",
    traits: ["리더십 있는", "자신감 있는", "목표지향적"],
    description: "당당하고 자신감 넘치는 강아지계의 CEO! 무리에서 리더 역할을 해요.",
    guide: {
      food: "정해진 시간에 규칙적으로, 양질의 사료를 선호해요.",
      walk: "체계적인 운동과 훈련을 좋아해요.",
      toy: "성취감을 느낄 수 있는 훈련용 장난감이 좋아요."
    },
    image: ""
  },
  INFP: {
    type: "INFP",
    title: "몽상가 예술가",
    traits: ["감성적인", "독립적인", "평화로운"],
    description: "조용하고 감성적이며, 자신만의 세계가 있는 예술가 기질의 아이예요.",
    guide: {
      food: "조용한 곳에서 천천히 먹는 걸 좋아해요.",
      walk: "한적하고 평화로운 곳에서의 산책을 선호해요.",
      toy: "혼자서도 즐길 수 있는 부드러운 장난감을 좋아해요."
    },
    image: ""
  },
  INFJ: {
    type: "INFJ",
    title: "신비로운 현자",
    traits: ["신중한", "직관적인", "충성스러운"],
    description: "깊이 생각하고, 주인의 마음을 잘 아는 신비로운 매력의 아이예요.",
    guide: {
      food: "조용한 환경에서 규칙적으로 먹는 걸 선호해요.",
      walk: "예측 가능한 루틴의 산책을 좋아해요.",
      toy: "오래 가지고 놀 수 있는 의미 있는 장난감을 선호해요."
    },
    image: ""
  },
  INTP: {
    type: "INTP",
    title: "조용한 천재",
    traits: ["분석적인", "독립적인", "호기심 많은"],
    description: "혼자 있는 시간을 좋아하고, 관찰하고 분석하는 걸 즐기는 조용한 천재예요.",
    guide: {
      food: "혼자서 조용히 먹는 걸 선호해요.",
      walk: "새로운 냄새와 환경을 탐구할 수 있는 산책을 좋아해요.",
      toy: "지능형 퍼즐이나 숨겨진 간식 찾기 게임을 즐겨요."
    },
    image: ""
  },
  INTJ: {
    type: "INTJ",
    title: "전략가 마스터",
    traits: ["계획적인", "독립적인", "완벽주의"],
    description: "모든 걸 계획적으로 하고, 효율성을 추구하는 전략가 타입이예요.",
    guide: {
      food: "정해진 시간과 장소에서 규칙적으로 먹어요.",
      walk: "체계적이고 계획된 운동 루틴을 선호해요.",
      toy: "목적이 있는 훈련용 장난감을 좋아해요."
    },
    image: ""
  },
  ESFP: {
    type: "ESFP",
    title: "즐거운 연예인",
    traits: ["활발한", "사교적인", "즐거운"],
    description: "항상 즐겁고 사람들을 좋아하는 천성의 엔터테이너예요!",
    guide: {
      food: "함께 먹는 걸 즐기고, 다양한 맛을 좋아해요.",
      walk: "사람과 강아지가 많은 활기찬 곳을 좋아해요.",
      toy: "소리나는 장난감과 움직이는 장난감을 즐겨요."
    },
    image: ""
  },
  ESFJ: {
    type: "ESFJ",
    title: "따뜻한 수호자",
    traits: ["배려심 많은", "책임감 있는", "사교적인"],
    description: "가족을 돌보고 보호하려는 마음이 강한 따뜻한 수호자예요.",
    guide: {
      food: "가족과 함께 규칙적으로 먹는 걸 좋아해요.",
      walk: "가족 모두와 함께하는 산책을 선호해요.",
      toy: "가족과 함께 놀 수 있는 장난감을 좋아해요."
    },
    image: ""
  },
  ESTP: {
    type: "ESTP",
    title: "활동적 모험가",
    traits: ["활동적인", "모험적인", "즉흥적인"],
    description: "몸을 움직이는 걸 좋아하고, 모험을 즐기는 활동적인 아이예요.",
    guide: {
      food: "빨리 먹고 놀러 나가고 싶어해요.",
      walk: "활동적이고 자극적인 환경에서의 산책을 좋아해요.",
      toy: "던지기, 잡기 같은 활동적인 놀이를 즐겨요."
    },
    image: ""
  },
  ESTJ: {
    type: "ESTJ",
    title: "책임감 강한 지휘관",
    traits: ["체계적인", "책임감 있는", "리더십"],
    description: "규칙을 좋아하고 질서를 지키는 책임감 강한 지휘관이예요.",
    guide: {
      food: "정해진 시간에 정해진 양을 규칙적으로 먹어요.",
      walk: "일정한 시간과 코스의 규칙적인 산책을 선호해요.",
      toy: "훈련과 학습에 도움되는 장난감을 좋아해요."
    },
    image: ""
  },
  ISFP: {
    type: "ISFP",
    title: "부드러운 예술가",
    traits: ["온순한", "감성적인", "평화로운"],
    description: "조용하고 온순하며, 평화를 사랑하는 부드러운 예술가 기질이예요.",
    guide: {
      food: "조용한 곳에서 천천히 즐겨 먹어요.",
      walk: "평화롭고 아름다운 자연 환경을 좋아해요.",
      toy: "부드럽고 편안한 장난감을 선호해요."
    },
    image: ""
  },
  ISFJ: {
    type: "ISFJ",
    title: "헌신적인 보호자",
    traits: ["충성스러운", "보호적인", "배려심 많은"],
    description: "가족에게 헌신적이고, 모든 걸 돌봐주려는 마음이 큰 보호자예요.",
    guide: {
      food: "가족이 챙겨주는 대로 잘 먹어요.",
      walk: "가족과 함께하는 안전한 산책을 선호해요.",
      toy: "가족의 냄새가 나는 친숙한 장난감을 좋아해요."
    },
    image: ""
  },
  ISTP: {
    type: "ISTP",
    title: "조용한 장인",
    traits: ["독립적인", "실용적인", "차분한"],
    description: "혼자만의 시간을 즐기고, 실용적인 걸 좋아하는 조용한 장인이예요.",
    guide: {
      food: "혼자서 조용히 실용적으로 먹어요.",
      walk: "자유롭게 탐험할 수 있는 산책을 좋아해요.",
      toy: "기능적이고 실용적인 장난감을 선호해요."
    },
    image: ""
  },
  ISTJ: {
    type: "ISTJ",
    title: "신뢰할 수 있는 관리자",
    traits: ["신뢰할 수 있는", "체계적인", "성실한"],
    description: "믿음직하고 성실하며, 모든 일을 체계적으로 하는 관리자 타입이예요.",
    guide: {
      food: "정해진 시간에 정해진 양을 꾸준히 먹어요.",
      walk: "규칙적이고 예측 가능한 산책 루틴을 선호해요.",
      toy: "오래 사용할 수 있는 내구성 있는 장난감을 좋아해요."
    },
    image: ""
  }
};