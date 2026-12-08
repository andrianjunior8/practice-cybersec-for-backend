/**
 * CATATAN: OWASP Top 10 (versi 2025)
 *
 * OWASP Top 10 adalah daftar 10 risiko keamanan aplikasi web yang paling kritis,
 * disusun dari data nyata oleh komunitas OWASP. Dipakai sebagai standar awareness
 * dan checklist dasar untuk developer. Daftar ini diperbarui berkala, jadi
 * cek owasp.org/Top10 untuk versi terbaru.
 *
 * STRIDE = cara MENCARI ancaman (threat modeling). Lihat stride.ts.
 * OWASP Top 10 = daftar kelemahan yang PALING SERING terjadi di dunia nyata.
 *
 * ---------------------------------------------------------------------------
 * A01 - Broken Access Control
 * ---------------------------------------------------------------------------
 * - User bisa melakukan aksi / mengakses data di luar haknya.
 * - Contoh: IDOR (ubah /users/1 jadi /users/2), endpoint admin tanpa cek role,
 *   mass assignment (kirim role: "admin"), SSRF (server dipaksa mengakses URL
 *   internal).
 * - Mitigasi: cek otorisasi di server untuk SETIAP request, deny by default,
 *   least privilege, cek kepemilikan resource, whitelist field di Zod.
 * - STRIDE: Elevation of Privilege, Information Disclosure.
 *
 * ---------------------------------------------------------------------------
 * A02 - Security Misconfiguration
 * ---------------------------------------------------------------------------
 * - Konfigurasi salah atau default yang tidak aman.
 * - Contoh: debug mode aktif di production, password default, CORS "*",
 *   header keamanan tidak ada, stack trace tampil ke user, port/service
 *   yang tidak perlu terbuka.
 * - Mitigasi: hardening, konfigurasi terpisah dev/prod, matikan fitur yang tidak
 *   dipakai, pasang security header (helmet), review konfigurasi otomatis.
 *
 * ---------------------------------------------------------------------------
 * A03 - Software Supply Chain Failures
 * ---------------------------------------------------------------------------
 * - Risiko dari dependency, build, dan distribusi software yang dipakai.
 * - Contoh: package npm berbahaya / typosquatting, dependency punya
 *   kerentanan (CVE) yang tidak diupdate, pipeline CI/CD dibobol.
 * - Mitigasi: commit package-lock.json, npm audit, update dependency rutin,
 *   batasi jumlah dependency, verifikasi sumber package, scan dependency
 *   di CI, SBOM.
 *
 * ---------------------------------------------------------------------------
 * A04 - Cryptographic Failures
 * ---------------------------------------------------------------------------
 * - Data sensitif tidak dilindungi dengan benar (enkripsi lemah / tidak ada).
 * - Contoh: password disimpan plaintext atau MD5/SHA1, HTTP tanpa TLS,
 *   secret hardcode di kode, kunci enkripsi lemah.
 * - Mitigasi: TLS di mana-mana, hash password dengan bcrypt/argon2, algoritma
 *   modern (AES-GCM), kelola secret lewat environment/secret manager.
 * - STRIDE: Information Disclosure, Tampering.
 *
 * ---------------------------------------------------------------------------
 * A05 - Injection
 * ---------------------------------------------------------------------------
 * - Input user dijalankan sebagai perintah / query.
 * - Contoh: SQL injection, NoSQL injection, command injection, XSS
 *   (injeksi script ke halaman).
 * - Mitigasi: parameterized query / ORM, jangan gabung string untuk query,
 *   validasi input di server (Zod), encode output (anti-XSS), jangan pakai
 *   eval / exec dengan input user.
 * - STRIDE: Tampering, Information Disclosure, Elevation of Privilege.
 *
 * ---------------------------------------------------------------------------
 * A06 - Insecure Design
 * ---------------------------------------------------------------------------
 * - Kelemahan pada rancangan, bukan sekadar bug implementasi. Kode benar pun
 *   tetap tidak aman kalau desainnya salah.
 * - Contoh: tidak ada batas percobaan reset password, alur bisnis bisa
 *   disalahgunakan (kupon dipakai berkali-kali).
 * - Mitigasi: threat modeling (STRIDE) sejak tahap desain, secure design
 *   pattern, abuse case / misuse case, unit test untuk skenario penyalahgunaan.
 *
 * ---------------------------------------------------------------------------
 * A07 - Authentication Failures
 * ---------------------------------------------------------------------------
 * - Kelemahan dalam proses identifikasi dan autentikasi user.
 * - Contoh: password lemah diperbolehkan, tanpa batas login (brute force),
 *   session ID tidak di-invalidate saat logout, JWT tidak divalidasi.
 * - Mitigasi: MFA, rate limiting login, kebijakan password yang wajar,
 *   session/token expiry, validasi signature dan expiry JWT.
 * - STRIDE: Spoofing.
 *
 * ---------------------------------------------------------------------------
 * A08 - Software or Data Integrity Failures
 * ---------------------------------------------------------------------------
 * - Kode atau data dipercaya tanpa verifikasi integritas.
 * - Contoh: update otomatis tanpa verifikasi signature, insecure
 *   deserialization, memuat script dari CDN tanpa SRI, data penting dari
 *   client dipercaya begitu saja.
 * - Mitigasi: signature / checksum, Subresource Integrity (SRI), hindari
 *   deserialization data tidak tepercaya, validasi data (Zod).
 * - STRIDE: Tampering.
 *
 * ---------------------------------------------------------------------------
 * A09 - Security Logging and Alerting Failures
 * ---------------------------------------------------------------------------
 * - Serangan tidak terdeteksi karena log / alert tidak memadai.
 * - Contoh: login gagal tidak dicatat, log tidak dipantau, tidak ada alert saat
 *   pola mencurigakan, log berisi data sensitif.
 * - Mitigasi: catat event penting (login, gagal akses, perubahan data), pantau
 *   dan beri alert, jangan log password/token, lindungi log dari perubahan.
 * - STRIDE: Repudiation.
 *
 * ---------------------------------------------------------------------------
 * A10 - Mishandling of Exceptional Conditions
 * ---------------------------------------------------------------------------
 * - Aplikasi tidak menangani error / kondisi tak terduga dengan benar.
 * - Contoh: error tidak ditangkap sehingga server crash, pesan error membocorkan
 *   detail internal, sistem "fail open" (saat error malah mengizinkan akses).
 * - Mitigasi: tangani error secara terpusat, fail closed (tolak saat ragu),
 *   pesan error generik ke client dan detail hanya di log, pakai safeParse
 *   atau try/catch pada input yang bisa gagal.
 * - STRIDE: Denial of Service, Information Disclosure.
 *
 * ---------------------------------------------------------------------------
 * TIPS BELAJAR
 * ---------------------------------------------------------------------------
 * - Yang paling relevan untuk backend: A01, A05, A07, A04, A10.
 * - Validasi runtime (Zod) membantu terutama untuk A05, A08, A01 (mass
 *   assignment), dan A10, tapi tidak menggantikan kontrol akses dan autentikasi.
 */

export {};
