/* 일일 프랑스어 생활강좌 — 파리 생활 밀착형 30강 데이터
   window.FRENCH_CATS, window.FRENCH_LESSONS 로 노출됩니다. */
window.FRENCH_CATS = [
  { id: "greet", name: "인사·예절", icon: "👋" },
  { id: "food", name: "빵집·카페·마트", icon: "🥐" },
  { id: "move", name: "교통·길찾기", icon: "🚇" },
  { id: "home", name: "집·부동산·택배", icon: "🏠" },
  { id: "life", name: "학교·병원·관공서·긴급상황", icon: "🏥" }
];

window.FRENCH_LESSONS = [
  /* ───────── 인사·예절 (Day 1~6) ───────── */
  {
    day: 1,
    cat: "greet",
    title: "가게·카페에 들어가며 인사하기",
    phrase: "Bonjour !",
    pron: "봉주르",
    ko: "안녕하세요! (낮 인사)",
    dialog: [
      { who: "나", fr: "Bonjour !", pron: "봉주르", ko: "안녕하세요!" },
      { who: "점원", fr: "Bonjour ! Vous désirez ?", pron: "봉주르! 부 데지레?", ko: "안녕하세요! 무엇을 찾으세요?" },
      { who: "나", fr: "Un pain au chocolat, s'il vous plaît.", pron: "앙 팽 오 쇼콜라, 실 부 플레", ko: "초콜릿 빵 하나 주세요." }
    ],
    tip: "프랑스에서는 가게·카페·엘리베이터에서 마주쳐도 \"Bonjour\"가 기본이에요. 말없이 들어가 물건만 집으면 무례하게 느껴질 수 있어요. 해가 진 뒤에는 \"Bonsoir\"(봉수아르)로 인사해요."
  },
  {
    day: 2,
    cat: "greet",
    title: "고마움 표현과 답례",
    phrase: "Merci beaucoup !",
    pron: "메르시 보쿠",
    ko: "정말 고마워요!",
    dialog: [
      { who: "나", fr: "Merci beaucoup !", pron: "메르시 보쿠", ko: "정말 고마워요!" },
      { who: "점원", fr: "Je vous en prie. Bonne journée !", pron: "즈 불 장 프리. 본 주르네", ko: "천만에요. 좋은 하루 보내세요!" },
      { who: "나", fr: "Merci, vous aussi. Au revoir !", pron: "메르시, 부 조씨. 오 르부아르", ko: "감사해요, 댁도요. 안녕히 계세요!" }
    ],
    tip: "\"De rien\"(드 리앙)도 '천만에요'지만, 격식을 갖춘 자리에서는 \"Je vous en prie\"가 더 공손해요. \"Bonne journée\"를 들으면 \"Merci, vous aussi\"로 받아 주면 자연스러워요."
  },
  {
    day: 3,
    cat: "greet",
    title: "처음 만났을 때 자기소개",
    phrase: "Enchantée, je m'appelle Marie.",
    pron: "앙샹테, 즈 마펠 마리",
    ko: "만나서 반가워요, 제 이름은 마리예요.",
    dialog: [
      { who: "나", fr: "Bonjour, je m'appelle Marie. Enchantée !", pron: "봉주르, 즈 마펠 마리. 앙샹테!", ko: "안녕하세요, 제 이름은 마리예요. 반가워요!" },
      { who: "상대", fr: "Enchanté ! Et vous, vous habitez où ?", pron: "앙샹테! 에 부, 부 자비테 우?", ko: "반가워요! 어디에 사세요?" },
      { who: "나", fr: "J'habite à Paris, dans le 15e.", pron: "자비트 아 파리, 당 르 캉진엠", ko: "파리 15구에 살아요." }
    ],
    tip: "남자는 \"Enchanté\", 여자는 \"Enchantée\"로 끝 철자가 다르지만 발음은 똑같이 '앙샹테'예요. 처음 만난 사람이나 어른에게는 반드시 \"vous\"(부)를 쓰고, 친한 친구끼리만 \"tu\"(튀)를 써요."
  },
  {
    day: 4,
    cat: "greet",
    title: "못 알아들었을 때 다시 묻기",
    phrase: "Pardon ? Pouvez-vous répéter, s'il vous plaît ?",
    pron: "빠르동? 뿌베 부 헤뻬테, 실 부 플레?",
    ko: "죄송하지만, 다시 한 번 말씀해 주시겠어요?",
    dialog: [
      { who: "상대", fr: "Vous avez votre pièce d'identité ?", pron: "부 자베 보트르 피에스 디당티테?", ko: "신분증 가지고 계세요?" },
      { who: "나", fr: "Pardon ? Pouvez-vous répéter plus lentement ?", pron: "빠르동? 뿌베 부 헤뻬테 쁠뤼 런뜨망?", ko: "죄송해요, 좀 더 천천히 다시 말씀해 주시겠어요?" },
      { who: "상대", fr: "Oui : votre passeport, s'il vous plaît.", pron: "위: 보트르 파스포르, 실 부 플레", ko: "네, 여권을 주세요." }
    ],
    tip: "모르는 척 웃고 넘기지 말고 \"Pardon ?\" 또는 \"Comment ?\"로 되묻는 것이 실력을 늘리는 가장 빠른 길이에요. \"Je ne comprends pas\"(즈 느 꽁쁘랑 빠 = 이해 못 했어요), \"Parlez-vous anglais ?\"(빨를레 부 앙글레 = 영어 하세요?)도 함께 외워 두세요."
  },
  {
    day: 5,
    cat: "greet",
    title: "헤어질 때 인사",
    phrase: "Au revoir, bonne journée !",
    pron: "오 르부아르, 본 주르네!",
    ko: "안녕히 계세요, 좋은 하루 보내세요!",
    dialog: [
      { who: "나", fr: "Je vous remercie. Au revoir !", pron: "즈 부 르메르시. 오 르부아르!", ko: "감사합니다. 안녕히 계세요!" },
      { who: "점원", fr: "Au revoir, Madame ! Bonne soirée !", pron: "오 르부아르, 마담! 본 수아레!", ko: "안녕히 가세요, 사모님! 좋은 저녁 보내세요!" },
      { who: "나", fr: "Merci, vous aussi.", pron: "메르시, 부 조씨", ko: "감사해요, 댁도요." }
    ],
    tip: "저녁 인사는 \"Bonsoir\", 헤어질 때 저녁이면 \"Bonne soirée\", 밤이 늦으면 \"Bonne nuit\"(본 뉘)예요. 가게 문을 나설 때도 \"Au revoir\"를 말하는 것이 기본 예절이에요."
  },
  {
    day: 6,
    cat: "greet",
    title: "실례합니다 · 부탁하기",
    phrase: "Excusez-moi, vous pouvez m'aider ?",
    pron: "엑스퀴제 무아, 부 뿌베 메데?",
    ko: "실례합니다, 저 좀 도와주실 수 있나요?",
    dialog: [
      { who: "나", fr: "Excusez-moi, vous pouvez m'aider ?", pron: "엑스퀴제 무아, 부 뿌베 메데?", ko: "실례합니다, 좀 도와주실 수 있나요?" },
      { who: "상대", fr: "Oui, bien sûr.", pron: "위, 비앙 쉬르", ko: "네, 물론이죠." },
      { who: "나", fr: "Merci infiniment.", pron: "메르시 앵피니망", ko: "정말 감사합니다." }
    ],
    tip: "지나가는 사람을 부를 때도 \"Monsieur / Madame\"를 붙여 \"Excusez-moi, Madame\"라고 해요. \"Bonjour\"만 반복하며 따라가는 것은 무례하게 느껴질 수 있어요. \"S'il vous plaît\"(실 부 플레)는 주문·부탁 문장 끝에 붙이는 만능 예절 표현이에요."
  },

  /* ───────── 빵집·카페·마트 (Day 7~12) ───────── */
  {
    day: 7,
    cat: "food",
    title: "빵집에서 바게트 사기",
    phrase: "Une baguette tradition, s'il vous plaît.",
    pron: "윈 바게뜨 트라디시옹, 실 부 플레",
    ko: "전통 바게트 한 개 주세요.",
    dialog: [
      { who: "나", fr: "Bonjour ! Une baguette tradition, s'il vous plaît.", pron: "봉주르! 윈 바게뜨 트라디시옹, 실 부 플레", ko: "안녕하세요! 전통 바게트 한 개 주세요." },
      { who: "빵집", fr: "Et avec ceci ?", pron: "에 아벡 스씨?", ko: "그 밖에 또 필요하세요?" },
      { who: "나", fr: "C'est tout, merci.", pron: "세 뚜, 메르시", ko: "그거면 돼요, 감사합니다." }
    ],
    tip: "\"baguette tradition\"은 프랑스 전통 방식(첨가물을 줄인) 바게트로, 일반 바게트보다 맛이 좋아 현지인이 즐겨 찾아요. \"Et avec ceci ?\"는 빵집·정육점에서 '더 필요한 거 있으세요?'라는 뜻이에요."
  },
  {
    day: 8,
    cat: "food",
    title: "카페에서 커피 주문하기",
    phrase: "Un café crème, s'il vous plaît.",
    pron: "앙 카페 크렘, 실 부 플레",
    ko: "카페 크렘 하나 주세요.",
    dialog: [
      { who: "점원", fr: "Bonjour ! Vous désirez ?", pron: "봉주르! 부 데지레?", ko: "안녕하세요! 무엇을 드릴까요?" },
      { who: "나", fr: "Un café crème, s'il vous plaît. Sur place.", pron: "앙 카페 크렘, 실 부 플레. 쉬르 쁠라스", ko: "카페 크렘 하나 주세요. 매장에서 마실게요." },
      { who: "점원", fr: "Très bien. C'est 4 euros 50.", pron: "트레 비앙. 세 캬트 뢰로 상캉트", ko: "좋아요. 4유로 50입니다." }
    ],
    tip: "프랑스 카페에서 \"un café\"는 에스프레소 한 잔이에요. 우유를 넣고 싶으면 \"un café crème\" 또는 \"un café au lait\"라고 해야 해요. 앉아서 마시면 \"Sur place\"(쉬르 쁠라스), 포장하면 \"À emporter\"(아 앙뽀르테)예요."
  },
  {
    day: 9,
    cat: "food",
    title: "마트에서 물건 위치 묻기",
    phrase: "Où sont les œufs ?",
    pron: "우 쏭 레즈?",
    ko: "달걀은 어디에 있나요?",
    dialog: [
      { who: "나", fr: "Excusez-moi, où sont les œufs ?", pron: "엑스퀴제 무아, 우 쏭 레즈?", ko: "실례해요, 달걀은 어디 있나요?" },
      { who: "직원", fr: "Au fond à droite, rayon frais.", pron: "오 퐁 아 드루아트, 헤이옹 프레", ko: "맨 안쪽 오른쪽, 신선식품 코너에요." },
      { who: "나", fr: "Merci beaucoup !", pron: "메르시 보쿠!", ko: "정말 감사합니다!" }
    ],
    tip: "\"Où est… ?\"(우 에 = …은 어디에 있나요?)는 단수, \"Où sont… ?\"(우 쏭)는 복수예요. 단어만 바꿔 끼우면 마트·백화점 어디서나 통하는 만능 패턴이에요."
  },
  {
    day: 10,
    cat: "food",
    title: "계산할 때 카드로 내기",
    phrase: "Je peux payer par carte ?",
    pron: "즈 뿌 페이에 빠르 까르트?",
    ko: "카드로 계산해도 될까요?",
    dialog: [
      { who: "나", fr: "Je peux payer par carte ?", pron: "즈 뿌 페이에 빠르 까르트?", ko: "카드로 계산해도 되나요?" },
      { who: "캐셔", fr: "Oui, sans problème.", pron: "위, 상 프롭블렘", ko: "네, 문제없어요." },
      { who: "나", fr: "Par carte, s'il vous plaît.", pron: "빠르 까르트, 실 부 플레", ko: "카드로 할게요." }
    ],
    tip: "프랑스 마트 카드 결제는 보통 1유로부터 되지만, 소액은 현금만 받는 작은 가게도 있어요. 계산 전에 \"La carte, ça marche ?\"(라 까르트, 사 마르슈? = 카드 되나요?)라고 확인하면 더 구어체예요. 영수증은 \"Le ticket, s'il vous plaît\"예요."
  },
  {
    day: 11,
    cat: "food",
    title: "시장에서 과일 사기",
    phrase: "Je voudrais un kilo de pommes.",
    pron: "즈 부드레 앙 킬로 드 뽐",
    ko: "사과 1킬로 주세요.",
    dialog: [
      { who: "나", fr: "Bonjour, je voudrais un kilo de pommes, s'il vous plaît.", pron: "봉주르, 즈 부드레 앙 킬로 드 뽐, 실 부 플레", ko: "안녕하세요, 사과 1킬로 주세요." },
      { who: "상인", fr: "Voilà. Et avec ceci ?", pron: "부알라. 에 아벡 스씨?", ko: "여기요. 더 필요한 건요?" },
      { who: "나", fr: "Ça fait combien ?", pron: "사 패 꽁비앙?", ko: "얼마예요?" }
    ],
    tip: "시장·상점에서 \"Je voudrais…\"(즈 부드레 = …를 원해요)가 가장 공손한 주문 표현이에요. \"Je veux\"(즈 뵈)는 '나 이거 줄래'처럼 들려 무례하게 느껴질 수 있어요."
  },
  {
    day: 12,
    cat: "food",
    title: "포장 주문하기",
    phrase: "À emporter, s'il vous plaît.",
    pron: "아 앙뽀르테, 실 부 플레",
    ko: "포장해 주세요.",
    dialog: [
      { who: "점원", fr: "Sur place ou à emporter ?", pron: "쉬르 쁠라스 우 아 앙뽀르테?", ko: "드시고 가세요, 포장해 가세요?" },
      { who: "나", fr: "À emporter, s'il vous plaît.", pron: "아 앙뽀르테, 실 부 플레", ko: "포장해 주세요." },
      { who: "점원", fr: "Très bien, dans un instant.", pron: "트레 비앙, 당 잔 앵스땅", ko: "네, 잠시만요." }
    ],
    tip: "파리 카페·빵집에서 테이크아웃은 \"à emporter\"예요. 매장에서 마시면 가격이 조금 더 비싸고, 테라스 자리에 앉으면 서비스 요금이 붙기도 해요. 받을 때도 \"Merci, bonne journée !\" 한마디면 충분해요."
  },

  /* ───────── 교통·길찾기 (Day 13~18) ───────── */
  {
    day: 13,
    cat: "move",
    title: "지하철역 위치 묻기",
    phrase: "Où est la station de métro ?",
    pron: "우 에 라 스따시옹 드 메트로?",
    ko: "지하철역이 어디에 있나요?",
    dialog: [
      { who: "나", fr: "Excusez-moi, où est la station de métro ?", pron: "엑스퀴제 무아, 우 에 라 스따시옹 드 메트로?", ko: "실례해요, 지하철역 어디에 있나요?" },
      { who: "행인", fr: "Tout droit, à 100 mètres.", pron: "뚜 드루아, 아 상 메트르", ko: "쭉 직진해서 100미터예요." },
      { who: "나", fr: "Merci beaucoup !", pron: "메르시 보쿠!", ko: "감사합니다!" }
    ],
    tip: "파리 지하철 입구는 'M' 표시와 낮은 철제 난간으로 되어 있어요. 같은 이름의 역도 출구가 여러 개라 약속 장소는 \"sortie 3\"처럼 출구 번호까지 정하는 게 좋아요."
  },
  {
    day: 14,
    cat: "move",
    title: "길 묻기",
    phrase: "Pour aller à la Tour Eiffel, s'il vous plaît ?",
    pron: "뿌르 알레 아 라 투르 에펠, 실 부 플레?",
    ko: "에펠탑에 가려면 어떻게 가나요?",
    dialog: [
      { who: "나", fr: "Pour aller à la Tour Eiffel, s'il vous plaît ?", pron: "뿌르 알레 아 라 투르 에펠, 실 부 플레?", ko: "에펠탑에 가려면 어떻게 가나요?" },
      { who: "행인", fr: "Prenez le métro ligne 6, direction Étoile.", pron: "프르네 르 메트로 리뉴 시스, 디렉시옹 에투알", ko: "6호선 에투알 방면으로 타세요." },
      { who: "나", fr: "C'est loin d'ici ?", pron: "세 루앙 디씨?", ko: "여기서 먼가요?" }
    ],
    tip: "프랑스어로 길을 물을 때는 \"Pour aller à + 장소, s'il vous plaît ?\"가 가장 자연스러워요. 상대가 \"Tournez à gauche / à droite\"(왼쪽/오른쪽으로 도세요), \"Tout droit\"(직진)를 말해요."
  },
  {
    day: 15,
    cat: "move",
    title: "지하철 갈아타기",
    phrase: "Il faut changer où ?",
    pron: "일 포 샹제 우?",
    ko: "어디에서 갈아타야 하나요?",
    dialog: [
      { who: "나", fr: "Excusez-moi, c'est quelle ligne pour Montmartre ?", pron: "엑스퀴제 무아, 세 켈 리뉴 뿌르 몽마르트르?", ko: "실례해요, 몽마르트르는 몇 호선이에요?" },
      { who: "행인", fr: "La ligne 2. Il faut changer à Pigalle.", pron: "라 리뉴 두. 일 포 샹제 아 피갈", ko: "2호선이요. 피갈 역에서 갈아타세요." },
      { who: "나", fr: "Merci !", pron: "메르시!", ko: "고마워요!" }
    ],
    tip: "\"Il faut + 동사원형\"은 '…해야 한다'는 뜻으로, \"Il faut changer\"(갈아타야 해요), \"Il faut descendre\"(내려야 해요)처럼 자주 써요. 지하철 노선은 \"la ligne 1\"처럼 말해요."
  },
  {
    day: 16,
    cat: "move",
    title: "버스에서 내릴 정류장 확인",
    phrase: "C'est le prochain arrêt ?",
    pron: "세 르 쁘로샹 아헤?",
    ko: "다음 정류장이 그 곳인가요?",
    dialog: [
      { who: "나", fr: "Excusez-moi, c'est le prochain arrêt pour le Louvre ?", pron: "엑스퀴제 무아, 세 르 쁘로샹 아헤 뿌르 르 루브르?", ko: "실례해요, 루브르는 다음 정류장인가요?" },
      { who: "승객", fr: "Non, c'est après.", pron: "농, 세 타프레", ko: "아니요, 그 다음이에요." },
      { who: "나", fr: "Merci. Vous descendez ?", pron: "메르시. 부 데쌍데?", ko: "감사합니다. 내리시나요?" }
    ],
    tip: "버스에서 내릴 때는 \"Vous descendez ?\"라고 물어 앞사람에게 양해를 구해요. 내릴 때는 \"Pardon\"이라고 말하며 지나가면 돼요. 정류장 이름은 차 안 안내판에 표시돼요."
  },
  {
    day: 17,
    cat: "move",
    title: "택시 타고 주소 말하기",
    phrase: "Je voudrais aller à cette adresse.",
    pron: "즈 부드레 알레 아 세트 아드레스",
    ko: "이 주소로 가 주세요.",
    dialog: [
      { who: "나", fr: "Bonjour, vous êtes libre ?", pron: "봉주르, 부 제트 리브르?", ko: "안녕하세요, 탈 수 있나요?" },
      { who: "기사", fr: "Oui, montez.", pron: "위, 몽테", ko: "네, 타세요." },
      { who: "나", fr: "Je voudrais aller à cette adresse, s'il vous plaît.", pron: "즈 부드레 알레 아 세트 아드레스, 실 부 플레", ko: "이 주소로 가 주세요." }
    ],
    tip: "파리 택시는 손을 들면 서지만, 공식 택시 승강장(arrêt de taxi)을 이용하는 게 안전해요. 주소는 프랑스어로 적힌 화면을 그대로 보여 주면 실수가 없어요. 카드 결제는 \"On peut payer par carte ?\"(옹 뿌 페이에 빠르 까르트?)로 물어요."
  },
  {
    day: 18,
    cat: "move",
    title: "기차역에서 시간·홈 묻기",
    phrase: "À quelle heure est le prochain train ?",
    pron: "아 켈 뢰르 에 르 쁘로샹 트랭?",
    ko: "다음 기차는 몇 시예요?",
    dialog: [
      { who: "나", fr: "À quelle heure est le prochain train pour Lyon ?", pron: "아 켈 뢰르 에 르 쁘로샹 트랭 뿌르 리옹?", ko: "리옹 가는 다음 기차는 몇 시예요?" },
      { who: "역무원", fr: "À 14 heures 20, voie 7.", pron: "아 카토르 뢰르 뱅, 부아 셋", ko: "14시 20분, 7번 홈이요." },
      { who: "나", fr: "Sur quel quai ?", pron: "쉬르 켈 케?", ko: "몇 번 홈이에요?" }
    ],
    tip: "기차역에서는 '홈'을 \"voie\"(부아) 또는 \"quai\"(케)라고 해요. 지방행 TGV는 출발 20~30분 전에 타는 칸 번호가 안내판에 표시되니 확인하고, 개찰구에 표를 태그한 뒤 타세요."
  },

  /* ───────── 집·부동산·택배 (Day 19~24) ───────── */
  {
    day: 19,
    cat: "home",
    title: "부동산에 매물 문의하기",
    phrase: "Je vous appelle au sujet de l'appartement.",
    pron: "즈 부 자펠 오 쉬제 드 라빠르트망",
    ko: "아파트 건으로 전화드렸어요.",
    dialog: [
      { who: "나", fr: "Bonjour, je vous appelle au sujet de l'appartement à Paris 15e.", pron: "봉주르, 즈 부 자펠 오 쉬제 드 라빠르트망 아 파리 캉진엠", ko: "안녕하세요, 파리 15구 아파트 건으로 전화드렸어요." },
      { who: "중개인", fr: "Oui, il est toujours disponible.", pron: "위, 일 에 투주르 디스포니블", ko: "네, 아직 구할 수 있어요." },
      { who: "나", fr: "Est-ce que je peux le visiter ?", pron: "에스 크 즈 뿌 르 비지테?", ko: "방문해 볼 수 있을까요?" }
    ],
    tip: "프랑스 부동산은 전화가 잘 안 연결되고 메일로 답하는 경우가 많아요. 통화가 되면 \"Je vous appelle au sujet de…\"로 시작하면 목적이 분명해요. \"disponible\"은 '아직 계약 전'이라는 뜻이에요."
  },
  {
    day: 20,
    cat: "home",
    title: "집 보기 약속 잡기",
    phrase: "On peut fixer un rendez-vous ?",
    pron: "옹 뿌 픽세 앙 랑데부?",
    ko: "방문 날짜를 잡을 수 있을까요?",
    dialog: [
      { who: "나", fr: "Est-ce que je peux visiter l'appartement cette semaine ?", pron: "에스 크 즈 뿌 비지테 라빠르트망 세트 스멘?", ko: "이번 주에 아파트를 볼 수 있을까요?" },
      { who: "중개인", fr: "Oui, jeudi à 18 heures, ça vous va ?", pron: "위, 주디 아 디즈뵈르, 사 부 바?", ko: "네, 목요일 6시 괜찮으세요?" },
      { who: "나", fr: "Parfait, je note le rendez-vous.", pron: "파르페, 즈 노트 르 랑데부", ko: "좋아요, 약속 적어 둘게요." }
    ],
    tip: "\"Ça vous va ?\"는 '괜찮으세요?'라는 뜻이에요. 날짜를 정할 때는 요일·시간을 그대로 되읽어 확인하세요. \"rendez-vous\"(랑데부)는 약속·예약을 모두 뜻해요."
  },
  {
    day: 21,
    cat: "home",
    title: "월세·관리비·난방 묻기",
    phrase: "Le loyer, c'est combien ?",
    pron: "르 루아예, 세 꽁비앙?",
    ko: "월세는 얼마예요?",
    dialog: [
      { who: "나", fr: "Le loyer, c'est combien par mois ?", pron: "르 루아예, 세 꽁비앙 빠르 무아?", ko: "월세는 한 달에 얼마예요?" },
      { who: "중개인", fr: "1 200 euros, charges comprises.", pron: "밀 드 상 뢰로, 샤르주 꽁쁘리즈", ko: "1,200유로, 관리비 포함이에요." },
      { who: "나", fr: "Le chauffage est collectif ?", pron: "르 쇼파주 에 꼴렉티프?", ko: "난방은 중앙난방인가요?" }
    ],
    tip: "프랑스 월세는 \"loyer + charges\"(관리비)로 나눠 말해요. \"charges comprises\"는 관리비 포함이라는 뜻이에요. 난방은 \"chauffage collectif\"(중앙난방)와 \"chauffage individuel\"(개별난방)을 꼭 확인하세요."
  },
  {
    day: 22,
    cat: "home",
    title: "임대 서류 제출하고 송금 묻기",
    phrase: "Voici mon dossier.",
    pron: "부아시 몽 도시에",
    ko: "여기 제 서류예요.",
    dialog: [
      { who: "나", fr: "Voici mon dossier : passeport, justificatif de revenus et garant.", pron: "부아시 몽 도시에: 파스포르, 쥐스티피카티프 드 르브뉘 에 가랑", ko: "여기 서류예요: 여권, 소득 증빙, 보증인이에요." },
      { who: "중개인", fr: "Très bien, je le transmets au propriétaire.", pron: "트레 비앙, 즈 르 트랑스메 오 프로프리에테르", ko: "좋아요, 임대인에게 전달할게요." },
      { who: "나", fr: "Je peux payer par virement ?", pron: "즈 뿌 페이에 빠르 비르망?", ko: "계좌이체로 낼 수 있나요?" }
    ],
    tip: "\"dossier\"는 임대 심사 서류 묶음을 말해요. \"propriétaire\"는 임대인, \"locataire\"는 임차인이에요. 계약이 확정되기 전에는 여권 사본 같은 민감한 서류를 아무에게나 보내지 않도록 주의하세요."
  },
  {
    day: 23,
    cat: "home",
    title: "택배 찾으러 우체국·픽업점 가기",
    phrase: "J'ai un avis de passage.",
    pron: "제 앙 나비 드 빠사주",
    ko: "택배 부재중 안내를 받았어요.",
    dialog: [
      { who: "나", fr: "Bonjour, j'ai un avis de passage pour un colis.", pron: "봉주르, 제 앙 나비 드 빠사주 뿌르 앙 꼴리", ko: "안녕하세요, 택배 부재중 안내를 받았어요." },
      { who: "우체국", fr: "Vous avez une pièce d'identité ?", pron: "부 자베 윈 피에스 디당티테?", ko: "신분증 가지고 오셨어요?" },
      { who: "나", fr: "Oui, voici mon passeport.", pron: "위, 부아시 몽 파스포르", ko: "네, 여기 여권이요." }
    ],
    tip: "집에 없을 때 택배는 우체국이나 근처 픽업점(point relais)에 보관돼요. 안내 쪽지(avis de passage)나 문자에 적힌 번호와 신분증을 챙겨 가세요. \"Je voudrais récupérer un colis\"(즈 부드레 헤퀴페레 앙 꼴리 = 택배 찾으러 왔어요)도 함께 외워 두세요."
  },
  {
    day: 24,
    cat: "home",
    title: "이웃·관리인에게 도움 요청하기",
    phrase: "Il n'y a plus d'eau chaude.",
    pron: "일 니 아 쁠뤼 도 쇼드",
    ko: "온수가 안 나와요.",
    dialog: [
      { who: "나", fr: "Bonjour, je suis votre nouveau voisin.", pron: "봉주르, 즈 쉬이 보트르 누보 부아쌩", ko: "안녕하세요, 새로 이사 온 이웃이에요." },
      { who: "이웃", fr: "Bonjour ! Bienvenue dans l'immeuble.", pron: "봉주르! 비앙브뉘 당 리멥블", ko: "안녕하세요! 건물에 오신 걸 환영해요." },
      { who: "나", fr: "Excusez-moi, il n'y a plus d'eau chaude. Pouvez-vous appeler le gardien ?", pron: "엑스퀴제 무아, 일 니 아 쁠뤼 도 쇼드. 뿌베 부 아쁠레 르 가르디앙?", ko: "죄송해요, 온수가 안 나와요. 관리인에게 전화해 주실 수 있나요?" }
    ],
    tip: "프랑스 아파트에는 관리인(gardien·gardienne)이 있는 건물이 많아요. 이웃과는 엘리베이터에서도 \"Bonjour\"로 인사하는 게 기본이에요. \"Il n'y a plus de…\"는 '…이 다 떨어졌어요 / 안 나와요'라는 뜻이에요."
  },

  /* ───────── 학교·병원·관공서·긴급상황 (Day 25~30) ───────── */
  {
    day: 25,
    cat: "life",
    title: "학교에 아이 입학 문의하기",
    phrase: "Je voudrais inscrire mon enfant à l'école.",
    pron: "즈 부드레 앙스크리르 몽 낭팡 아 레꼴",
    ko: "아이를 학교에 입학시키고 싶어요.",
    dialog: [
      { who: "나", fr: "Bonjour, je voudrais inscrire mon enfant à l'école.", pron: "봉주르, 즈 부드레 앙스크리르 몽 낭팡 아 레꼴", ko: "안녕하세요, 아이를 학교에 입학시키고 싶어요." },
      { who: "교무실", fr: "Vous habitez dans le quartier ?", pron: "부 자비테 당 르 카르티에?", ko: "이 동네에 사세요?" },
      { who: "나", fr: "Oui, voici mon justificatif de domicile.", pron: "위, 부아시 몽 쥐스티피카티프 드 도미실", ko: "네, 거주 증명서 여기 있어요." }
    ],
    tip: "프랑스 공립학교는 사는 곳(주소)으로 배정돼요. \"justificatif de domicile\"(거주 증명서)은 임대계약서·전기 고지서 등이에요. \"inscrire\"(앙스크리르)는 '등록하다'라는 뜻이에요."
  },
  {
    day: 26,
    cat: "life",
    title: "선생님 면담 예약 확인하기",
    phrase: "J'ai rendez-vous avec le professeur.",
    pron: "제 랑데부 아벡 르 쁘로페쇠르",
    ko: "선생님과 면담 약속이 있어요.",
    dialog: [
      { who: "나", fr: "Bonjour, j'ai rendez-vous avec le professeur de mon fils.", pron: "봉주르, 제 랑데부 아벡 르 쁘로페쇠르 드 몽 피스", ko: "안녕하세요, 아들 담임 선생님과 약속이 있어요." },
      { who: "교직원", fr: "Oui, c'est à quel nom ?", pron: "위, 세 타 켈 농?", ko: "네, 성함이 어떻게 되세요?" },
      { who: "나", fr: "Au nom de Lee.", pron: "오 농 드 리", ko: "리(성이)예요." }
    ],
    tip: "\"C'est à quel nom ?\"는 예약자 이름을 묻는 말이에요. \"Au nom de…\"라고 답하면 돼요. \"professeur\"는 선생님, 초등학교 담임 선생님은 \"maître / maîtresse\"라고 해요."
  },
  {
    day: 27,
    cat: "life",
    title: "병원·의사 진료 예약하기",
    phrase: "Je voudrais prendre rendez-vous chez le médecin.",
    pron: "즈 부드레 쁘랑드르 랑데부 셰 르 메드쌩",
    ko: "진료 예약을 하고 싶어요.",
    dialog: [
      { who: "나", fr: "Bonjour, je voudrais prendre rendez-vous chez le médecin.", pron: "봉주르, 즈 부드레 쁘랑드르 랑데부 셰 르 메드쌩", ko: "안녕하세요, 진료 예약을 하고 싶어요." },
      { who: "접수", fr: "Vous êtes disponible quand ?", pron: "부 제트 디스포니블 깡?", ko: "언제 괜찮으세요?" },
      { who: "나", fr: "Demain matin, si possible.", pron: "드멩 마탱, 시 포시블", ko: "가능하면 내일 아침이요." }
    ],
    tip: "프랑스는 '주치의(médecin traitant)' 제도가 있어 아픈 곳에 따라 일반의(généraliste)나 전문의(spécialiste)를 예약해요. 응급이 아니면 당일 진료는 어려우니 급하면 \"C'est urgent\"(세 튀르장 = 긴급해요)을 꼭 말하세요."
  },
  {
    day: 28,
    cat: "life",
    title: "약국에서 증상 말하기",
    phrase: "J'ai mal à la tête et j'ai de la fièvre.",
    pron: "제 말 아 라 테트 에 제 드 라 피에브르",
    ko: "머리가 아프고 열이 나요.",
    dialog: [
      { who: "의사", fr: "Qu'est-ce qui vous arrive ?", pron: "케스 키 부 자리브?", ko: "어디가 어떻게 되셨어요?" },
      { who: "나", fr: "J'ai mal à la tête et j'ai de la fièvre depuis hier.", pron: "제 말 아 라 테트 에 제 드 라 피에브르 드퓌 이에르", ko: "어제부터 머리가 아프고 열이 나요." },
      { who: "의사", fr: "Je vais vous faire une ordonnance.", pron: "즈 베 부 페르 윈 오르도낭스", ko: "처방전을 써 드릴게요." }
    ],
    tip: "\"J'ai mal à…\" 뒤에 신체 부위를 붙이면 '…가 아파요'예요(à la tête 머리, au ventre 배, à la gorge 목). 약국에서는 \"Bonjour, j'ai de la fièvre\"(열이 있어요)라고 하면 약사가 상담해 줘요. 아이 진료는 \"pour mon enfant\"(푸르 몽 낭팡)를 덧붙여요."
  },
  {
    day: 29,
    cat: "life",
    title: "은행·관공서에서 용건 말하기",
    phrase: "Je voudrais ouvrir un compte bancaire.",
    pron: "즈 부드레 우브리르 앙 꽁트 방케르",
    ko: "은행 계좌를 개설하고 싶어요.",
    dialog: [
      { who: "나", fr: "Bonjour, j'ai rendez-vous à 10 heures.", pron: "봉주르, 제 랑데부 아 디즈뢰르", ko: "안녕하세요, 10시에 약속이 있어요." },
      { who: "직원", fr: "Oui, c'est pour quoi ?", pron: "위, 세 푸르 쿠아?", ko: "네, 무슨 일로 오셨어요?" },
      { who: "나", fr: "Je voudrais ouvrir un compte bancaire.", pron: "즈 부드레 우브리르 앙 꽁트 방케르", ko: "은행 계좌를 개설하고 싶어요." }
    ],
    tip: "은행·관공서에서는 \"J'ai rendez-vous\"(예약했어요)로 시작하면 빠르게 안내받아요. \"C'est pour quoi ?\"는 용건을 묻는 말이에요. 통장·행정 서류는 여권과 주소 증빙이 기본이에요."
  },
  {
    day: 30,
    cat: "life",
    title: "긴급상황에서 도움 요청하기",
    phrase: "Au secours ! Appelez la police !",
    pron: "오 스쿠르! 아쁠레 라 폴리스!",
    ko: "도와주세요! 경찰을 불러 주세요!",
    dialog: [
      { who: "나", fr: "Au secours ! Appelez la police, s'il vous plaît !", pron: "오 스쿠르! 아쁠레 라 폴리스, 실 부 플레!", ko: "도와주세요! 경찰을 불러 주세요!" },
      { who: "행인", fr: "Qu'est-ce qui se passe ?", pron: "케스 키 스 파스?", ko: "무슨 일이에요?" },
      { who: "나", fr: "J'ai perdu mon sac. Je suis perdu.", pron: "제 페르뒤 몽 삭. 즈 쉬이 페르뒤", ko: "가방을 잃어버렸어요. 길을 잃었어요." }
    ],
    tip: "프랑스 긴급 번호는 경찰 17, 소방·구급 18, 유럽 공통 긴급 112예요. \"Appelez le 15\"(아쁠레 르 캉즈)처럼 번호를 말해도 돼요. 도난·분실 신고는 경찰서(commissariat)에서 \"Je voudrais porter plainte\"(즈 부드레 포르테 플랭트 = 신고하고 싶어요)라고 말해요."
  }
];
