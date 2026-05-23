# Aplikasi Forum Diskusi

Submission akhir kelas React Expert berupa aplikasi forum diskusi berbasis React, Redux Toolkit, automation testing, dan CI workflow.

## Stack

- React
- Redux Toolkit
- React Router
- Styled Components
- Vitest + Testing Library
- Cypress
- Vite

`styled-components` dipakai sebagai React ecosystem tambahan yang memenuhi kriteria submission akhir.

## Menjalankan Proyek

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev`: menjalankan aplikasi secara lokal.
- `npm run build`: membuat build produksi.
- `npm run lint`: memeriksa code style menggunakan ESLint + Dicoding JavaScript Style Guide.
- `npm test`: menjalankan unit dan component tests dengan Vitest.
- `npm run e2e`: menjalankan end-to-end test login menggunakan Cypress.

## Cakupan Pengujian

- Reducer tests:
  - `src/states/auth/authSlice.reducer.test.js`
  - `src/states/threads/threadsSlice.reducer.test.js`
- Thunk tests:
  - `src/states/auth/authThunk.test.js`
  - `src/states/threads/threadsThunk.test.js`
- Component tests:
  - `src/ui/components/ThreadComposer.test.jsx`
  - `src/ui/pages/LoginPage.test.jsx`
- E2E test:
  - `cypress/e2e/login.cy.js`

## CI

Workflow GitHub Actions tersedia di:

- `.github/workflows/ci.yml`

Pipeline menjalankan:

1. `npm ci`
2. `npm run lint`
3. `npm test`
4. `npm run build`
5. `npm run e2e`

## Catatan Submission

Hal yang masih harus dilengkapi di remote sebelum submit:

- deploy ke Vercel
- aktifkan branch protection pada branch utama
- ambil screenshot bukti CI gagal, CI berhasil, dan branch protection
- cantumkan URL deployment Vercel pada catatan submission
