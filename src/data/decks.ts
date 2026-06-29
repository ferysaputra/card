import type { Card, CardDepth, CategoryId, DeckCategory } from "../types";

const iceBreakerPrompts = [
  "Hal kecil apa yang akhir-akhir ini membuatmu tersenyum?",
  "Makanan sederhana apa yang selalu berhasil memperbaiki mood kamu?",
  "Kalau hari ini punya soundtrack, lagu apa yang paling cocok?",
  "Tempat apa yang ingin kamu kunjungi hanya untuk duduk santai?",
  "Kebiasaan masa kecil apa yang masih kamu bawa sampai sekarang?",
  "Apa hal paling lucu yang kamu lihat minggu ini?",
  "Kalau bisa punya satu hobi baru tanpa perlu belajar lama, kamu pilih apa?",
  "Apa film atau serial yang pernah membuatmu merasa nyaman?",
  "Hal apa yang biasanya bikin kamu merasa rumah itu terasa seperti rumah?",
  "Kalau kita punya sore kosong besok, aktivitas ringan apa yang kamu mau?",
  "Apa camilan favoritmu untuk malam yang pelan?",
  "Apa hadiah kecil yang menurutmu terasa sangat perhatian?",
  "Kalau bisa mengulang satu hari menyenangkan, kamu pilih hari yang mana?",
  "Apa hal pertama yang kamu perhatikan saat bertemu orang baru?",
  "Kata atau kalimat apa yang akhir-akhir ini sering kamu pikirkan?",
  "Apa cara paling sederhana untuk membuatmu merasa didengar?",
  "Kalau cuaca bisa mengikuti mood, hari ini akan seperti apa?",
  "Apa benda kecil yang selalu kamu suka bawa atau simpan?",
  "Momen santai seperti apa yang paling kamu rindukan?",
  "Apa aroma yang langsung mengingatkanmu pada kenangan baik?",
  "Kalau akhir pekan ini harus tanpa rencana besar, kamu ingin melakukan apa?",
  "Apa kebiasaan random yang menurutmu lucu dari dirimu sendiri?",
  "Apa pertanyaan ringan yang kamu suka kalau orang tanyakan kepadamu?",
  "Kalau kita membuat tradisi kecil bulanan, tradisi apa yang menarik?",
  "Apa hal biasa yang menurutmu sebenarnya romantis?",
  "Apa warna yang paling menggambarkan minggu kamu?",
  "Apa satu hal yang ingin kamu pelajari tentangku hari ini?",
  "Apa permainan sederhana yang dulu paling sering kamu mainkan?",
  "Kalau malam ini hanya boleh memilih satu minuman, kamu pilih apa?",
  "Apa hal kecil dari hari ini yang ingin kamu syukuri?"
];

const intimacyPrompts = [
  "Kapan kamu merasa paling diperhatikan olehku?",
  "Apa bentuk dukungan yang paling kamu butuhkan saat sedang lelah?",
  "Hal apa dariku yang membuatmu merasa aman?",
  "Kapan terakhir kali kamu merasa sangat dekat denganku?",
  "Apa cara terbaik bagiku untuk menunjukkan kasih sayang kepadamu?",
  "Apa pujian dariku yang paling kamu ingat?",
  "Kebiasaan kecil apa dariku yang diam-diam kamu sukai?",
  "Apa yang membuatmu merasa benar-benar didengarkan dalam hubungan ini?",
  "Bagian mana dari hubungan kita yang ingin kamu rayakan lebih sering?",
  "Apa momen sederhana bersama yang terasa istimewa untukmu?",
  "Saat kamu sedang tidak baik-baik saja, apa tanda yang bisa aku perhatikan?",
  "Apa hal yang ingin kamu ceritakan lebih sering, tapi belum selalu sempat?",
  "Apa arti nyaman dalam hubungan menurutmu?",
  "Bagaimana aku bisa lebih hadir saat kita sedang bersama?",
  "Apa kenangan tentang kita yang ingin kamu simpan lama?",
  "Apa hal yang membuatmu merasa dihargai sebagai pasangan?",
  "Apa satu kebiasaan baik kita yang ingin kamu pertahankan?",
  "Apa yang paling kamu kagumi dari cara kita melewati hari sulit?",
  "Apa batasan sehat yang ingin kita jaga agar hubungan tetap ringan?",
  "Apa hal yang membuatmu merasa dipilih, bukan sekadar ditemani?",
  "Kapan kamu merasa aku memahami kamu tanpa perlu banyak penjelasan?",
  "Apa bentuk maaf yang terasa tulus untukmu?",
  "Apa hal yang ingin kita bicarakan lebih pelan dan jujur?",
  "Apa caraku mencintaimu yang ingin kamu lihat lebih sering?",
  "Apa rasa takut kecil dalam hubungan yang ingin kamu bagi dengan aman?",
  "Apa yang membuatmu percaya bahwa kita berada di tim yang sama?",
  "Apa hal yang kamu harap bisa aku pahami lebih dalam tentang dirimu?",
  "Bagaimana kita bisa membuat ruang ngobrol terasa lebih aman?",
  "Apa bagian dari dirimu yang ingin lebih sering kamu tunjukkan kepadaku?",
  "Apa janji sederhana yang terasa berarti untuk kita saat ini?"
];

const futurePrompts = [
  "Kebiasaan apa yang ingin kita bangun bersama dalam satu tahun ke depan?",
  "Apa definisi hidup yang cukup menurutmu?",
  "Hal apa yang ingin kita prioritaskan saat hidup mulai sibuk?",
  "Bagaimana bayanganmu tentang rumah yang terasa hangat untuk kita?",
  "Apa keputusan kecil hari ini yang bisa membantu masa depan kita?",
  "Apa nilai yang ingin selalu kita bawa dalam hubungan ini?",
  "Bagaimana cara kita menjaga waktu berkualitas saat jadwal sedang padat?",
  "Apa pengalaman baru yang ingin kamu coba bersamaku tahun ini?",
  "Apa tradisi pasangan yang ingin kita mulai dari sekarang?",
  "Bagaimana kita ingin merayakan pencapaian kecil bersama?",
  "Apa hal finansial yang ingin kita bicarakan dengan lebih nyaman?",
  "Apa impian pribadi yang ingin kamu tetap rawat saat kita bersama?",
  "Bagaimana aku bisa mendukung versi masa depanmu?",
  "Apa batas sehat antara waktu bersama dan waktu untuk diri sendiri?",
  "Apa tempat yang ingin kita datangi saat ada kesempatan?",
  "Apa gaya komunikasi yang ingin kita latih sebelum konflik muncul?",
  "Apa hal yang ingin kita pelajari sebagai pasangan?",
  "Bagaimana kita ingin mengambil keputusan besar bersama?",
  "Apa yang ingin kamu rasakan ketika melihat hubungan ini lima tahun lagi?",
  "Apa kebiasaan yang sebaiknya kita hentikan pelan-pelan?",
  "Apa bentuk keluarga atau komunitas yang ingin kita bangun di sekitar kita?",
  "Bagaimana kita bisa saling mengingatkan tanpa saling menekan?",
  "Apa hal yang ingin kamu capai, dan peran apa yang kamu harapkan dariku?",
  "Apa rencana sederhana untuk menjaga hubungan tetap menyenangkan?",
  "Bagaimana kita ingin memperlakukan perbedaan pendapat di masa depan?",
  "Apa hal yang ingin kita miliki bukan sebagai benda, tapi sebagai pengalaman?",
  "Apa kualitas hubungan yang ingin kita lindungi saat hidup berubah?",
  "Bagaimana kita ingin menata waktu istirahat bersama?",
  "Apa keputusan yang ingin kita buat lebih sadar sebagai pasangan?",
  "Apa gambaran hari biasa yang akan membuatmu merasa kita baik-baik saja?"
];

const depthForCategory = (categoryId: CategoryId, index: number): CardDepth => {
  if (categoryId === "ice-breaker") {
    return "light";
  }

  return index < 12 ? "medium" : "deep";
};

function buildCards(categoryId: CategoryId, prompts: string[]): Card[] {
  return prompts.map((prompt, index) => ({
    id: `${categoryId}-${String(index + 1).padStart(2, "0")}`,
    categoryId,
    prompt,
    depth: depthForCategory(categoryId, index)
  }));
}

export const categories: DeckCategory[] = [
  {
    id: "ice-breaker",
    title: "Ice Breaker",
    description: "Pertanyaan ringan untuk membuka obrolan tanpa tekanan.",
    cardCount: iceBreakerPrompts.length
  },
  {
    id: "intimacy-romance",
    title: "Intimacy & Romance",
    description: "Pertanyaan hangat tentang perhatian, rasa aman, dan kedekatan.",
    cardCount: intimacyPrompts.length
  },
  {
    id: "future-planning",
    title: "Future Planning",
    description: "Percakapan tentang nilai, kebiasaan, dan rencana bersama.",
    cardCount: futurePrompts.length
  }
];

export const cards: Card[] = [
  ...buildCards("ice-breaker", iceBreakerPrompts),
  ...buildCards("intimacy-romance", intimacyPrompts),
  ...buildCards("future-planning", futurePrompts)
];

export const cardsById = new Map(cards.map((card) => [card.id, card]));

export function getCardsByCategory(categoryId: CategoryId): Card[] {
  return cards.filter((card) => card.categoryId === categoryId);
}

export function getCategoryById(categoryId: CategoryId): DeckCategory | undefined {
  return categories.find((category) => category.id === categoryId);
}
