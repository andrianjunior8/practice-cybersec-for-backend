/**
 * CATATAN: STRIDE (Threat Modeling)
 *
 * STRIDE adalah kerangka untuk mencari ancaman keamanan pada sebuah sistem.
 * Dibuat oleh Microsoft. Tiap huruf mewakili satu jenis ancaman, dan masing-masing
 * melanggar satu properti keamanan.
 *
 * | Huruf | Ancaman                | Properti yang dilanggar |
 * |-------|------------------------|-------------------------|
 * | S     | Spoofing               | Authentication          |
 * | T     | Tampering              | Integrity               |
 * | R     | Repudiation            | Non-repudiation         |
 * | I     | Information Disclosure | Confidentiality         |
 * | D     | Denial of Service      | Availability            |
 * | E     | Elevation of Privilege | Authorization           |
 *
 * ---------------------------------------------------------------------------
 * S - SPOOFING (menyamar jadi pihak lain)
 * ---------------------------------------------------------------------------
 * - Penyerang berpura-pura menjadi user, service, atau server lain.
 * - Contoh: mencuri/menebak password, memakai token JWT curian, IP spoofing,
 *   phishing, session hijacking.
 * - Mitigasi: autentikasi kuat (hash password dengan bcrypt/argon2, MFA),
 *   token dengan expiry pendek, validasi signature JWT, HTTPS/TLS,
 *   mTLS antar service.
 *
 * ---------------------------------------------------------------------------
 * T - TAMPERING (mengubah data tanpa izin)
 * ---------------------------------------------------------------------------
 * - Penyerang memodifikasi data saat disimpan, dikirim, atau diproses.
 * - Contoh: mengubah harga di request body, SQL injection, mengubah isi JWT,
 *   memodifikasi file/log di server, man-in-the-middle.
 * - Mitigasi: validasi input di server (misal Zod), parameterized query/ORM,
 *   signature/HMAC, HTTPS, hak akses tulis yang dibatasi, checksum.
 *
 * ---------------------------------------------------------------------------
 * R - REPUDIATION (menyangkal perbuatan)
 * ---------------------------------------------------------------------------
 * - User/penyerang melakukan aksi lalu menyangkal, dan sistem tidak punya bukti.
 * - Contoh: user menghapus data lalu bilang "bukan saya", tidak ada audit log,
 *   log bisa diedit oleh pelaku.
 * - Mitigasi: audit log (siapa, apa, kapan, dari mana), log yang tidak bisa
 *   diubah (append-only / dikirim ke sistem terpisah), timestamp terpercaya,
 *   tanda tangan digital.
 *
 * ---------------------------------------------------------------------------
 * I - INFORMATION DISCLOSURE (kebocoran informasi)
 * ---------------------------------------------------------------------------
 * - Data rahasia terbaca oleh pihak yang tidak berhak.
 * - Contoh: error message yang menampilkan stack trace/query DB, API
 *   mengembalikan field sensitif (password hash), secret ter-commit di Git,
 *   data tidak dienkripsi, IDOR (akses data user lain lewat ubah ID).
 * - Mitigasi: enkripsi saat transit (TLS) dan saat disimpan, jangan kirim
 *   field sensitif ke response, pesan error generik ke client, simpan secret
 *   di environment/secret manager, cek kepemilikan data di setiap request.
 *
 * ---------------------------------------------------------------------------
 * D - DENIAL OF SERVICE (membuat layanan tidak tersedia)
 * ---------------------------------------------------------------------------
 * - Penyerang membuat sistem lambat atau mati sehingga user sah tidak bisa pakai.
 * - Contoh: banjir request (DDoS), payload sangat besar, regex berat (ReDoS),
 *   query tanpa limit, brute force yang menghabiskan resource.
 * - Mitigasi: rate limiting, batas ukuran request/body, timeout, pagination
 *   dan limit pada query, caching, autoscaling, CDN/WAF.
 *
 * ---------------------------------------------------------------------------
 * E - ELEVATION OF PRIVILEGE (menaikkan hak akses)
 * ---------------------------------------------------------------------------
 * - Penyerang mendapat hak lebih tinggi dari yang seharusnya.
 * - Contoh: user biasa bisa mengakses endpoint admin, mass assignment
 *   (mengirim role: "admin" di body), bug di cek otorisasi, proses berjalan
 *   sebagai root.
 * - Mitigasi: cek otorisasi di server untuk setiap endpoint (RBAC/ABAC),
 *   prinsip least privilege, whitelist field yang boleh diubah (Zod strict
 *   schema), jangan percaya data role dari client.
 *
 * ---------------------------------------------------------------------------
 * HUBUNGAN DENGAN BACKEND / ZOD
 * ---------------------------------------------------------------------------
 * - Validasi runtime dengan Zod membantu terutama untuk Tampering, Elevation of
 *   Privilege (mass assignment) dan sebagian DoS (batas panjang/ukuran input).
 * - Zod bukan solusi untuk semuanya: autentikasi, otorisasi, logging, dan
 *   enkripsi tetap harus ditangani terpisah.
 *
 * ---------------------------------------------------------------------------
 * CARA MEMAKAI STRIDE
 * ---------------------------------------------------------------------------
 * 1. Gambar alur sistem (Data Flow Diagram): user, API, database, service luar.
 * 2. Tandai trust boundary (batas antara zona tepercaya dan tidak tepercaya).
 * 3. Untuk tiap komponen dan alur data, tanyakan satu per satu: "Apakah bisa
 *    terjadi S? T? R? I? D? E?"
 * 4. Catat ancaman, tentukan prioritas (risiko), lalu tentukan mitigasinya.
 */

export {};
