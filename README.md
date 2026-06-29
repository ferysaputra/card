# Deep Talk Cards

Aplikasi web mobile-first berbasis kartu untuk membantu pasangan memulai percakapan yang hangat dan bermakna.

## Tech Stack

- React
- Vite
- TypeScript
- Tailwind CSS
- Framer Motion
- Vitest + React Testing Library
- PWA baseline via `vite-plugin-pwa`

## Menjalankan Project

Install dependencies:

```bash
npm install
```

Jalankan dev server:

```bash
npm run dev
```

Buka:

```text
http://localhost:5173/
```

## Script

```bash
npm run dev
npm test
npm run build
```

## Edit Pertanyaan dan Kategori

Pertanyaan dan kategori ada di:

```text
src/data/decks.ts
```

Untuk edit pertanyaan, ubah isi array:

- `iceBreakerPrompts`
- `intimacyPrompts`
- `futurePrompts`

Untuk tambah kategori baru, update juga:

- `CategoryId` di `src/types.ts`
- mapping icon dan warna kategori di `src/components/CategoryMenu.tsx`

## Push ke GitHub

Jika folder ini belum menjadi git repository:

```bash
git init
git add .
git commit -m "Initial Deep Talk Cards MVP"
git branch -M main
git remote add origin <URL_REPOSITORY_GITHUB>
git push -u origin main
```

`node_modules/`, `dist/`, file environment, log, cache, dan file OS lokal sudah diabaikan melalui `.gitignore`.
