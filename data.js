// ════════════════════════════════════════════════════════
// FILE: data.js  —  DỮ LIỆU BỘ FLASHCARD
// ════════════════════════════════════════════════════════
// Nhiệm vụ: Chứa toàn bộ dữ liệu của bài học:
//           tiêu đề, danh mục, và danh sách từ vựng.
//
// ĐỂ DÙNG CHO BÀI HỌC MỚI, chỉ sửa file này:
//
//   Bước 1 — Đổi LESSON_INFO:
//     • unitTag  : tên hiển thị trên badge (vd. "CAM 19 · Test 3.2")
//     • title    : tiêu đề lớn của bộ flashcard
//     • subtitle : tên paragraph / phần (vd. "Paragraph 1")
//
//   Bước 2 — Thay allCards bằng từ vựng mới:
//     Mỗi card gồm 5 trường:
//       cat      → danh mục (phải trùng tên với một phần tử trong CATS)
//       type     → nhãn hiển thị trên thẻ (vd. "Noun", "Verb", "Phrase")
//       word     → từ cần học
//       phonetic → phiên âm IPA; để chuỗi rỗng "" nếu không có
//       example  → câu ví dụ; bọc từ cần học bằng <strong>...</strong>
//
//   Bước 3 — Cập nhật CATS nếu cần:
//     Phần tử đầu tiên LUÔN là "All".
//     Thêm/bớt danh mục cho khớp với cat trong allCards.
// ════════════════════════════════════════════════════════

// ── Thông tin tiêu đề ──────────────────────────────────
const LESSON_INFO = {
  unitTag: "UNIT 9 · GRADE 11",
  title: "Social Issues",
  subtitle: "Paragraph D",
};

// ── Danh sách từ vựng ──────────────────────────────────
const allCards = [

  // NOUNS

  {
    cat: "Nouns", type: "Noun", word: "sites", phonetic: "/saɪt/",
    example: "I visit many <strong>sites</strong> after school."
  },
  {
    cat: "Nouns", type: "Noun", word: "entertainment", phonetic: "/ˌentəˈteɪnmənt/",
    example: "I watch funny videos at night for <strong>entertainment</strong>."
  },
  {
    cat: "Nouns", type: "Noun", word: "risks", phonetic: "/rɪsk/",
    example: "This game can have <strong>risks</strong> sometimes."
  },
  {
    cat: "Nouns", type: "Noun", word: "body shaming", phonetic: "/ˈʃeɪmɪŋ/",
    example: "He says, \"You are too fat.\" That is <strong>body shaming</strong>."
  },
  {
    cat: "Nouns", type: "Noun", word: "cyberbullying", phonetic: "/ˈsaɪbəbʊliɪŋ/",
    example: "She sends mean messages online. That is <strong>cyberbullying</strong>."
  },
  {
    cat: "Nouns", type: "Noun", word: "social media", phonetic: "/ˈsəʊʃl ˈmiːdiə/",
    example: "I post photos on <strong>social media</strong>."
  },
  {
    cat: "Nouns", type: "Noun", word: "identities", phonetic: "/aɪˈdentəti/",
    example: "He shares his name and photo online. These are his <strong>identities</strong>."
  },
  {
    cat: "Nouns", type: "Noun", word: "comments", phonetic: "/ˈkɒment/",
    example: "I write \"Nice photo!\" in the <strong>comments</strong> under the post."
  },
  {
    cat: "Nouns", type: "Noun", word: "images", phonetic: "/ˈɪmɪdʒ/",
    example: "I see many <strong>images</strong> online."
  },
  {
    cat: "Nouns", type: "Noun", word: "influencers", phonetic: "/ˈɪnfluənsə(r)/",
    example: "Many people follow online <strong>influencers</strong>."
  },
  {
    cat: "Nouns", type: "Noun", word: "clothes", phonetic: "/kləʊðz/",
    example: "I buy new <strong>clothes</strong> today."
  },
  {
    cat: "Nouns", type: "Noun", word: "society", phonetic: "/səˈsaɪəti/",
    example: "People live together in <strong>society</strong>."
  },
  {
    cat: "Nouns", type: "Noun", word: "harmful content", phonetic: "/ˈhɑːmfl ˈkɒntent/",
    example: "The video shows violence online. That is <strong>harmful content</strong>."
  },
  {
    cat: "Nouns", type: "Noun", word: "social networks", phonetic: "",
    example: "I chat with friends on <strong>social networks</strong> like Facebook."
  },
  {
    cat: "Nouns", type: "Noun", word: "essential role", phonetic: "/ɪˈsenʃl rəʊl/",
    example: "Revising materials plays an <strong>essential role</strong> for students."
  },
  {
    cat: "Nouns", type: "Noun", word: "social media users", phonetic: "/ˈjuːzə(r)/",
    example: "Many <strong>social media users</strong> use TikTok every day."
  },

  // VERBS

  {
    cat: "Verbs", type: "Verb", word: "imagine", phonetic: "/ɪˈmædʒɪn/",
    example: "I <strong>imagine</strong> I am rich and famous."
  },
  {
    cat: "Verbs", type: "Verb", word: "grow up", phonetic: "",
    example: "My little brother <strong>grows up</strong> too fast."
  },
  {
    cat: "Verbs", type: "Verb", word: "provide", phonetic: "/prəˈvaɪd/",
    example: "The government <strong>provides</strong> people with food and Wi-Fi."
  },
  {
    cat: "Verbs", type: "Verb", word: "connect", phonetic: "/kəˈnekt/",
    example: "I <strong>connect</strong> my phone to free Wi-Fi."
  },
  {
    cat: "Verbs", type: "Verb", word: "harm", phonetic: "/hɑːm/",
    example: "Too much sugar can <strong>harm</strong> your teeth."
  },
  {
    cat: "Verbs", type: "Verb", word: "hide", phonetic: "/haɪd/",
    example: "I <strong>hide</strong> my phone under the pillow."
  },
  {
    cat: "Verbs", type: "Verb", word: "post", phonetic: "/pəʊst/",
    example: "She <strong>posts</strong> a selfie every hour."
  },
  {
    cat: "Verbs", type: "Verb", word: "accept", phonetic: "/əkˈsept/",
    example: "He <strong>accepts</strong> my friend request after 3 years."
  },
  {
    cat: "Verbs", type: "Verb", word: "become successful", phonetic: "",
    example: "She wants to <strong>become successful</strong> on YouTube."
  },
  {
    cat: "Verbs", type: "Verb", word: "come across", phonetic: "",
    example: "I <strong>came across</strong> a weird video at 2 a.m."
  },
  {
    cat: "Verbs", type: "Verb", word: "ban", phonetic: "/bæn/",
    example: "My teacher <strong>bans</strong> phones in class."
  },
  {
    cat: "Verbs", type: "Verb", word: "stay safe online", phonetic: "",
    example: "Kids must <strong>stay safe online</strong> from strangers."
  },
  {
    cat: "Verbs", type: "Verb", word: "play an essential role", phonetic: "",
    example: "Sleep <strong>plays an essential role</strong> in your health."
  },
  {
    cat: "Verbs", type: "Verb", word: "protect", phonetic: "/prəˈtekt/",
    example: "A helmet <strong>protects</strong> your head in an accident."
  },

  // ADJECTIVES

  {
    cat: "Adjectives", type: "Adjective", word: "offensive", phonetic: "/əˈfensɪv/",
    example: "His joke is <strong>offensive</strong> and makes people upset."
  },
  {
    cat: "Adjectives", type: "Adjective", word: "less confident", phonetic: "/ˈkɒnfɪdənt/",
    example: "She feels <strong>less confident</strong> today."
  },
  {
    cat: "Adjectives", type: "Adjective", word: "paper-thin", phonetic: "/ˈmɒdl/",
    example: "The models look <strong>paper-thin</strong>."
  },
  {
    cat: "Adjectives", type: "Adjective", word: "glamorous", phonetic: "/ˈɡlæmərəs/",
    example: "She looks <strong>glamorous</strong> at the party."
  },
  {
    cat: "Adjectives", type: "Adjective", word: "slim", phonetic: "/slɪm/",
    example: "He is <strong>slim</strong> and strong."
  },
  {
    cat: "Adjectives", type: "Adjective", word: "harmful", phonetic: "/ˈhɑːmfl/",
    example: "Smoking is <strong>harmful</strong> for your health."
  },
  {
    cat: "Adjectives", type: "Adjective", word: "impossible", phonetic: "/ɪmˈpɒsəbl/",
    example: "It is <strong>impossible</strong> to finish now."
  },
  {
    cat: "Adjectives", type: "Adjective", word: "essential", phonetic: "/ɪˈsenʃl/",
    example: "Water is <strong>essential</strong> for life."
  },

];

// ── Danh mục tab ───────────────────────────────────────
// Phần tử đầu tiên phải luôn là "All".
// Các phần tử còn lại phải khớp với giá trị cat trong allCards.
const CATS = ["All", "Nouns", "Verbs", "Adjectives"];
