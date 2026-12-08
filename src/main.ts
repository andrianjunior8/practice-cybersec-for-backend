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

//

const TeacherSchema = z.object({
  name: z.string(),
  age: z.number(),
});

type Teacher = z.infer<typeof TeacherSchema>;

const teacher: Teacher = {
  name: "Jonathan",
  age: 21,
};

console.log(TeacherSchema.parse(teacher));
