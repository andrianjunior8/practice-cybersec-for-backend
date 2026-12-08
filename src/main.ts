// npx tsx watch src/main.ts

/**
 * CATATAN: Zod (runtime) vs TypeScript (compile time)
 *
 * - TypeScript hanya mengecek tipe SEBELUM di-compile (saat menulis kode / build).
 *   Setelah di-compile ke JavaScript, semua tipe TS hilang (type erasure),
 *   jadi saat program berjalan tidak ada lagi pengecekan tipe.
 *
 * - Zod berjalan saat RUNTIME. Ia adalah kode JavaScript biasa yang tetap ada
 *   setelah compile, jadi bisa memvalidasi data nyata yang masuk ke aplikasi
 *   (request body, input user, response API) yang tidak bisa dijamin oleh TS.
 *
 * Contoh: kalau data dari luar berisi age: "25" (string), TS tidak akan tahu,
 * tapi CharacterSchema.parse() akan melempar ZodError saat program berjalan.
 */

import * as z from "zod";

const CharacterSchema = z.object({
  name: z.string(),
  age: z.number(),
});

const Character = {
  name: "Luke Skywalker",
  age: 25,
};

console.log(CharacterSchema.parse(Character));

/**
 * CATATAN: Validasi lanjutan, z.infer, dan parse vs safeParse
 *
 * - Validator angka:
 *     .min(n) / .gte(n)  -> nilai harus >= n
 *     .max(n) / .lte(n)  -> nilai harus <= n
 *   (min = gte dan max = lte, hanya beda nama/alias)
 *
 * - .default(x)  -> kalau field tidak diisi (undefined), otomatis pakai x.
 *   .optional()  -> field boleh tidak ada.
 *
 * - z.infer<typeof Schema> membuat tipe TS dari schema Zod, jadi tidak perlu
 *   menulis tipe dua kali (schema = satu sumber kebenaran). Tipe ini tetap
 *   hanya ada saat compile, sedangkan schema-nya berjalan saat runtime.
 *
 * - parse(data)
 *     Kalau valid -> mengembalikan data. Kalau gagal -> MELEMPAR ZodError
 *     (program berhenti kecuali dibungkus try/catch).
 *
 * - safeParse(data)
 *     TIDAK melempar error. Selalu mengembalikan objek:
 *       { success: true,  data }   kalau valid
 *       { success: false, error }  kalau gagal
 *     Cocok dipakai di backend supaya bisa membalas 400 tanpa crash.
 *
 * - Mengambil hasil safeParse dengan aman (TS paham tipenya setelah dicek):
 *     const result = TeacherSchema.safeParse(teacher);
 *     if (result.success) { result.data }   // data yang sudah tervalidasi
 *     else { result.error.issues }          // daftar detail error (path + message)
 *
 * - Menangani parse() yang gagal:
 *     try { Schema.parse(data) } catch (e) { if (e instanceof z.ZodError) ... }
 *
 * - Key tambahan yang tidak ada di schema DIBUANG (strip) secara default
 *   oleh z.object. Pakai z.strictObject() kalau ingin ditolak sebagai error.
 *
 * - Validator string yang sering dipakai: z.string().min(3), .max(20),
 *   .email(), .url(). Kalau data datang sebagai string tapi harus number
 *   (misal dari query URL / form), pakai z.coerce.number().
 *
 * - Pesan error bisa dikustom: z.number().min(18, "Umur minimal 18 tahun").
 *
 * Catatan contoh di bawah: data teacher semuanya lolos validasi
 * (minimum 20 >= 18, greaterthanequal 20 >= 10, lessthanequal 9 <= 10).
 * Ubah salah satu nilainya agar melanggar aturan untuk melihat error-nya.
 * Cek juga hasil field id (default Math.random + optional) dengan menjalankan
 * file ini, karena perilaku default di dalam optional bisa berbeda antar versi Zod.
 */

const TeacherSchema = z.object({
  name: z.string(),
  age: z.number(),
  minimum: z.number().min(18),
  greaterthanequal: z.number().gte(10),
  lessthanequal: z.number().lte(10),
  id: z.number().default(Math.random).optional(),
});

type Teacher = z.infer<typeof TeacherSchema>;

const teacher: Teacher = {
  name: "Jonathan",
  age: 21,
  minimum: 20,
  greaterthanequal: 20,
  lessthanequal: 9,
};

console.log(TeacherSchema.parse(teacher));
console.log(TeacherSchema.safeParse(teacher)); // if failed "{ success: false, error: [Getter/Setter] }"
console.log(TeacherSchema.safeParse(teacher).success);

// coerce: mengubah (convert) input ke tipe target dulu, baru divalidasi.
// Berguna untuk data yang selalu berupa string (query URL, form, env var).
const QuerySchema = z.object({
  page: z.coerce.number().min(1), // "2" -> 2
  isActive: z.coerce.boolean(), // "false" -> true (hati-hati, lihat catatan)
  createdAt: z.coerce.date(), // "2026-12-08" -> Date
});

console.log(QuerySchema.parse({ page: "2", isActive: "true", createdAt: "2026-12-08" }));

// Tanpa coerce, z.number() menolak string "2".
console.log(z.number().safeParse("2").success); // false
console.log(z.coerce.number().safeParse("2").success); // true

// Catatan: z.coerce.boolean() memakai Boolean(x), jadi string apa pun yang tidak
// kosong (termasuk "false") menjadi true. Untuk "true"/"false" gunakan z.stringbool().
// Input yang tidak bisa diubah, misal "abc" ke number, menghasilkan NaN dan gagal.
console.log(z.coerce.number().safeParse("abc").success); // false
