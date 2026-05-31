export interface DetailedPlanItem {
  week: string;
  title: string;
  description: string;
}

export interface SessionStudy {
  id: number;
  title: string;
  mentor: string;
  schedule: string;
  difficulty: number;
  difficultyText: string;
  tags: string[];
  bullets: string[];
  year: string;
  semester: string;
  iconType: string;
  gradient: string;
  description: string;
  detailedPlan: DetailedPlanItem[];
  applyUrl: string;
  applyStatus: "ready" | "open" | "closed";
  applyDeadline?: string;
  targetAudience: string[];
}

export const sessions: SessionStudy[] = [
  {
    id: 1,
    title: "임마누엘 퀸트",
    mentor: "최현서",
    schedule: "월요일 18:00 - 19:00",
    difficulty: 4,
    difficultyText: "보통",
    tags: ["데이터", "금융/투자"],
    bullets: [
      "컴퓨터공학을 통해 금융 데이터를 분석하고 투자 전략을 설계하는 스터디",
      "알고리즘적 사고를 세우는 데 집중, 합리적 투자 프로세스 탐구",
    ],
    year: "2026",
    semester: "1학기",
    iconType: "chart",
    gradient: "from-[#477ef4] via-[#2d5be3] to-[#122fa4]",
    description: "컴퓨터공학적 기법과 금융 데이터 분석을 융합하여 정량적 투자(Quant) 전략을 개발하고 검증하는 스터디입니다. 단순한 감에 의존한 투자가 아닌, 통계와 수학적 알고리즘을 기반으로 한 합리적인 포트폴리오 구성 및 자산 배분 프로세스를 완성합니다. 금융 지식이 전혀 없더라도 프로그래밍을 통한 실증 데이터 처리에 관심이 있는 크루라면 누구나 환영합니다.",
    targetAudience: [
      "파이썬이나 데이터 분석 기본기를 갖춘 분",
      "주식, 퀀트 투자 및 알고리즘 트레이딩에 관심이 많은 분",
      "데이터 분석 프로젝트 포트폴리오를 만들고 싶은 분"
    ],
    applyUrl: "https://notion.so/likelion-tuk/quant-study",
    applyStatus: "open",
    applyDeadline: "2026.06.15 23:59",
    detailedPlan: [
      { week: "1주차", title: "퀀트 투자 소개 및 데이터 획득", description: "퀀트 투자의 기초 철학을 배우고, Pandas 및 FinanceDataReader 라이브러리를 활용해 국내외 주가 데이터를 수집합니다." },
      { week: "2주차", title: "기술적 지표 계산 및 시각화", description: "이동평균선(MA), RSI, MACD 등 다양한 기술적 지표들을 코드로 직접 구현하고 차트로 나타내는 실습을 진행합니다." },
      { week: "3주차", title: "백테스팅 프레임워크 구축", description: "과거 데이터를 기반으로 특정 매매 전략이 실제로 유효했는지 검증하는 자체 백테스팅 엔진을 작성합니다." },
      { week: "4주차", title: "포트폴리오 최적화 이론", description: "마코위츠의 효율적 투자선(Mean-Variance Optimization) 이론을 배우고, 최적의 자산 배분 비중을 계산합니다." }
    ]
  },
  {
    id: 2,
    title: "README.md",
    mentor: "송준우",
    schedule: "월요일 15:30 - 17:00",
    difficulty: 3,
    difficultyText: "보통",
    tags: ["풀스택", "웹 개발"],
    bullets: [
      "프론트엔드에서 백엔드, 데이터베이스까지 웹 서비스가 만들어지는 전 흐름을 경험하는 커리큘럼",
      "개발을 처음 시작할 때 마주치는 것부터 차근차근 다루는 스터디",
    ],
    year: "2026",
    semester: "1학기",
    iconType: "stairs",
    gradient: "from-[#3e84f6] via-[#2360db] to-[#153caa]",
    description: "웹 서비스를 실제로 구축하는 과정에서 직면하는 핵심 개념들을 프론트엔드(Client), 백엔드(Server), 데이터베이스(DB) 관점에서 균형 있게 다루는 풀스택 기초 입문 스터디입니다. 복잡한 이론에 매몰되지 않고, 각 주차별로 작동하는 결과물을 직접 눈으로 보며 웹 개발의 전체적인 큰 그림을 확실하게 이해할 수 있도록 구성했습니다.",
    targetAudience: [
      "기본적인 HTML/CSS 학습을 마쳤으나 다음 단계로 나아가지 못하는 분",
      "서버와 클라이언트의 통신 구조를 직접 실습해보고 싶은 분",
      "처음부터 끝까지 나만의 동작하는 웹 토이 프로젝트를 만들고 싶은 분"
    ],
    applyUrl: "https://notion.so/likelion-tuk/readme-study",
    applyStatus: "open",
    applyDeadline: "2026.06.15 23:59",
    detailedPlan: [
      { week: "1주차", title: "인터넷의 원리와 클라이언트 레이아웃", description: "DNS, IP, HTTP에 대한 기초적인 원리를 파악하고, 모던 CSS Flex/Grid 레이아웃을 통해 반응형 화면을 설계합니다." },
      { week: "2주차", title: "JavaScript와 동적 브라우저 조작", description: "Vanilla JavaScript의 핵심 이벤트 및 DOM API 조작 기법을 습득하여 화면에 동적인 인터랙션을 부여합니다." },
      { week: "3주차", title: "API의 이해와 JSON 데이터 페칭", description: "서버가 무엇인지 가볍게 배우고 fetch API를 활용해 외부 날씨나 영화 API로부터 데이터를 받아와 화면에 렌더링합니다." },
      { week: "4주차", title: "데이터베이스와 간단한 REST API 서버", description: "Node.js 및 Express를 활용해 내 로컬 서버를 구동하고, 로컬 파일 시스템을 DB로 활용해 방명록 API를 만들어봅니다." }
    ]
  },
  {
    id: 3,
    title: "DFS하다가 길 잃음",
    mentor: "인시환, 정유찬",
    schedule: "수요일 17:00 - 18:30",
    difficulty: 4,
    difficultyText: "보통",
    tags: ["알고리즘", "자료구조"],
    bullets: [
      "알고리즘 구현과 함께 문제를 해결하는 사고방식까지 길러주는 스터디",
      "큐, 스택 같은 기본 자료구조부터 탐색 알고리즘까지",
    ],
    year: "2026",
    semester: "1학기",
    iconType: "chart",
    gradient: "from-[#2968ed] via-[#1a47cd] to-[#0e2794]",
    description: "컴퓨터공학 및 테크니컬 코딩 테스트의 필수 관문인 자료구조와 알고리즘의 원리를 깨우치는 스터디입니다. 문제를 무작정 많이 풀기보다 큐, 스택, 트리, 그래프 등 핵심 자료구조가 작동하는 시각적이고 직관적인 이해를 제공합니다. 자료구조의 효율적인 활용 방안과 탐색 알고리즘의 최적화 패턴을 토의 형식으로 익힙니다.",
    targetAudience: [
      "파이썬, 자바, C++ 등 최소 한 개 언어의 기본 문법을 떼신 분",
      "코딩 테스트를 준비하기 시작했으나 무엇부터 공부해야 할지 막막한 분",
      "단순 구현을 넘어 효율성(시간/공간 복잡도)을 고민하기 시작한 분"
    ],
    applyUrl: "https://notion.so/likelion-tuk/algorithm-dfs",
    applyStatus: "open",
    applyDeadline: "2026.06.15 23:59",
    detailedPlan: [
      { week: "1주차", title: "시간 복잡도와 기본 배열/연결 리스트", description: "O(N) 표기법의 숨은 의미를 배우고, 데이터를 다루는 가장 원초적인 메모리 구조의 차이를 이해합니다." },
      { week: "2주차", title: "스택(Stack)과 큐(Queue)의 실전 활용", description: "LIFO와 FIFO의 매커니즘을 애니메이션 형태로 파악하고, 백준/프로그래머스 실전 괄호 검사 및 대기열 문제 해결 방안을 토론합니다." },
      { week: "3주차", title: "재귀(Recursion)의 원리와 DFS 깊이 우선 탐색", description: "함수가 스스로를 호출하는 메모리 스택 프레임을 마스터하고, 미로 찾기와 트리 탐색의 단골 주제인 DFS 알고리즘을 분석합니다." },
      { week: "4주차", title: "큐를 활용한 BFS 너비 우선 탐색", description: "최단 경로를 탐색하는 BFS 알고리즘의 논리를 그림으로 표현해보고, DFS와의 성능 분석 및 실전 그래프 탐색 문제에 적용합니다." }
    ]
  },
  {
    id: 4,
    title: "Next.js 16 App Router 격파",
    mentor: "박넥스트",
    schedule: "금요일 19:30 - 21:00",
    difficulty: 5,
    difficultyText: "심화",
    tags: ["프론트엔드", "Next.js"],
    bullets: [
      "React Server Components(RSC) 아키텍처와 최적의 데이터 페칭 캐시 최적화",
      "프로덕션 레벨 서비스 론칭을 위한 웹 성능 튜닝 및 SEO 최적화 기법",
    ],
    year: "2026",
    semester: "1학기",
    iconType: "stairs",
    gradient: "from-[#1d4ed8] via-[#1e40af] to-[#1e3a8a]",
    description: "React 생태계의 최고 핵심 기술인 Next.js의 최신 버전(v16) App Router 아키텍처를 심도 있게 격파하는 하드코어 실무 중심 스터디입니다. Client Component와 Server Component의 경계를 이해하고, 데이터 페칭 캐싱 전략과 PPR(Partial Prerendering), 미들웨어, SEO 전략까지 복잡한 대형 프로덕션 서비스 개발을 위해 필요한 어드밴스드 기법들을 완벽 마스터합니다.",
    targetAudience: [
      "React에 대한 깊은 이해를 갖추고 Next.js로 확장하고 싶은 분",
      "RSC(React Server Components)의 상태 관리 및 동작 원리가 궁금한 분",
      "대기업 기술 블로그 수준의 웹 성능 최적화와 SEO 튜닝 포트폴리오가 필요한 분"
    ],
    applyUrl: "https://notion.so/likelion-tuk/nextjs-master",
    applyStatus: "open",
    applyDeadline: "2026.06.18 23:59",
    detailedPlan: [
      { week: "1주차", title: "Next.js 16 패러다임과 RSC의 탄생 배경", description: "서버 중심 웹 아키텍처의 부활과 React Server Components가 클라이언트 상태 관리 구조를 어떻게 단순화하는지 이론과 토론을 진행합니다." },
      { week: "2주차", title: "Dynamic Routing & Layout 패턴 마스터", description: "병렬 라우팅(Parallel Routes), 가로채기 라우팅(Intercepting Routes), 그리고 중첩 레이아웃을 통해 복잡한 모달 구조 및 슬라이드 UI를 구현합니다." },
      { week: "3주차", title: "캐시 아키텍처(4가지 캐시) 및 재검증 전략", description: "Request Memoization, Data Cache, Full Route Cache, Router Cache의 동작을 도식화하고, 태그 및 세그먼트 수준의 온디맨드 재검증 기법을 심화 분석합니다." },
      { week: "4주차", title: "Partial Prerendering(PPR) 및 미들웨어 응용", description: "Next.js 16의 꽃인 PPR 설정을 적용하여 정적 프레임과 동적 데이터를 실시간 합성하는 고급 기법과, JWT 토큰 기반 미들웨어 인증을 구현합니다." }
    ]
  },
  {
    id: 5,
    title: "Figma로 그리는 감성 프로토타입",
    mentor: "김디자인",
    schedule: "화요일 17:00 - 18:30",
    difficulty: 2,
    difficultyText: "입문",
    tags: ["기획/디자인", "Figma"],
    bullets: [
      "디자인 툴 사용이 낯선 초보자들을 위한 직관적인 Figma 피그마 워크숍",
      "와이어프레임 설계부터 하이파이 목업 제작 및 생생한 인터랙션 프로토타이핑",
    ],
    year: "2026",
    semester: "1학기",
    iconType: "code",
    gradient: "from-[#db2777] via-[#9d174d] to-[#4c0519]",
    description: "생각만 하던 서비스 아이디어를 누구나 감동을 느낄 수 있는 시각적 UI와 프로토타입으로 탄생시키는 기획/디자인 입문 스터디입니다. 툴의 기본 조작법에서 출발하여 컴포넌트 관리, 변수(Variables)를 활용한 다크 모드 설계, 생동감 넘치는 스마트 애니메이션(Smart Animate)까지 다루며 디자이너와 협업할 준비가 된 매력적인 기획자/개발자로 성장합니다.",
    targetAudience: [
      "디자인이나 기획은 처음이지만 내 아이디어를 시각화해보고 싶은 분",
      "개발을 할 줄 알지만 디자이너의 피그마 시안을 잘 이해하고 설계하고 싶은 분",
      "포트폴리오에 어울리는 감성적인 서비스 메인 화면 디자인을 완성하고 싶은 분"
    ],
    applyUrl: "https://notion.so/likelion-tuk/figma-study",
    applyStatus: "open",
    applyDeadline: "2026.06.20 23:59",
    detailedPlan: [
      { week: "1주차", title: "피그마 기초 레이아웃 & 오토 레이아웃 마스터", description: "기초 툴 바 설명부터 웹/앱 디자인의 절반 이상을 차지하는 Auto Layout의 패딩, 간격 정렬 구조를 정교하게 연습합니다." },
      { week: "2주차", title: "컴포넌트 설계와 디자인 시스템의 핵심", description: "한 번 디자인하면 서비스 전체 화면이 연동되어 수정되는 컴포넌트(Component)와 다양한 베리에이션(Variant) 세트 설정을 체계적으로 익힙니다." },
      { week: "3주차", title: "스마트 애니메이션과 마이크로 인터랙션", description: "화면 전환, 마우스 호버, 아코디언 드롭다운 등의 화려한 UI 인터랙션을 실제 출시된 상용 앱 수준의 스마트 애니메이트 기능으로 구성합니다." },
      { week: "4주차", title: "실전 하이파이 목업 및 협업 프로세스", description: "내가 기획한 서비스의 핵심 기능 3가지를 화려한 감성 템플릿 바탕으로 디자인하고, 개발자에게 전달하기 위한 Inspect 가이드라인을 작성합니다." }
    ]
  },
  {
    id: 6,
    title: "LLM API로 설계하는 지능형 웹",
    mentor: "양인공",
    schedule: "수요일 19:00 - 20:30",
    difficulty: 3,
    difficultyText: "보통",
    tags: ["인공지능", "Python"],
    bullets: [
      "OpenAI GPT 및 Anthropic Claude API 연동을 통한 스마트 에이전트 설계",
      "LangChain 프레임워크와 벡터 데이터베이스를 활용한 RAG 검색 아키텍처 실습",
    ],
    year: "2026",
    semester: "1학기",
    iconType: "chart",
    gradient: "from-[#d97706] via-[#b45309] to-[#78350f]",
    description: "생성형 AI 패러다임에 맞서, 단순히 Chat GPT를 사용하는 수준을 넘어 GPT/Claude API를 연동한 똑똑한 나만의 웹 에이전트를 프로그래밍하는 스터디입니다. 프롬프트 엔지니어링 패턴 기법을 학습하고, 파이썬 기반 LangChain을 사용하여 외부 검색이나 메모리를 지닌 AI 챗봇을 설계하며, 내 문서를 기반으로 대답하는 RAG(검색 증강 생성) 시스템을 손수 완성합니다.",
    targetAudience: [
      "파이썬 기초 문법 및 비동기 API 통신에 대한 기초가 있는 분",
      "서비스에 생성형 AI 기능을 탑재해보고 싶거나 AI 스타트업 기술 스택이 궁금한 분",
      "내 장비 성능 한계 없이 클라우드 API를 활용해 초지능 앱을 만들고 싶은 분"
    ],
    applyUrl: "https://notion.so/likelion-tuk/llm-web",
    applyStatus: "ready",
    applyDeadline: "2026.07.01 23:59",
    detailedPlan: [
      { week: "1주차", title: "OpenAI API 기초와 플레이그라운드 활용", description: "시스템 프롬프트, Temperature, Top-p 등 LLM API의 핵심 파라미터를 이해하고 파이썬으로 첫 질문-답변 코드를 구현합니다." },
      { week: "2주차", title: "다단계 체인 및 메모리 탑재 (LangChain)", description: "질문의 맥락을 기억하는 AI 대화 체인을 생성하고, LangChain 프레임워크를 적용하여 정형화된 응답 포맷(JSON 등)을 뽑아내는 실습을 진행합니다." },
      { week: "3주차", title: "RAG 아키텍처와 벡터 데이터베이스 입문", description: "PDF나 텍스트 문서를 수천 조각(Chunk)으로 나누고(Embedding), ChromaDB/Pinecone 벡터 디비에 적재하여 문서 내용 기반 답변 챗봇을 설계합니다." },
      { week: "4주차", title: "AI 에이전트 설계와 간이 웹 배포", description: "AI가 스스로 계산기나 구글 검색 툴을 골라 실행하는 Agent 루프를 마스터하고, Streamlit 라이브러리를 활용해 하루 만에 작동하는 AI 웹앱을 배포합니다." }
    ]
  },
  {
    id: 7,
    title: "Spring Boot 무중단 Cloud 배포",
    mentor: "한스프링",
    schedule: "토요일 14:00 - 16:00",
    difficulty: 4,
    difficultyText: "보통",
    tags: ["백엔드", "DevOps"],
    bullets: [
      "Docker 컨테이너화 기법과 AWS EC2, RDS 클라우드 환경 배포 완벽 가이드",
      "GitHub Actions와 AWS S3, CodeDeploy를 결합한 CI/CD 무중단 자동화 파이프라인",
    ],
    year: "2025",
    semester: "2학기",
    iconType: "database",
    gradient: "from-[#059669] via-[#047857] to-[#064e3b]",
    description: "로컬에서 구동되던 스프링 부트 서버 프로젝트를 가상 컨테이너 환경인 Docker에 얹고, 대규모 유저 인프라가 대기하는 AWS 클라우드로 전송하는 실무 서버 배포 및 운영 가이드 스터디입니다. 깃허브 커밋 하나만으로 테스트, 빌드, 배포가 자동으로 일어나며 유저 서비스 중단 없이 순식간에 신버전이 업데이트되는 무중단 배포의 핵심 로드맵을 체계적으로 익힙니다.",
    targetAudience: [
      "스프링 부트나 기타 백엔드 프레임워크로 API 개발을 해보신 분",
      "수동 Jar 파일 전송 및 백그라운드 구동 배포 프로세스에 지친 분",
      "포트폴리오에 AWS 인프라 설계도와 CI/CD 자동화 파이프라인 그림을 자랑스럽게 싣고 싶은 분"
    ],
    applyUrl: "https://notion.so/likelion-tuk/spring-devops",
    applyStatus: "closed",
    detailedPlan: [
      { week: "1주차", title: "Docker Container 원리와 배포 파이프라인 개요", description: "운영체제 격리 메커니즘을 배우고 스프링 부트 애플리케이션을 Dockerfile로 작성해 빌드 및 구동해 봅니다." },
      { week: "2주차", title: "AWS 가상 인프라(VPC, EC2) 구축과 네트워킹", description: "AWS 가상 머신 서버를 생성하고, 고정 IP(Elastic IP) 설정 및 보안 그룹(Security Group)을 통해 데이터베이스 서버(RDS)와의 보안 채널을 설계합니다." },
      { week: "3주차", title: "GitHub Actions CI 자동화 완벽 공략", description: "개발 코드를 PR 보내거나 커밋하면 깃허브 가상 러너가 실행되어 빌드를 검증하고 Docker Hub로 자동 릴리즈하는 액션 스크립트를 작성합니다." },
      { week: "4주차", title: "AWS CodeDeploy를 활용한 Nginx 무중단 배포", description: "애플리케이션 포트를 8081, 8082 두 개로 관리하며 Nginx 리버스 프록시를 통해 사용자에게 일말의 끊김도 없는 무중단 업데이트 헬스체크 설계를 완성합니다." }
    ]
  },
  {
    id: 8,
    title: "React 기초: 컴포넌트와 Props",
    mentor: "최프론트",
    schedule: "화요일 19:00 - 21:00",
    difficulty: 2,
    difficultyText: "입문",
    tags: ["프론트엔드", "React"],
    bullets: [
      "React의 핵심 개념인 컴포넌트와 Props에 대해 기본부터 체계적으로 학습합니다.",
      "간단한 UI 요소들을 직접 컴포넌트로 분리하고 구조를 설계해봅니다.",
    ],
    year: "2024",
    semester: "1학기",
    iconType: "code",
    gradient: "from-[#14b8a6] via-[#0d9488] to-[#115e59]",
    description: "모던 웹 사용자 인터페이스 디자인의 글로벌 사실 표준(de facto standard)인 React의 가장 근본적인 핵심, 컴포넌트 기반 아키텍처와 데이터 바인딩을 배우는 프론트엔드 최우선 입문 스터디입니다. 복잡한 모듈 번들러나 설정의 늪을 건너뛰고 React가 일하는 핵심 패러다임을 직관적인 코드 패턴을 통해 빠르게 체득할 수 있도록 돕습니다.",
    targetAudience: [
      "HTML, CSS, 기본 JavaScript 문법만 간신히 다룰 줄 아는 분",
      "React가 대체 무엇이고 왜 전 세계 개발자들이 열광하는지 기초부터 차분히 깨닫고 싶은 분",
      "웹 화면의 컴포넌트 재사용성과 모듈러 코딩을 처음부터 정석대로 설계하고 싶은 분"
    ],
    applyUrl: "https://notion.so/likelion-tuk/react-basic",
    applyStatus: "closed",
    detailedPlan: [
      { week: "1주차", title: "Single Page Application(SPA) 아키텍처와 JSX 문법", description: "기존 다중 페이지 웹 사이트 대비 SPA가 주는 부드러운 앱 감성과, JavaScript 내부에서 HTML 태그를 편리하게 선언하는 JSX 기초 문법을 파악합니다." },
      { week: "2주차", title: "컴포넌트 설계와 단방향 데이터 흐름", description: "복잡한 HTML 화면을 헤더, 내비게이션, 카드 리스트 등의 조각(Component)으로 분해하고 부모 컴포넌트에서 자식 컴포넌트로 읽기 전용 속성(Props)을 주입하는 원리를 배웁니다." },
      { week: "3주차", title: "반복적인 리스트 컴포넌트와 Key의 정체", description: "배열 형태의 가짜(Mock) 데이터를 활용해 수백 개의 포스트 카드를 한 줄의 루프 코드로 자동 렌더링하고, 가상 돔(Virtual DOM)을 식별하는 고유 key 속성의 비밀을 밝혀냅니다." },
      { week: "4주차", title: "컴포넌트 조립과 간단한 프로필 카드 UI 빌드", description: "나만의 멋들어진 프로필 정보를 커스터마이징 가능한 다용도 컴포넌트로 완성하고 스타일 컴포넌트 모듈을 통해 시각적으로 완성합니다." }
    ]
  },
  {
    id: 9,
    title: "useState와 useEffect 마스터하기",
    mentor: "최프론트",
    schedule: "화요일 19:00 - 21:00",
    difficulty: 3,
    difficultyText: "보통",
    tags: ["프론트엔드", "React Hooks"],
    bullets: [
      "React Hooks의 핵심인 useState와 useEffect의 작동 메커니즘을 상세히 분석합니다.",
      "실제 API 연동과 상태 관리 최적화를 효율적으로 설계하는 방법을 배웁니다.",
    ],
    year: "2024",
    semester: "1학기",
    iconType: "code",
    gradient: "from-[#0ea5e9] via-[#0284c7] to-[#0369a1]",
    description: "단순히 화면을 정적으로 그리고 조립하는 단계를 지나, 화면 내부의 실시간 상태 변화(State)를 추적하고, 컴포넌트의 생성/소멸 생명주기(Lifecycle)에 맞추어 외부 서버 API 통신 등의 부가 기능(Side Effect)을 제어하는 마법 같은 React Hooks 시스템의 2대 축을 완벽하게 해독하는 응용 스터디입니다.",
    targetAudience: [
      "React의 컴포넌트 구성법은 알지만 정적인 화면 렌더링 수준에 멈춰있는 분",
      "클릭 시 숫자가 바뀌거나 실시간 검색, 모달 창 열고 닫기 등 동적 기능 구현이 어려운 분",
      "useEffect 무한 렌더링 늪에 빠져 디버깅에 며칠 밤낮을 지새워보신 분"
    ],
    applyUrl: "https://notion.so/likelion-tuk/react-hooks",
    applyStatus: "closed",
    detailedPlan: [
      { week: "1주차", title: "useState와 컴포넌트 재렌더링 트리거", description: "일반 변수와 React 상태(State)의 근본적인 메모리 관리 차이를 이해하고, 상태 변경 함수 호출 시 가상 돔 트리 재평가 단계를 해독합니다." },
      { week: "2주차", title: "이중 바인딩(Input)과 폼 검증 제어", description: "사용자가 타이핑하는 글자를 실시간 상태로 가두는 단방향/양방향 바인딩 방식을 실습하고 간이 회원가입 유효성 검사 모듈을 완성합니다." },
      { week: "3주차", title: "useEffect를 통한 컴포넌트 라이프사이클 마스터", description: "Mount, Update, Unmount 3가지 필수 동작에 따른 의존성 배열(Dependency Array) 작성 정형식과, 무한 렌더링 루프를 방지하는 리소스 해제(Cleanup) 함수의 비밀을 파헤칩니다." },
      { week: "4주차", title: "서버 API 통신 로딩/에러 동적 UI 구현", description: "실제 오픈 API 서버로부터 게시판 리스트를 Fetch해 오며 데이터 로딩 스피너 및 네트워크 예외 처리 모듈을 Hand-on 실습합니다." }
    ]
  },
  {
    id: 10,
    title: "Node.js 서버 구축 기초",
    mentor: "정백엔드",
    schedule: "목요일 19:00 - 21:00",
    difficulty: 3,
    difficultyText: "보통",
    tags: ["백엔드", "Node.js"],
    bullets: [
      "Express.js 프레임워크를 기반으로 견고하고 확장성 있는 API 서버를 구축합니다.",
      "라우팅, 서버 미들웨어 설계를 익히며 데이터 통신 흐름을 깊이 다룹니다.",
    ],
    year: "2024",
    semester: "1학기",
    iconType: "database",
    gradient: "from-[#6366f1] via-[#4f46e5] to-[#3730a3]",
    description: "프론트엔드 영역에서 널리 활용하는 JavaScript 언어 하나만으로 고성능 이벤트 루프 기반 비동기 백엔드 API 서버를 구축하는 백엔드 입문 필수 마일스톤입니다. Node.js 생태계의 대표 프레임워크인 Express.js를 손수 조립하며, 라우팅 설계, 공통 미들웨어 가로채기 설계, 그리고 JSON 요청/응답 통신 아키텍처를 실감나게 이해하게 됩니다.",
    targetAudience: [
      "백엔드 공부를 새로이 입문하고 싶지만 Java/Python 등 새 언어 습득이 부담스러우신 분",
      "클라이언트 개발자로서 서버가 요청을 받아서 어떻게 가공해 응답을 쏘아주는지 메커니즘이 알고 싶은 분",
      "RESTful API 규격을 지키는 탄탄한 CRUD 기능 서버를 손수 구축해보고 싶은 분"
    ],
    applyUrl: "https://notion.so/likelion-tuk/nodejs-basic",
    applyStatus: "closed",
    detailedPlan: [
      { week: "1주차", title: "Node.js 런타임 철학과 npm 생태계 입문", description: "싱글 스레드 이벤트 루프의 철학을 분석하고 package.json을 생성하여 외부 모듈을 의존성 설정하는 법을 다룹니다." },
      { week: "2주차", title: "Express 서버 개설 및 라우팅 기초", description: "첫 Hello World Express 포트 수신 서버를 켜고, GET/POST 요청 경로에 따라 로직을 다르게 응답하는 기본 구조를 작성합니다." },
      { week: "3주차", title: "미들웨어(Middleware) 체인 아키텍처", description: "요청이 컨트롤러에 닿기 전에 권한 토큰을 감별하거나 로깅을 수행하는 미들웨어 함수 체인의 내부 작동 논리를 깨우칩니다." },
      { week: "4주차", title: "임시 메모리 DB 데이터 생성/조회 API 완성", description: "로컬 자바스크립트 배열 객체를 미니 DB로 간주하여 CRUD(Create, Read, Update, Delete)를 충실히 따르는 REST API 모듈을 완성합니다." }
    ]
  },
  {
    id: 11,
    title: "데이터베이스 설계 원칙",
    mentor: "정백엔드",
    schedule: "목요일 19:00 - 21:00",
    difficulty: 5,
    difficultyText: "심화",
    tags: ["백엔드", "DB 설계"],
    bullets: [
      "프로덕션급 데이터 모델링을 위한 스키마 정규화 및 무결성 제약조건을 학습합니다.",
      "대용량 트래픽에 대응하는 반정규화 전략 및 인덱스 최적화 기법을 다룹니다.",
    ],
    year: "2024",
    semester: "1학기",
    iconType: "database",
    gradient: "from-[#8b5cf6] via-[#7c3aed] to-[#5b21b6]",
    description: "모든 시스템의 핵심이자 기둥인 데이터베이스의 구조를 논리적이고 정규화된 완벽한 테이블 설계로 완성하는 어드밴스드 백엔드 엔지니어링 스터디입니다. 서비스 기획안을 바탕으로 엔티티 관계도(ERD)를 직접 도식화하고, 1/2/3차 정규화 및 외래키 연관관계 설정, 그리고 대량의 동시 접속 조회 트래픽을 빛의 속도로 인덱스 튜닝하는 기법을 실증합니다.",
    targetAudience: [
      "기본적인 SQL SELECT 문법은 알지만 실제 테이블들을 어떻게 관계 맺고 쪼개야 하는지 모르는 분",
      "트랜잭션(Transaction) 동시성 이슈로 인한 데이터 불일치 및 예외 방지 방법이 궁금한 분",
      "대규모 트래픽 시 데이터베이스에서 병목 현상이 발생했을 때 백엔드 차원의 해결책을 강구하려는 분"
    ],
    applyUrl: "https://notion.so/likelion-tuk/database-design",
    applyStatus: "closed",
    detailedPlan: [
      { week: "11주차", title: "데이터 요구사항 정의 및 ERD 도식화 기법", description: "실전 쇼핑몰/SNS 기획서를 읽고 엔티티(Entity)를 식별하여 관계선을 그리는 ERD(Entity-Relationship Diagram)를 정교하게 훈련합니다." },
      { week: "2주차", title: "데이터 무결성과 스키마 정규화(1NF~3NF)", description: "중복 데이터를 제거하고 데이터 불일치 이상(Anomaly)을 최소화하기 위한 릴레이션 쪼개기 정규화 및 외래키 제약조건을 학습합니다." },
      { week: "3주차", title: "데이터베이스 인덱스(B-Tree) 작동과 쿼리 성능 분석", description: "데이터베이스 조회 속도를 수백 배 단축시키는 INDEX의 동작 원리를 파악하고 실행 계획(EXPLAIN)을 분석하여 인덱스 레인지를 튜닝합니다." },
      { week: "4주차", title: "데이터 무결성과 트랜잭션 격리수준 완벽 정리", description: "ACID 특성을 보장하기 위한 트랜잭션 스코프 설정과 동시성 제어 격리수준(Isolation Level)을 시뮬레이션 형태로 완벽 정복합니다." }
    ]
  }
];
