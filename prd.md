# Product Requirements Document (PRD)
## Project: Deep Talk Card Game for Couples

| Attribute | Details |
| --- | --- |
| Document Version | v2.0.0 |
| Status | Draft for Implementation Review |
| Target Release | Q3 2026 |
| Target Platform | Mobile-first web application, PWA-ready baseline |
| MVP Stack | React + Vite + TypeScript + Tailwind CSS + Framer Motion |
| Backend | None for MVP |

---

## 1. Executive Summary

### 1.1 Vision
Membangun aplikasi web kartu interaktif untuk membantu pasangan memulai percakapan yang lebih hangat, jujur, dan bermakna. Produk ini dirancang untuk dimainkan bersama di satu layar ponsel, dengan pengalaman visual yang terasa lembut, intim, dan responsif.

### 1.2 Problem Statement
Banyak pasangan ingin punya waktu berkualitas tetapi sering kesulitan memulai percakapan yang lebih dalam. Kartu fisik tidak selalu praktis dibawa, jumlahnya terbatas, dan mudah rusak. Alternatif digital sering terasa kaku, terlalu generik, atau tidak memberi sensasi menyenangkan saat mengocok dan membuka kartu.

### 1.3 Core Value Proposition
* **Akses instan:** User cukup membuka URL di browser ponsel dan langsung bisa bermain.
* **Pengalaman kartu yang menyenangkan:** Interaksi kocok, tarik, dan balik kartu dibuat halus dengan animasi berbasis transform.
* **Tanpa repetisi dalam sesi:** Pertanyaan diacak menggunakan Fisher-Yates dan tidak berulang sampai deck sesi tersebut habis.
* **Tahan refresh:** Sesi yang belum selesai dapat dilanjutkan setelah accidental reload melalui localStorage.

---

## 2. Product Goals & Success Criteria

### 2.1 Product Goals
* Membuat pengalaman deep talk yang ringan dibuka, nyaman dimainkan, dan tidak membutuhkan akun.
* Memberikan struktur percakapan lewat kategori dengan tingkat kedalaman berbeda.
* Menciptakan interaksi kartu yang terasa hidup tanpa mengorbankan performa mobile.
* Menjaga konten tetap aman, hangat, dan tidak menghakimi.

### 2.2 Success Criteria MVP
* User dapat memilih salah satu dari 3 kategori dan memulai sesi dalam kurang dari 3 tap.
* Setiap kategori memiliki 30 kartu awal.
* Tidak ada kartu yang muncul dua kali dalam satu sesi.
* Refresh halaman saat sesi berjalan menampilkan opsi untuk melanjutkan sesi.
* Gameplay utama berjalan baik pada viewport mobile umum, minimal 360px lebar.
* Animasi utama tetap terasa halus pada perangkat mobile modern.

---

## 3. Target Persona

### 3.1 Primary User
Pasangan berusia 18-35 tahun, baik pacaran maupun menikah, yang ingin mengisi waktu bersama dengan aktivitas sederhana tetapi bermakna.

### 3.2 Device & Context
* Bermain di satu perangkat ponsel, biasanya sambil duduk berdekatan.
* Menggunakan browser mobile iOS atau Android.
* Menginginkan UI dark mode yang nyaman dilihat malam hari.
* Menghargai micro-interactions, tetapi tidak ingin aplikasi terasa rumit.

---

## 4. MVP Scope

### 4.1 In Scope
* Category selection untuk 3 deck bawaan.
* Gameplay single-device dengan satu kartu aktif per giliran.
* Fisher-Yates shuffle untuk membuat urutan kartu pseudo-random.
* Anti-repetisi dalam satu sesi berdasarkan shuffled card IDs dan current index.
* Session resume melalui localStorage.
* UI mobile-first dengan dark aesthetic dan aksen hangat.
* Animasi deck stack, shuffle, card draw, card flip, dan next card.
* PWA-ready baseline: manifest, icon, metadata, dan offline fallback sederhana.

### 4.2 Out of Scope v1
* Login dan autentikasi.
* Backend, database, dan cloud sync.
* Custom deck buatan user.
* Multiplayer jarak jauh atau LDR mode.
* Payment, subscription, atau monetisasi.
* Admin CMS.
* Analytics lanjutan dan eksperimen A/B.

---

## 5. User Flow & Gameplay States

### 5.1 Primary Flow
1. User membuka aplikasi.
2. Jika ada sesi belum selesai, aplikasi menampilkan resume prompt.
3. User memilih kategori deck.
4. User menekan tombol mulai bermain.
5. Aplikasi mengacak deck kategori yang dipilih.
6. User menekan stack kartu untuk memicu shuffle dan menarik satu kartu tertutup.
7. User mengetuk kartu untuk flip dan membaca pertanyaan.
8. Tombol kartu selanjutnya aktif setelah kartu terbuka.
9. User lanjut sampai semua kartu habis.
10. Saat deck habis, aplikasi menampilkan ringkasan selesai dan pilihan `Main Lagi` atau `Kembali ke Menu`.

### 5.2 Gameplay State Definitions
* `menu`: User memilih kategori dan memulai sesi.
* `resumePrompt`: Ada sesi tersimpan yang belum selesai; user memilih `Lanjutkan Sesi` atau `Mulai Ulang`.
* `deckIdle`: Deck siap dikocok, belum ada kartu aktif yang terbuka.
* `shuffling`: Animasi shuffle sedang berjalan dan input sementara dikunci.
* `cardReady`: Satu kartu aktif berada di tengah layar dalam posisi tertutup.
* `flipped`: Kartu aktif sudah terbuka dan pertanyaan terlihat.
* `exhausted`: Semua kartu dalam shuffled deck sudah selesai digunakan.

### 5.3 Empty Deck Behavior
Saat `currentIndex` mencapai jumlah kartu dalam deck, aplikasi masuk ke state `exhausted`. Layar selesai menampilkan:
* jumlah kartu yang sudah dimainkan;
* nama kategori;
* tombol `Main Lagi` untuk reshuffle kategori yang sama;
* tombol `Kembali ke Menu` untuk memilih kategori lain.

---

## 6. Functional Requirements

### FR-01: Category Selection & Deck Management
**Description:** Aplikasi menyediakan pilihan kategori sebelum permainan dimulai.

**Acceptance Criteria:**
* Menampilkan 3 kategori bawaan:
  * `Ice Breaker` untuk percakapan ringan.
  * `Intimacy & Romance` untuk kedekatan emosional dan romantis.
  * `Future Planning` untuk visi, rencana, dan keputusan masa depan.
* Setiap kategori menampilkan jumlah kartu tersedia.
* Tombol mulai bermain hanya aktif setelah kategori dipilih.
* Memulai sesi baru dari menu akan membuat urutan shuffle baru.

### FR-02: Core Gameplay Engine
**Description:** Aplikasi mengatur urutan kartu, kartu aktif, dan progres sesi.

**Acceptance Criteria:**
* Saat sesi dimulai, aplikasi mengambil semua kartu dari kategori terpilih.
* ID kartu diacak menggunakan algoritma Fisher-Yates.
* Aplikasi menyimpan `shuffledCardIds` dan `currentIndex`.
* Kartu berikutnya selalu berdasarkan `currentIndex`.
* Tidak ada kartu yang tampil dua kali dalam satu sesi kecuali user memilih `Main Lagi` atau `Mulai Ulang`.

### FR-03: Interactive Card Component & Animations
**Description:** Komponen kartu mendukung animasi stack, shuffle, draw, flip, dan exit.

**Acceptance Criteria:**
* Deck stack menampilkan ilusi minimal 3 lapis kartu dengan offset posisi, shadow, atau rotasi ringan.
* Shuffle menggerakkan layer kartu pada sumbu X/Y secara singkat untuk memberi rasa dikocok.
* Setelah shuffle, satu kartu aktif berpindah ke tengah layar dalam posisi tertutup.
* Card flip memakai transform 3D pada sumbu Y dengan `transform-style: preserve-3d`.
* Tombol `Kartu Selanjutnya` hanya aktif saat kartu berada di state `flipped`.
* Jika user mengaktifkan reduced motion, animasi besar diganti transisi sederhana.

### FR-04: Session Persistence
**Description:** Aplikasi menyimpan sesi agar tahan terhadap accidental reload.

**Acceptance Criteria:**
* Aplikasi menyimpan sesi stabil ke localStorage dengan key `deep-talk-card.session.v1`.
* Data yang disimpan hanya `version`, `categoryId`, `shuffledCardIds`, `currentIndex`, dan `savedAt`.
* State animasi seperti `isShuffling` dan `isFlipped` tidak disimpan.
* Jika sesi tersimpan valid dan belum selesai, aplikasi menampilkan `resumePrompt`.
* Jika user memilih `Lanjutkan Sesi`, aplikasi memuat deck dan posisi terakhir.
* Jika user memilih `Mulai Ulang`, aplikasi menghapus sesi lama dan memulai sesi baru.
* Jika data localStorage rusak atau versinya tidak cocok, aplikasi mengabaikan data tersebut tanpa crash.

### FR-05: Minimalist Control HUD
**Description:** Aplikasi menyediakan kontrol dasar selama sesi berjalan.

**Acceptance Criteria:**
* Tombol `Kembali ke Menu` tersedia di area atas layar.
* Indikator progres tampil sebagai `Kartu X / Y`.
* Tombol `Kartu Selanjutnya` tersedia di bagian bawah layar.
* Kontrol tidak menutupi teks pertanyaan pada viewport mobile.
* Semua tap target utama minimal 44px.

### FR-06: PWA-Ready Baseline
**Description:** Aplikasi siap dijalankan sebagai web app ringan dengan kemampuan offline dasar.

**Acceptance Criteria:**
* Aplikasi memiliki web manifest.
* Aplikasi memiliki icon app dasar.
* Aplikasi memiliki metadata nama dan warna tema.
* Saat offline setelah aplikasi pernah dibuka, user mendapat fallback sederhana, bukan layar browser error.

---

## 7. Content Requirements

### 7.1 Category Requirements
MVP wajib memiliki 3 kategori dengan 30 kartu per kategori:

| Category ID | Title | Depth Target | Card Count |
| --- | --- | --- | --- |
| `ice-breaker` | Ice Breaker | light | 30 |
| `intimacy-romance` | Intimacy & Romance | medium-deep | 30 |
| `future-planning` | Future Planning | medium-deep | 30 |

### 7.2 Content Tone
* Bahasa Indonesia hangat, natural, dan mudah dibaca.
* Pertanyaan terasa seperti undangan bercerita, bukan interogasi.
* Hindari nada menghakimi, memaksa, atau menyudutkan.
* Hindari pertanyaan eksplisit seksual, manipulatif, trauma berat, atau konflik sensitif tanpa konteks aman.
* Konten harus cocok untuk pasangan pacaran maupun menikah.

### 7.3 Example Prompts
* Ice Breaker: "Hal kecil apa yang akhir-akhir ini membuatmu tersenyum?"
* Intimacy & Romance: "Kapan kamu merasa paling diperhatikan olehku?"
* Future Planning: "Kebiasaan apa yang ingin kita bangun bersama dalam satu tahun ke depan?"

---

## 8. Non-Functional Requirements

### 8.1 Performance
* Animasi utama harus memakai properti yang ramah GPU seperti `transform` dan `opacity`.
* Hindari animasi layout-heavy seperti perubahan `top`, `left`, `width`, atau `height` secara terus-menerus.
* First load harus ringan karena MVP tidak membutuhkan backend.
* Bundle perlu dijaga tetap kecil dengan hanya menggunakan library yang benar-benar dibutuhkan.

### 8.2 Responsive Layout
* Desain utama mobile-first dengan target minimal viewport 360px.
* Desktop tetap usable, tetapi bukan fokus utama MVP.
* Kartu memakai aspect ratio tetap agar proporsional.
* Teks pertanyaan minimal setara 18px pada mobile.
* Layout harus menghormati safe area perangkat mobile.

### 8.3 Accessibility
* Semua kontrol utama memiliki label yang jelas.
* Tap target minimal 44px.
* Kontras teks dan background harus nyaman untuk dark UI.
* Reduced motion harus didukung untuk user yang memilih mengurangi animasi.
* Urutan fokus keyboard dasar harus masuk akal untuk penggunaan desktop.

### 8.4 Reliability
* Aplikasi tidak boleh crash jika localStorage tidak tersedia, penuh, atau berisi data rusak.
* Kegagalan membaca sesi harus fallback ke menu.
* Kegagalan menyimpan sesi tidak boleh menghentikan gameplay aktif.

---

## 9. Technical Architecture

### 9.1 Recommended Stack
* **Frontend:** React + Vite + TypeScript.
* **Styling:** Tailwind CSS.
* **Animations:** Framer Motion.
* **State:** React state/hooks for MVP.
* **Persistence:** localStorage.
* **Deployment:** Vercel, Cloudflare Pages, atau static hosting lain yang mendukung Vite build.

### 9.2 Architecture Notes
* MVP berjalan sepenuhnya di client.
* Deck data dapat disimpan sebagai static TypeScript/JSON module.
* Shuffle helper harus pure function agar mudah diuji.
* Persistence helper harus dipisah dari UI agar mudah diuji.
* Tidak ada API network yang wajib untuk v1.

---

## 10. Data Model & Persistence

### 10.1 TypeScript Interfaces

```ts
type CategoryId = "ice-breaker" | "intimacy-romance" | "future-planning";

interface Card {
  id: string;
  categoryId: CategoryId;
  prompt: string;
  depth: "light" | "medium" | "deep";
}

interface DeckCategory {
  id: CategoryId;
  title: string;
  description: string;
  cardCount: number;
}

interface GameState {
  selectedCategoryId: CategoryId | null;
  shuffledCardIds: string[];
  currentIndex: number;
  isShuffling: boolean;
  isFlipped: boolean;
  status: "menu" | "resumePrompt" | "deckIdle" | "shuffling" | "cardReady" | "flipped" | "exhausted";
}

interface PersistedSession {
  version: 1;
  categoryId: CategoryId;
  shuffledCardIds: string[];
  currentIndex: number;
  savedAt: string;
}
```

### 10.2 Local Storage Rules
* Key: `deep-talk-card.session.v1`.
* Persist only stable session data:
  * `version`;
  * `categoryId`;
  * `shuffledCardIds`;
  * `currentIndex`;
  * `savedAt`.
* Do not persist animation-only state:
  * `isShuffling`;
  * `isFlipped`;
  * transient UI transitions.
* On load, validate shape and version before using persisted data.

---

## 11. Acceptance Criteria

### 11.1 Menu & Category
* User can see 3 categories.
* User can see card count per category.
* User can start a session after selecting a category.

### 11.2 Gameplay
* User can trigger shuffle from deck stack.
* User can flip active card.
* User can proceed to next card only after card is flipped.
* Progress indicator updates correctly.
* The same card does not repeat within one session.

### 11.3 Persistence
* Refresh during an unfinished session shows resume prompt.
* `Lanjutkan Sesi` restores category, shuffled order, and current index.
* `Mulai Ulang` clears old session and creates a new shuffle.
* Invalid persisted data falls back safely to menu.

### 11.4 Exhausted State
* When all cards are used, the app shows completed state.
* User can choose `Main Lagi` to reshuffle the same category.
* User can choose `Kembali ke Menu` to pick another category.

### 11.5 Accessibility & Responsive
* Main controls are usable on 360px mobile viewport.
* Text does not overlap controls.
* Tap targets are at least 44px.
* Reduced motion setting avoids large movement animations.

---

## 12. Test Plan

### 12.1 Unit Tests
* Fisher-Yates helper:
  * output length equals input length;
  * all IDs from input remain present;
  * no duplicate IDs are created;
  * input array is not mutated if helper is designed as pure function.
* Session persistence:
  * save valid session;
  * load valid session;
  * ignore invalid version;
  * ignore corrupted JSON;
  * fallback when localStorage is unavailable.

### 12.2 UI Tests
* Mobile viewport shows category cards.
* User can start game from selected category.
* User can shuffle, flip, and move to the next card.
* Progress indicator increments correctly.
* Exhausted state appears after final card.

### 12.3 Accessibility Smoke Tests
* Tap targets meet 44px minimum.
* Question text is readable at mobile size.
* Reduced motion disables or simplifies major animations.
* Keyboard focus order is usable on desktop.

### 12.4 Manual QA
* Refresh while a session is in progress.
* Continue from resume prompt.
* Start over from resume prompt.
* Return to menu during gameplay.
* Play through all cards in one category.

---

## 13. Future Roadmap

### 13.1 Post-MVP Enhancements
* Custom deck creation.
* Favorite or saved questions.
* Multiple language support.
* Shareable session link for long-distance couples.
* Optional cloud sync with Supabase or Firebase.
* Gentle analytics for category popularity and completion rate.

### 13.2 Content Expansion
* More categories such as Conflict Repair, Gratitude, Family, and Playful Dare.
* Seasonal packs for anniversary, wedding preparation, or year-end reflection.
* Optional intensity filter for lighter or deeper sessions.

### 13.3 Monetization Exploration
* Premium deck packs.
* One-time purchase for expanded content.
* Couple journal companion feature.

---

## Assumptions

* PRD ditulis dalam Bahasa Indonesia.
* `prd.md` adalah dokumen utama dan ditimpa penuh.
* MVP tidak memakai backend atau database.
* Target utama adalah mobile web; desktop hanya perlu tetap usable.
* PWA-ready berarti manifest, icon, metadata, dan offline fallback sederhana, bukan full offline content management.
