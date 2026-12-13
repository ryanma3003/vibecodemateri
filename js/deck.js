/* ============================================================
   Vibe Coding Workshop — deck.js
   Mode Slide (presentasi): materi dipadatkan menjadi 27 slide
   yang bergeser ke samping saat Next/Prev, dengan dukungan
   layar penuh, keyboard, swipe, dan daftar slide (overview).

   Pintasan: → / Spasi = berikutnya · ← = sebelumnya
             F = layar penuh · O = daftar slide · Esc = keluar
   ============================================================ */

(function () {
  "use strict";

  /* ==========================================================
     DATA SLIDE — isi dipadatkan dari mode Materi (scroll).
     k = kicker (bagian) · t = judul singkat (untuk overview)
     ========================================================== */
  var SLIDES = [

    /* ---- 1. Halaman judul ---- */
    {
      k: "Halaman Judul",
      t: "Dari Ide ke Website, Cukup dengan Vibe",
      html:
        '<div class="deck-title-slide">' +
          '<span class="chip"><span class="dot"></span> Materi Workshop · Edisi Full-Stack</span>' +
          '<h1>Dari Ide ke Website,<br><span class="grad-text">Cukup dengan Vibe.</span></h1>' +
          '<p class="lead">Membangun dan menerbitkan website nyata dengan bantuan AI Agent — konsep, prompt, keamanan, sampai deploy.</p>' +
          '<div class="hero-meta">' +
            '<span class="chip">Durasi ± 90 menit</span>' +
            '<span class="chip">Level: Pemula – Menengah</span>' +
            '<span class="chip">Prasyarat: laptop, browser, akun email</span>' +
          '</div>' +
          '<p class="deck-start-hint">Tekan <kbd>→</kbd> atau tombol <b>Next</b> untuk memulai</p>' +
        '</div>'
    },

    /* ---- 2. Apa itu vibe coding ---- */
    {
      k: "01 · Konsep Dasar",
      t: "Apa itu Vibe Coding?",
      html:
        '<div class="kicker">01 · Konsep Dasar</div>' +
        '<h2>Apa itu <span class="grad-text">Vibe Coding</span>?</h2>' +
        '<p class="lead">Menggambarkan <em>apa yang ingin dibangun</em> dalam bahasa sehari-hari — AI yang menuliskan kodenya.</p>' +
        '<div class="quote-block">' +
          '<p>"There\'s a new kind of coding I call \'vibe coding\' … you fully give in to the vibes, embrace exponentials, and forget that the code even exists."</p>' +
          '<cite>Andrej Karpathy — co-founder OpenAI · X (Twitter), Februari 2025</cite>' +
        '</div>' +
        '<p class="body-text">Bukan sekadar "pakai AI untuk ngoding". Ini <strong>pergeseran peran</strong>: dari pengetik kode menjadi <strong>pengarah produk</strong> — bicara <em>intent</em>, bukan <em>implementasi</em>.</p>' +
        '<div class="hero-meta"><span class="chip"><span class="dot"></span> Word of the Year 2025 — Collins Dictionary</span></div>'
    },

    /* ---- 3. Cara lama vs cara baru ---- */
    {
      k: "01 · Konsep Dasar",
      t: "Cara Lama vs Cara Baru",
      html:
        '<div class="kicker">01 · Konsep Dasar</div>' +
        '<h2>Cara Lama vs <span class="grad-text">Cara Baru</span></h2>' +
        '<div class="grid grid-2">' +
          '<div class="card">' +
            '<span class="icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/></svg></span>' +
            '<h4><span class="tag">Cara lama</span> Konvensional</h4>' +
            '<ul>' +
              '<li>Menulis kode baris demi baris</li>' +
              '<li>Cari solusi di dokumentasi &amp; Stack Overflow</li>' +
              '<li>Debugging manual: baca log, tebak, ulangi</li>' +
              '<li>Ide butuh berhari-hari untuk "kelihatan"</li>' +
            '</ul>' +
          '</div>' +
          '<div class="card tint-violet">' +
            '<span class="icon"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z"/></svg></span>' +
            '<h4><span class="tag">Cara baru</span> Vibe Coding</h4>' +
            '<ul>' +
              '<li>Jelaskan tujuan dalam bahasa natural</li>' +
              '<li>AI Agent menulis, menjalankan, memperbaiki</li>' +
              '<li>Kamu review hasil, lalu beri umpan balik</li>' +
              '<li>Prototipe hidup dalam hitungan menit</li>' +
            '</ul>' +
          '</div>' +
        '</div>'
    },

    /* ---- 4. Tiga ciri khas ---- */
    {
      k: "01 · Konsep Dasar",
      t: "Tiga Ciri Khas Vibe Coding",
      html:
        '<div class="kicker">01 · Konsep Dasar</div>' +
        '<h2>Tiga Ciri Khas Vibe Coding</h2>' +
        '<div class="grid grid-3">' +
          '<div class="card">' +
            '<span class="icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></span>' +
            '<h4>Bahasa natural sebagai antarmuka</h4>' +
            '<p>Prompt, bukan sintaks, menjadi cara "memprogram".</p>' +
          '</div>' +
          '<div class="card">' +
            '<span class="icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M3 21v-5h5"/></svg></span>' +
            '<h4>Iterasi super cepat</h4>' +
            '<p>Bangun → lihat → beri masukan → ulangi, dalam hitungan menit.</p>' +
          '</div>' +
          '<div class="card">' +
            '<span class="icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/></svg></span>' +
            '<h4>Fokus pada hasil</h4>' +
            '<p>Energi bergeser dari "bagaimana menulisnya" ke "apakah ini yang user butuhkan".</p>' +
          '</div>' +
        '</div>' +
        '<div class="callout warn">' +
          '<span class="co-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3z"/><path d="M12 9v4M12 17h.01"/></svg></span>' +
          '<p><strong>Bukan ngoding asal-asalan.</strong> Kamu tetap bertanggung jawab atas yang diterbitkan — review hasil AI wajib (Bagian 06).</p>' +
        '</div>'
    },

    /* ---- 5. Timeline ringkas ---- */
    {
      k: "02 · Evolusi",
      t: "70 Tahun Menuju Vibe Coding",
      html:
        '<div class="kicker">02 · Evolusi</div>' +
        '<h2>70 Tahun Menuju <span class="grad-text">Vibe Coding</span></h2>' +
        '<div class="grid grid-3 d-tl">' +
          '<div class="tl-item"><span class="tl-year">1950–60an</span><p>Bahasa mesin &amp; assembly — kartu berlubang.</p></div>' +
          '<div class="tl-item"><span class="tl-year">1960–70an</span><p>FORTRAN, COBOL, C — compiler menerjemahkan logika.</p></div>' +
          '<div class="tl-item"><span class="tl-year">1980–90an</span><p>OOP &amp; IDE — software skala tim.</p></div>' +
          '<div class="tl-item"><span class="tl-year">1990–2000an</span><p>Era web &amp; open source — "cari, salin, sesuaikan".</p></div>' +
          '<div class="tl-item"><span class="tl-year">2010an</span><p>Framework &amp; cloud — merakit package npm.</p></div>' +
          '<div class="tl-item"><span class="tl-year">2021</span><p>GitHub Copilot — AI mulai ikut mengetik.</p></div>' +
          '<div class="tl-item"><span class="tl-year">2022</span><p>ChatGPT — bicara dengan AI, salin balik ke editor.</p></div>' +
          '<div class="tl-item"><span class="tl-year">2023–24</span><p>AI di IDE (Cursor dkk.) — membaca seluruh proyek.</p></div>' +
          '<div class="tl-item hot"><span class="tl-year">2025</span><p>AI Agent — dan istilah "vibe coding" lahir (Karpathy, Feb).</p></div>' +
        '</div>'
    },

    /* ---- 6. Tabel dulu vs sekarang ---- */
    {
      k: "02 · Evolusi",
      t: "Dulu vs Sekarang",
      html:
        '<div class="kicker">02 · Evolusi</div>' +
        '<h2>Gesernya ke <span class="grad-text">Mana?</span></h2>' +
        '<div class="table-wrap">' +
          '<table>' +
            '<thead><tr><th>Aspek</th><th>Dulu</th><th>Sekarang (vibe coding)</th></tr></thead>' +
            '<tbody>' +
              '<tr><td>Menulis kode</td><td>Ketik manual baris demi baris</td><td>Deskripsikan tujuan; AI menulis</td></tr>' +
              '<tr><td>Sumber jawaban</td><td>Dokumentasi &amp; forum</td><td>Tanya AI, jawaban terkontekstual</td></tr>' +
              '<tr><td>Waktu iterasi</td><td>Hari sampai minggu</td><td>Menit sampai jam</td></tr>' +
              '<tr><td>Fokus energi</td><td>Sintaks &amp; konfigurasi</td><td>Ide, desain, review kualitas</td></tr>' +
              '<tr><td>Skill bernilai</td><td>Hafal API &amp; sintaks</td><td>Prompt jelas + menilai kode</td></tr>' +
            '</tbody>' +
          '</table>' +
        '</div>'
    },

    /* ---- 7. Statement: developer tidak hilang ---- */
    {
      k: "02 · Evolusi",
      t: "Developer Tidak Hilang",
      html:
        '<div class="deck-statement">' +
          '<div class="kicker" style="justify-content:center">02 · Evolusi</div>' +
          '<h2>Developer tidak <span class="grad-text">hilang</span> — perannya naik level.</h2>' +
          '<p class="lead">AI mengambil alih <strong>HOW</strong> (implementasi). Manusia tetap memegang <strong>WHAT &amp; WHY</strong>: keputusan produk, arsitektur, kualitas, keamanan.</p>' +
          '<p class="deck-punch">Semakin bagus AI → semakin bernilai orang yang bisa <em>menilai hasil AI</em>.</p>' +
        '</div>'
    },

    /* ---- 8. Chatbot vs AI Agent ---- */
    {
      k: "03 · Ekosistem",
      t: "Chatbot vs AI Agent",
      html:
        '<div class="kicker">03 · Ekosistem</div>' +
        '<h2>Chatbot vs <span class="grad-text">AI Agent</span></h2>' +
        '<p class="lead">Chatbot adalah konsultan yang memberi resep. Agent adalah koki yang benar-benar memasak di dapurmu.</p>' +
        '<div class="table-wrap">' +
          '<table>' +
            '<thead><tr><th>Aspek</th><th>Chatbot / Assistant</th><th>AI Agent</th></tr></thead>' +
            '<tbody>' +
              '<tr><td>Kerja utama</td><td>Menghasilkan teks untuk disalin</td><td>Menyelesaikan tugas ujung-ke-ujung</td></tr>' +
              '<tr><td>Tools</td><td>Terbatas / tidak ada</td><td>File, terminal, browser, API</td></tr>' +
              '<tr><td>Banyak langkah</td><td>Satu jawaban per pertanyaan</td><td>Rencana → aksi → evaluasi → koreksi</td></tr>' +
              '<tr><td>Contoh</td><td>Chat AI di web / mobile</td><td>Claude Code, Codex, Gemini CLI, agent Z.ai</td></tr>' +
            '</tbody>' +
          '</table>' +
        '</div>'
    },

    /* ---- 9. Empat AI assistant ---- */
    {
      k: "03 · Ekosistem",
      t: "Empat AI Assistant Populer",
      html:
        '<div class="kicker">03 · Ekosistem</div>' +
        '<h2>Empat AI Assistant untuk <span class="grad-text">Vibe Coding</span></h2>' +
        '<div class="grid grid-4">' +
          '<div class="card tint-violet"><h4><span class="tag">Z.ai</span>Z.ai (GLM)</h4><ul><li>Model GLM-4.6 &amp; penerusnya</li><li>Kuat di agentic coding</li><li>Menyediakan open weights</li></ul></div>' +
          '<div class="card"><h4><span class="tag">OpenAI</span>ChatGPT</h4><ul><li>Model GPT-5 (Agu 2025)</li><li>Canvas + agent Codex</li><li>Mempopulerkan LLM sejak 2022</li></ul></div>' +
          '<div class="card"><h4><span class="tag">Anthropic</span>Claude</h4><ul><li>Sonnet &amp; Opus; Claude Code</li><li>Pencipta MCP (Nov 2024)</li><li>Sangat banyak dipakai untuk coding</li></ul></div>' +
          '<div class="card"><h4><span class="tag">Google</span>Gemini</h4><ul><li>Gemini 3 (Nov 2025)</li><li>Gemini CLI &amp; AI Studio</li><li>Context window besar</li></ul></div>' +
        '</div>' +
        '<p class="deck-note">Versi berubah cepat — cek situs resmi sebelum workshop, dan pilih satu sebagai andalan.</p>'
    },

    /* ---- 10. Istilah 1/3 ---- */
    {
      k: "03 · Kamus Istilah",
      t: "Istilah 1: Model, Token, Context Window, Prompt",
      html:
        '<div class="kicker">03 · Kamus Istilah (1/3)</div>' +
        '<h2>Model · Token · Context Window · <span class="grad-text">Prompt</span></h2>' +
        '<div class="grid grid-4">' +
          '<div class="card"><h4><span class="tag">Model / LLM</span>Model (LLM)</h4><p>"Otak" AI yang memprediksi lanjutan teks — termasuk kode. GLM, GPT, Claude, Gemini adalah nama modelnya.</p></div>' +
          '<div class="card"><h4><span class="tag">Token</span>Token</h4><p>Satuan potongan teks (± 4 karakter). Panjang prompt dan biaya API dihitung dalam token.</p></div>' +
          '<div class="card"><h4><span class="tag">Context Window</span>Context Window</h4><p>"Ingatan kerja" model. Kalau obrolan melewatinya, konteks awal terpotong dan AI bisa "lupa".</p></div>' +
          '<div class="card tint-violet"><h4><span class="tag">Skill inti</span>Prompt Engineering</h4><p>Seni menyusun instruksi agar jelas, terstruktur, dan bisa direplikasi. Dilatih di Bagian 04–05.</p></div>' +
        '</div>'
    },

    /* ---- 11. Istilah 2/3 ---- */
    {
      k: "03 · Kamus Istilah",
      t: "Istilah 2: System Prompt, Harness, Tools, MCP",
      html:
        '<div class="kicker">03 · Kamus Istilah (2/3)</div>' +
        '<h2>System Prompt · Harness · Tools · <span class="grad-text">MCP</span></h2>' +
        '<div class="grid grid-4">' +
          '<div class="card"><h4><span class="tag">Lapisan dasar</span>System Prompt</h4><p>Instruksi dasar sebelum percakapan dimulai — menentukan kepribadian dan aturan AI.</p></div>' +
          '<div class="card tint-violet"><h4><span class="tag">Kerangka</span>Harness</h4><p>Model = mesin; harness = bodi, roda &amp; setirnya (loop, tools, sandbox). Claude Code &amp; Gemini CLI adalah harness.</p></div>' +
          '<div class="card"><h4><span class="tag">Tangan</span>Tools &amp; Function Calling</h4><p>Model minta eksekusi fungsi eksternal (baca file, jalankan npm); hasilnya kembali untuk dipikirkan lagi.</p></div>' +
          '<div class="card tint-cyan"><h4><span class="tag">Protokol</span>MCP</h4><p>"USB-C untuk AI" — protokol terbuka (Anthropic, Nov 2024) menghubungkan AI ke tools &amp; data eksternal secara standar.</p></div>' +
        '</div>'
    },

    /* ---- 12. Istilah 3/3 ---- */
    {
      k: "03 · Kamus Istilah",
      t: "Istilah 3: Agent Loop, Hallucination, YOLO, RAG",
      html:
        '<div class="kicker">03 · Kamus Istilah (3/3)</div>' +
        '<h2>Agent Loop · Hallucination · YOLO · <span class="grad-text">RAG</span></h2>' +
        '<div class="grid grid-4">' +
          '<div class="card"><h4><span class="tag">Siklus kerja</span>Agent Loop</h4><p>Rencana → eksekusi → amati hasil → perbaiki, berulang sampai tugas selesai.</p></div>' +
          '<div class="card tint-amber"><h4><span class="tag">Risiko</span>Hallucination</h4><p>AI mengarang dengan sangat percaya diri. Obatnya: verifikasi dan jalankan kodenya.</p></div>' +
          '<div class="card tint-red"><h4><span class="tag">Mode berisiko</span>Mode YOLO</h4><p>Semua perubahan agent langsung diterima tanpa review — hanya untuk proyek kecil + git bersih.</p></div>' +
          '<div class="card"><h4><span class="tag">Teknik</span>RAG</h4><p>Menyuntikkan data eksternal (dokumen, repo) ke konteks model sebelum ia menjawab.</p></div>' +
        '</div>'
    },

    /* ---- 13. Bagaimana semuanya terpasang ---- */
    {
      k: "03 · Kamus Istilah",
      t: "Bagaimana Semuanya Terpasang",
      html:
        '<div class="kicker">03 · Kamus Istilah</div>' +
        '<h2>Bagaimana Semuanya <span class="grad-text">Terpasang?</span></h2>' +
        '<div class="flow">' +
          '<div class="flow-node"><span class="fn-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a4 4 0 0 1 4 4c0 1.95-2 5-4 7-2-2-4-5.05-4-7a4 4 0 0 1 4-4z"/><circle cx="12" cy="6" r="1.6"/></svg></span>Model<small>berpikir &amp; memprediksi</small></div>' +
          '<span class="flow-arrow" aria-hidden="true">&#8594;</span>' +
          '<div class="flow-node"><span class="fn-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M6 7V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2"/></svg></span>Harness<small>tangan, tools &amp; aturan main</small></div>' +
          '<span class="flow-arrow" aria-hidden="true">&#8594;</span>' +
          '<div class="flow-node"><span class="fn-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="M16 21l4-4-4-4"/><path d="M20 17H4"/></svg></span>MCP<small>perluas ke layanan eksternal</small></div>' +
          '<span class="flow-arrow" aria-hidden="true">&#8594;</span>' +
          '<div class="flow-node loop"><span class="fn-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M3 21v-5h5"/></svg></span>Agent Loop<small>menggerakkan sampai selesai</small></div>' +
        '</div>' +
        '<p class="deck-note">Model + harness = agent yang bisa benar-benar bekerja. Istilah lain saat tanya-jawab? Bahan diskusi yang bagus.</p>'
    },

    /* ---- 14. Formula P-K-T-B-F ---- */
    {
      k: "04 · Skill Inti",
      t: "Formula Prompt P-K-T-B-F",
      html:
        '<div class="kicker">04 · Skill Inti</div>' +
        '<h2>Formula Prompt: <span class="grad-text">P-K-T-B-F</span></h2>' +
        '<p class="lead">Prompt = kode sumber barumu. Tidak harus panjang — yang penting <strong>tidak ada yang hilang</strong>.</p>' +
        '<div class="formula">' +
          '<div class="f-step"><span class="f-no">BAHAN 1</span><h4>Peran</h4><p>"Kamu adalah senior frontend engineer…" — menentukan standar kualitas.</p></div>' +
          '<div class="f-step"><span class="f-no">BAHAN 2</span><h4>Konteks</h4><p>Proyek apa, untuk siapa, teknologi apa, kondisi saat ini.</p></div>' +
          '<div class="f-step"><span class="f-no">BAHAN 3</span><h4>Tugas</h4><p>Hasil akhir yang diinginkan, sedetail mungkin.</p></div>' +
          '<div class="f-step"><span class="f-no">BAHAN 4</span><h4>Batasan</h4><p>Aturan main: boleh / tidak boleh, gaya kode, keamanan.</p></div>' +
          '<div class="f-step"><span class="f-no">BAHAN 5</span><h4>Format</h4><p>Bentuk jawaban: file per file, utuh, plus checklist uji.</p></div>' +
        '</div>'
    },

    /* ---- 15. Lemah vs kuat ---- */
    {
      k: "04 · Skill Inti",
      t: "Prompt Lemah vs Prompt Kuat",
      html:
        '<div class="kicker">04 · Skill Inti</div>' +
        '<h2>Prompt Lemah vs <span class="grad-text">Prompt Kuat</span></h2>' +
        '<div class="compare">' +
          '<div class="code-block bad">' +
            '<div class="code-head"><span class="code-title"><span class="dots"><i></i><i></i><i></i></span> <span class="code-label r">Prompt lemah</span></span></div>' +
            '<pre>Buatkan saya website.</pre>' +
          '</div>' +
          '<div class="code-block good">' +
            '<div class="code-head"><span class="code-title"><span class="dots"><i></i><i></i><i></i></span> <span class="code-label g">Prompt kuat</span></span></div>' +
            '<pre><span class="tag-line">KONTEKS:</span> Pemilik kedai kopi; pamerkan 6 menu.\nWebsite statis HTML+CSS+JS vanilla.\n<span class="tag-line">TUGAS:</span> index.html — hero, grid 6 kartu menu\n(nama, harga, deskripsi), footer.\n<span class="tag-line">BATASAN:</span> gaya hangat cokelat-krem, responsif,\nteks menu di-escape.\n<span class="tag-line">FORMAT:</span> kode lengkap index.html + style.css.</pre>' +
          '</div>' +
        '</div>' +
        '<p class="deck-note">Prompt terbaik bukan yang paling panjang — tapi yang paling tidak ada yang bisa disalahartikan.</p>'
    },

    /* ---- 16. 8 kebiasaan ---- */
    {
      k: "04 · Skill Inti",
      t: "8 Kebiasaan Prompt yang Bagus",
      html:
        '<div class="kicker">04 · Skill Inti</div>' +
        '<h2>Delapan Kebiasaan Prompt yang <span class="grad-text">Bagus</span></h2>' +
        '<div class="grid grid-4">' +
          '<div class="card"><h4>1 · Satu tujuan per percakapan</h4><p>Selesaikan satu fitur, uji, lalu lanjut.</p></div>' +
          '<div class="card"><h4>2 · Sebut teknologi eksplisit</h4><p>"HTML+CSS+JS vanilla, tanpa build step."</p></div>' +
          '<div class="card"><h4>3 · Iterasi kecil-kecil</h4><p>Perubahan kecil mudah direview.</p></div>' +
          '<div class="card"><h4>4 · Minta AI bertanya dulu</h4><p>"Jika kurang jelas, tanyakan sebelum menulis kode."</p></div>' +
          '<div class="card"><h4>5 · Sertakan bukti saat bug</h4><p>Error utuh + kode terkait, bukan deskripsi samar.</p></div>' +
          '<div class="card"><h4>6 · Minta penjelasan</h4><p>"Jelaskan pendekatanmu dulu dalam 3–5 kalimat."</p></div>' +
          '<div class="card"><h4>7 · Simpan prompt yang berhasil</h4><p>Prompt terbukti = aset yang dipakai ulang.</p></div>' +
          '<div class="card"><h4>8 · Definisikan "selesai"</h4><p>Responsif, lolos input kosong, console bersih.</p></div>' +
        '</div>'
    },

    /* ---- 17. Master prompt: showcase ---- */
    {
      k: "05 · Sesi Praktik",
      t: "Master Prompt: E-Commerce Siap Deploy",
      html:
        '<div class="kicker">05 · Sesi Praktik</div>' +
        '<h2>Master Prompt: <span class="grad-text">E-Commerce</span> Siap Deploy</h2>' +
        '<p class="lead">Satu prompt utuh (EN) → e-commerce B2C modern + admin dashboard, vanilla JS tanpa build, hasilnya satu ZIP.</p>' +
        '<div class="hero-meta">' +
          '<span class="chip">Landing lengkap</span>' +
          '<span class="chip">Admin + login demo</span>' +
          '<span class="chip">CRUD + localStorage</span>' +
          '<span class="chip">Vanilla JS + HTML — tanpa build</span>' +
          '<span class="chip">Hasil: 1 file ZIP</span>' +
          '<span class="chip">Deploy 3 platform</span>' +
        '</div>' +
        '<div class="grid grid-2">' +
          '<div class="card"><h4>Landing — Public Page</h4><ul>' +
            '<li><strong>Header + Hero</strong>: nilai produk jelas dalam 5 detik + CTA</li>' +
            '<li><strong>About + Product showcase</strong>: etalase produk inti</li>' +
            '<li><strong>Features + Social proof</strong>: 3 testimoni berlabel demo</li>' +
            '<li><strong>Microblog + Footer</strong>: update terbaru + kontak</li>' +
          '</ul></div>' +
          '<div class="card tint-violet"><h4>Admin Dashboard</h4><ul>' +
            '<li>Halaman login — khusus demonstrasi</li>' +
            '<li>Manajemen produk: CRUD penuh</li>' +
            '<li>Manajemen microblog: CRUD penuh</li>' +
            '<li>Tanpa database: data demo di localStorage</li>' +
          '</ul></div>' +
        '</div>' +
        '<div class="callout info">' +
          '<span class="co-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg></span>' +
          '<p><strong>Kejujuran keamanan ditulis DI DALAM prompt</strong>: login = demo, bukan autentikasi production; testimoni = konten demonstrasi, bukan ulasan terverifikasi.</p>' +
        '</div>' +
        '<p class="deck-note">Siap deploy: vercel.json + netlify.toml + .nojekyll ikut dihasilkan dan seluruh proyek dikemas 1 ZIP siap drag &amp; drop ke repo; motion WebGPU dengan fallback WebGL &amp; reduced-motion.</p>'
    },

    /* ---- 18. Kenapa efektif ---- */
    {
      k: "05 · Sesi Praktik",
      t: "Kenapa Master Prompt Ini Efektif",
      html:
        '<div class="kicker">05 · Sesi Praktik</div>' +
        '<h2>Kenapa Master Prompt Ini <span class="grad-text">Efektif?</span></h2>' +
        '<div class="grid grid-3">' +
          '<div class="card"><h4>Seksi eksplisit satu per satu</h4><p>Peran, konsep bisnis, struktur, gaya, batasan, deliverable — AI tak perlu menebak teknologi atau tujuan.</p></div>' +
          '<div class="card"><h4>Keamanan jadi syarat, bukan bonus</h4><p>Login = demo, testimoni = konten demonstrasi: kejujuran ditulis tegas sebelum kode dibuat.</p></div>' +
          '<div class="card"><h4>Siap deploy 3 platform</h4><p>vercel.json + netlify.toml + .nojekyll bagian dari deliverable — tanpa setup tambahan.</p></div>' +
          '<div class="card"><h4>Palet &amp; motion terukur</h4><p>Palet 60-30-10 dengan hex; WebGPU → fallback WebGL, reduced-motion dihormati, situs tetap jalan tanpa WebGPU.</p></div>' +
          '<div class="card"><h4>States &amp; aksesibilitas wajib</h4><p>Loading, empty, error state + kontras aksesibel + HTML semantik + komponen reusable.</p></div>' +
          '<div class="card"><h4>Output 1 ZIP anti-potong</h4><p>Proyek vanilla JS fungsional lengkap dalam satu ZIP siap drag &amp; drop ke repo — bukan mockup visual.</p></div>' +
        '</div>'
    },

    /* ---- 19. Prompt iterasi ---- */
    {
      k: "05 · Sesi Praktik",
      t: "Prompt Iterasi: Fitur, Bugfix, Styling",
      html:
        '<div class="kicker">05 · Sesi Praktik</div>' +
        '<h2>Prompt <span class="grad-text">Iterasi</span>: Perbaiki &amp; Tambah Fitur</h2>' +
        '<div class="grid grid-3" style="gap:14px;align-items:stretch">' +
          '<div class="code-block">' +
            '<div class="code-head"><span class="code-title"><span class="dots"><i></i><i></i><i></i></span> iterasi-1.txt</span></div>' +
            '<pre>Bagian PRODUCT, tambahkan kolom pencarian: filter kartu berdasarkan nama (case-insensitive), pesan "Produk tidak ditemukan" bila kosong. Tetap escape semua output.</pre>' +
          '</div>' +
          '<div class="code-block">' +
            '<div class="code-head"><span class="code-title"><span class="dots"><i></i><i></i><i></i></span> iterasi-2.txt</span></div>' +
            '<pre>EVIDENCE — Langkah: isi form, klik Simpan. Hasil: tidak tersimpan. Console: "TypeError ... at saveProduct (admin.js:58)". Perbaiki + jelaskan penyebab, jangan ubah fungsi lain.</pre>' +
          '</div>' +
          '<div class="code-block">' +
            '<div class="code-head"><span class="code-title"><span class="dots"><i></i><i></i><i></i></span> iterasi-3.txt</span></div>' +
            '<pre>Di layar &lt;480px judul HERO terpotong dan tombol CTA menumpuk. Perbaiki hanya di css/style.css (media query), jangan sentuh HTML.</pre>' +
          '</div>' +
        '</div>' +
        '<p class="deck-note">Pola: tambah fitur · bugfix dengan bukti · poles styling. Satu iterasi = satu perubahan kecil.</p>'
    },

    /* ---- 20. Keamanan: 7 risiko ---- */
    {
      k: "06 · Wajib Dipahami",
      t: "7 Risiko Paling Umum",
      html:
        '<div class="kicker">06 · Wajib Dipahami</div>' +
        '<h2>Keamanan Vibe Coding: <span class="grad-text">7 Risiko</span> Paling Umum</h2>' +
        '<p class="lead"><strong>"AI yang menulis, kamu yang menandatangani."</strong></p>' +
        '<div class="grid grid-4" style="gap:12px">' +
          '<div class="card"><h4>1 · XSS</h4><p>String mentah user masuk innerHTML.</p></div>' +
          '<div class="card"><h4>2 · API key bocor</h4><p>Semua file frontend bisa dibaca.</p></div>' +
          '<div class="card"><h4>3 · localStorage</h4><p>Dibaca &amp; diubah lewat DevTools.</p></div>' +
          '<div class="card"><h4>4 · Admin kosmetik</h4><p>Client-side bukan keamanan.</p></div>' +
          '<div class="card"><h4>5 · Injection</h4><p>Query digabung string mentah.</p></div>' +
          '<div class="card"><h4>6 · Dependensi</h4><p>Library usang / package fiktif.</p></div>' +
          '<div class="card"><h4>7 · Data di prompt</h4><p>Prompt dikirim ke pihak ketiga.</p></div>' +
          '<div class="card tint-green"><h4>Prinsip aman</h4><p>Escape, validasi, review dulu.</p></div>' +
        '</div>'
    },

    /* ---- 21. XSS ---- */
    {
      k: "06 · Wajib Dipahami",
      t: "Risiko #1: XSS",
      html:
        '<div class="kicker">06 · Wajib Dipahami</div>' +
        '<h2>Risiko #1: <span class="grad-text">XSS</span> — Cross-Site Scripting</h2>' +
        '<div class="compare">' +
          '<div class="code-block bad">' +
            '<div class="code-head"><span class="code-title"><span class="dots"><i></i><i></i><i></i></span> <span class="code-label r">Rentan</span> — innerHTML mentah</span></div>' +
            '<pre><span class="cmt">// Input user: &lt;img src=x onerror="alert(document.cookie)"&gt;</span>\nlist.innerHTML = products.map(p =&gt;\n  `&lt;h3&gt;${p.name}&lt;/h3&gt;`  <span class="cmt">// string mentah!</span>\n).join("");</pre>' +
          '</div>' +
          '<div class="code-block good">' +
            '<div class="code-head"><span class="code-title"><span class="dots"><i></i><i></i><i></i></span> <span class="code-label g">Aman</span> — escape + textContent</span></div>' +
            '<pre><span class="kw">function</span> <span class="fn">escapeHtml</span>(s) {\n  <span class="kw">const</span> d = document.<span class="fn">createElement</span>("div");\n  d.textContent = s;      <span class="cmt">// browser yang escape</span>\n  <span class="kw">return</span> d.innerHTML;\n}\nh3.textContent = p.name;  <span class="cmt">// paling aman</span></pre>' +
          '</div>' +
        '</div>' +
        '<p class="deck-note">Ini vektor serangan paling klasik — dan paling sering dihasilkan AI. Semua output user wajib di-escape.</p>'
    },

    /* ---- 22. Secret & localStorage ---- */
    {
      k: "06 · Wajib Dipahami",
      t: "Secret & localStorage Bukan Brankas",
      html:
        '<div class="kicker">06 · Wajib Dipahami</div>' +
        '<h2>localStorage <span class="grad-text">Bukan Brankas</span></h2>' +
        '<p class="lead">Tidak terenkripsi, bebas dibaca lewat DevTools. Pas untuk showcase — dengan aturan main tegas:</p>' +
        '<div class="grid grid-2">' +
          '<div class="card tint-red"><h4>Jangan pernah simpan</h4><ul>' +
            '<li>Password, token sesi, API key</li>' +
            '<li>Data pribadi asli pengguna (NIK, alamat, kartu)</li>' +
            '<li>Data yang merugi bila dimanipulasi</li>' +
          '</ul></div>' +
          '<div class="card tint-green"><h4>Aturan main demo</h4><ul>' +
            '<li>Hanya data dummy + validasi ulang saat dibaca</li>' +
            '<li>Admin page = kosometik demo; sebut dengan jujur</li>' +
            '<li>Secret lewat environment variable di server, bukan frontend</li>' +
            '<li>Production wajib otentikasi sisi server</li>' +
          '</ul></div>' +
        '</div>' +
        '<p class="deck-note">Isi localStorage bisa diedit manual — aplikasi harus tetap waras menemukan data aneh (bukan array, harga string, field hilang).</p>'
    },

    /* ---- 23. Checklist ---- */
    {
      k: "06 · Wajib Dipahami",
      t: "Checklist Sebelum Deploy",
      html:
        '<div class="kicker">06 · Wajib Dipahami</div>' +
        '<h2>Checklist <span class="grad-text">Sebelum Deploy</span></h2>' +
        '<p class="lead">Definition of done — bukan langkah opsional. Versi interaktif ada di mode Materi.</p>' +
        '<ul class="d-check-grid">' +
          '<li>Semua output user di-escape</li>' +
          '<li>Form tervalidasi (wajib isi, panjang, tipe)</li>' +
          '<li>Tidak ada secret di kode</li>' +
          '<li>localStorage hanya data dummy</li>' +
          '<li>Meta CSP terpasang</li>' +
          '<li>Path relatif di semua aset</li>' +
          '<li>Console bersih tanpa error</li>' +
          '<li>Sudah dites di HP</li>' +
          '<li>Bisa menjelaskan tiap file utama</li>' +
          '<li>Repo bebas file pribadi</li>' +
        '</ul>'
    },

    /* ---- 24. Alur end-to-end ---- */
    {
      k: "07 · Ekspedisi",
      t: "Alur End-to-End",
      html:
        '<div class="kicker">07 · Ekspedisi</div>' +
        '<h2>Alur Pengembangan <span class="grad-text">End-to-End</span></h2>' +
        '<p class="lead">Dari nol sampai live — lalu siklus yang terus berulang. Total ± 1 jam untuk peserta baru.</p>' +
        '<div class="flow">' +
          '<div class="flow-node"><span class="fn-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></span>Prompting<small>di AI Agent</small></div>' +
          '<span class="flow-arrow" aria-hidden="true">&#8594;</span>' +
          '<div class="flow-node"><span class="fn-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/></svg></span>Source Code<small>download / salin</small></div>' +
          '<span class="flow-arrow" aria-hidden="true">&#8594;</span>' +
          '<div class="flow-node"><span class="fn-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M6 9v6"/><path d="M18 6a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/><path d="M18 12v4a3 3 0 0 1-3 3h-6"/></svg></span>GitHub Repo<small>upload / push</small></div>' +
          '<span class="flow-arrow" aria-hidden="true">&#8594;</span>' +
          '<div class="flow-node"><span class="fn-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/></svg></span>Deploy<small>Vercel / Netlify / Pages</small></div>' +
          '<span class="flow-arrow" aria-hidden="true">&#8594;</span>' +
          '<div class="flow-node"><span class="fn-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span>Website Live<small>share ke dunia</small></div>' +
          '<span class="flow-arrow" aria-hidden="true">&#8594;</span>' +
          '<div class="flow-node loop"><span class="fn-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M3 21v-5h5"/></svg></span>Iterasi<small>kembali ke prompting</small></div>' +
        '</div>'
    },

    /* ---- 25. Langkah 1-4 ---- */
    {
      k: "07 · Ekspedisi",
      t: "Langkah 1–4: Akun & Prompting",
      html:
        '<div class="kicker">07 · Ekspedisi</div>' +
        '<h2>Langkah 1–4: Akun &amp; <span class="grad-text">Prompting</span></h2>' +
        '<div class="grid grid-2">' +
          '<div class="card"><h4><span class="tag">± 10 menit</span>1 · Buat Akun GitHub</h4><p>Daftar di <strong>github.com/signup</strong>, verifikasi email, aktifkan 2FA. Username akan muncul di URL proyekmu.</p></div>' +
          '<div class="card"><h4><span class="tag">± 5 menit</span>2 · Akun Platform Deploy</h4><p>Pilih <strong>Vercel</strong> / <strong>Netlify</strong> ("Sign up with GitHub") — atau cukup <strong>GitHub Pages</strong> dari akun GitHub. Paket gratis sudah cukup.</p></div>' +
          '<div class="card"><h4><span class="tag">± 5 menit</span>3 · Akun AI Assistant</h4><p>Daftar di <strong>Z.ai</strong>, ChatGPT, Claude, atau Gemini. Pilih satu sebagai andalan; hemat kuota untuk sesi praktik.</p></div>' +
          '<div class="card tint-violet"><h4><span class="tag">± 20 menit · inti</span>4 · Prompting</h4><p>Tempel <strong>master prompt Bagian 05</strong> utuh, baca penjelasan pendekatannya, uji di browser, iterasi kecil-kecil.</p></div>' +
        '</div>'
    },

    /* ---- 26. Langkah 5-8 ---- */
    {
      k: "07 · Ekspedisi",
      t: "Langkah 5–8: Upload, Deploy, Iterasi",
      html:
        '<div class="kicker">07 · Ekspedisi</div>' +
        '<h2>Langkah 5–8: Upload, Deploy &amp; <span class="grad-text">Iterasi</span></h2>' +
        '<div class="grid grid-2">' +
          '<div class="card"><h4><span class="tag">± 5 menit</span>5 · Download Source Code</h4><p>Unduh <strong>satu ZIP</strong> hasil generate, ekstrak, uji lokal: klik dua kali <strong>index.html</strong> — semua bagian tampil tanpa error.</p></div>' +
          '<div class="card"><h4><span class="tag">± 10 menit</span>6 · Upload ke GitHub Repo</h4><p><strong>New repository</strong> → Public → <strong>Add file → Upload files</strong> → <strong>drag &amp; drop isi ZIP</strong> → Commit. Atau lewat terminal: <code>git init · add · commit · push</code>.</p></div>' +
          '<div class="card"><h4><span class="tag">± 5 menit</span>7 · Deploy ke Internet</h4><p><strong>Vercel / Netlify</strong>: import repo → Deploy (vercel.json &amp; netlify.toml sudah disiapkan). <strong>Pages</strong>: Settings → Pages → <em>Deploy from a branch</em> (main, root) — .nojekyll sudah disiapkan.</p></div>' +
          '<div class="card tint-violet"><h4><span class="tag">siklus berulang</span>8 · Iterasi</h4><p>Prompting baru → commit → deploy ulang (otomatis). Disiplin: satu iterasi = satu fitur = satu commit.</p></div>' +
        '</div>'
    },

    /* ---- 27. Penutup ---- */
    {
      k: "Penutup",
      t: "Prompt → Review → Commit → Deploy → Ulangi",
      html:
        '<div class="deck-statement">' +
          '<div class="kicker" style="justify-content:center">Penutup</div>' +
          '<h2>Prompt → Review → Commit →<br><span class="grad-text">Deploy → Ulangi.</span></h2>' +
          '<p class="lead">Semakin sering memutar siklus ini, semakin pendek jarak antara ide di kepalamu dan produk di internet.</p>' +
          '<p class="deck-punch">AI yang menulis, <em>kamu yang menandatangani</em>. Selamat mencoba!</p>' +
          '<p class="deck-note">Materi lengkap, master prompt, dan checklist interaktif ada di mode Materi (tombol keluar / Esc).</p>' +
        '</div>'
    }
  ];

  /* ==========================================================
     ENGINE — bangun DOM deck sekali, lalu kelola state.
     ========================================================== */
  var deck, stage, fill, countEl, kickerEl, prevBtn, nextBtn, fsBtn,
      closeBtn, ovBtn, ovEl, ovGrid, slides = [], idx = 0, isOpen = false,
      animating = false, openerBtn = null, closeTimer = null;

  var ICONS = {
    prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    expand: '<svg class="i-enter" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/></svg><svg class="i-exit" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3v3a2 2 0 0 1-2 2H3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/><path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M16 21v-3a2 2 0 0 1 2-2h3"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z"/></svg>'
  };

  function build() {
    deck = document.createElement("div");
    deck.className = "deck";
    deck.setAttribute("role", "dialog");
    deck.setAttribute("aria-modal", "true");
    deck.setAttribute("aria-label", "Mode presentasi slide — Vibe Coding Workshop");
    deck.innerHTML =
      '<div class="deck-bg" aria-hidden="true">' +
        '<div class="grid-lines"></div><div class="orb a"></div><div class="orb b"></div>' +
      '</div>' +
      '<header class="deck-top">' +
        '<span class="deck-brand"><span class="brand-badge">' + ICONS.bolt + '</span>Vibe Coding Workshop</span>' +
        '<span class="deck-kicker" id="deckKicker"></span>' +
        '<span class="deck-actions">' +
          '<button class="deck-icon-btn" id="deckOvBtn" type="button" title="Daftar slide (O)" aria-label="Daftar slide">' + ICONS.grid + '</button>' +
          '<button class="deck-icon-btn" id="deckFsBtn" type="button" title="Layar penuh (F)" aria-label="Layar penuh">' + ICONS.expand + '</button>' +
          '<button class="deck-icon-btn" id="deckCloseBtn" type="button" title="Keluar mode slide (Esc)" aria-label="Keluar mode slide">' + ICONS.close + '</button>' +
        '</span>' +
      '</header>' +
      '<div class="deck-stage" id="deckStage"></div>' +
      '<footer class="deck-bottom">' +
        '<div class="deck-progress" aria-hidden="true"><div class="deck-progress-fill" id="deckFill"></div></div>' +
        '<div class="deck-ctrl">' +
          '<button class="deck-btn" id="deckPrev" type="button">' + ICONS.prev + '<span>Prev</span></button>' +
          '<span class="deck-count" id="deckCount"></span>' +
          '<button class="deck-btn primary" id="deckNext" type="button"><span>Next</span>' + ICONS.next + '</button>' +
        '</div>' +
        '<p class="deck-hint"><kbd>←</kbd><kbd>→</kbd> navigasi &nbsp;·&nbsp; <kbd>F</kbd> layar penuh &nbsp;·&nbsp; <kbd>O</kbd> daftar slide &nbsp;·&nbsp; <kbd>Esc</kbd> keluar</p>' +
      '</footer>' +
      '<div class="deck-overview" id="deckOverview" hidden>' +
        '<div class="ov-head"><h3>Daftar Slide</h3><button class="deck-icon-btn" id="deckOvClose" type="button" title="Tutup daftar (Esc)" aria-label="Tutup daftar slide">' + ICONS.close + '</button></div>' +
        '<div class="ov-grid" id="deckOvGrid"></div>' +
      '</div>';
    document.body.appendChild(deck);

    stage = deck.querySelector("#deckStage");
    fill = deck.querySelector("#deckFill");
    countEl = deck.querySelector("#deckCount");
    kickerEl = deck.querySelector("#deckKicker");
    prevBtn = deck.querySelector("#deckPrev");
    nextBtn = deck.querySelector("#deckNext");
    fsBtn = deck.querySelector("#deckFsBtn");
    closeBtn = deck.querySelector("#deckCloseBtn");
    ovBtn = deck.querySelector("#deckOvBtn");
    ovEl = deck.querySelector("#deckOverview");
    ovGrid = deck.querySelector("#deckOvGrid");

    /* bangun slide dari data */
    SLIDES.forEach(function (s, i) {
      var el = document.createElement("article");
      el.className = "deck-slide";
      el.setAttribute("aria-roledescription", "slide");
      el.setAttribute("aria-label", "Slide " + (i + 1) + " dari " + SLIDES.length + ": " + s.t);
      el.innerHTML = '<div class="deck-slide-inner">' + s.html + '</div>';
      stage.appendChild(el);
      slides.push(el);
    });

    /* bangun overview */
    SLIDES.forEach(function (s, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "ov-item";
      b.setAttribute("data-i", i);
      b.innerHTML =
        '<span class="ov-num">' + pad(i + 1) + ' / ' + SLIDES.length + '</span>' +
        '<span class="ov-title">' + s.t + '</span>' +
        '<span class="ov-kicker">' + s.k + '</span>';
      b.addEventListener("click", function () {
        jumpTo(i);
      });
      ovGrid.appendChild(b);
    });

    /* event tombol */
    prevBtn.addEventListener("click", function () { go(idx - 1, "prev"); });
    nextBtn.addEventListener("click", function () { go(idx + 1, "next"); });
    closeBtn.addEventListener("click", close);
    fsBtn.addEventListener("click", toggleFullscreen);
    ovBtn.addEventListener("click", toggleOverview);
    deck.querySelector("#deckOvClose").addEventListener("click", toggleOverview);

    /* swipe di panggung */
    var sx = 0, sy = 0, tracking = false;
    stage.addEventListener("pointerdown", function (e) {
      if (e.target.closest("button")) return;
      tracking = true;
      sx = e.clientX; sy = e.clientY;
    });
    stage.addEventListener("pointerup", function (e) {
      if (!tracking) return;
      tracking = false;
      var dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0) go(idx + 1, "next"); else go(idx - 1, "prev");
      }
    });

    document.addEventListener("keydown", onKey);
    document.addEventListener("fullscreenchange", onFsChange);
  }

  function pad(n) {
    return (n < 10 ? "0" : "") + n;
  }

  /* --- inti animasi geser samping ------------------------------------
     next: slide lama keluar ke kiri, slide baru masuk dari kanan.
     prev: slide lama keluar ke kanan, slide baru masuk dari kiri. --- */
  function go(n, dir) {
    if (!isOpen) return;
    n = Math.max(0, Math.min(SLIDES.length - 1, n));
    if (n === idx || animating) {
      updateHud(); /* tetap segarkan HUD walau posisi sama */
      return;
    }
    animating = true;

    var cur = slides[idx], inc = slides[n];
    var d = dir || (n > idx ? "next" : "prev");

    /* parkir slide masuk di sisi asalnya tanpa animasi */
    inc.classList.add("no-anim");
    if (d === "prev") inc.classList.add("parked-left");
    else inc.classList.remove("parked-left");
    inc.classList.remove("is-active");
    void inc.offsetWidth; /* force reflow */
    inc.classList.remove("no-anim");

    /* keluarkan slide lama, masukkan slide baru */
    cur.classList.remove("is-active");
    if (d === "next") cur.classList.add("parked-left");
    else cur.classList.remove("parked-left"); /* kembali ke kanan */
    inc.classList.add("is-active");

    idx = n;
    updateHud();

    window.setTimeout(function () { animating = false; }, 580);
  }

  function jumpTo(n) {
    var wasOpen = !ovEl.hidden;
    if (wasOpen) ovEl.hidden = true;
    go(n, n > idx ? "next" : "prev");
  }

  function updateHud() {
    kickerEl.textContent = SLIDES[idx].k + " — " + SLIDES[idx].t;
    countEl.textContent = pad(idx + 1) + " / " + pad(SLIDES.length);
    fill.style.width = ((idx + 1) / SLIDES.length * 100) + "%";
    prevBtn.disabled = idx === 0;
    nextBtn.disabled = idx === SLIDES.length - 1;
    Array.prototype.forEach.call(ovGrid.children, function (b, i) {
      b.classList.toggle("current", i === idx);
    });
  }

  /* --- buka / tutup deck --- */
  function open(btn) {
    if (isOpen) return;
    openerBtn = btn || null;
    idx = 0;
    /* reset posisi semua slide */
    slides.forEach(function (s) {
      s.classList.add("no-anim");
      s.classList.remove("is-active", "parked-left");
    });
    slides[0].classList.add("is-active");
    void slides[0].offsetWidth;
    slides.forEach(function (s) { s.classList.remove("no-anim"); });

    isOpen = true;
    if (closeTimer) { window.clearTimeout(closeTimer); closeTimer = null; }
    deck.classList.add("open");
    document.body.classList.add("deck-open");
    ovEl.hidden = true;
    updateHud();
    window.requestAnimationFrame(function () {
      deck.classList.add("shown");
      deck.setAttribute("tabindex", "-1");
      deck.focus({ preventScroll: true });
    });
    enterFullscreen(); /* gesture dari klik tombol — boleh minta FS */
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;
    if (document.fullscreenElement) {
      try { document.exitFullscreen(); } catch (e) { /* abaikan */ }
    }
    deck.classList.remove("shown");
    document.body.classList.remove("deck-open");
    closeTimer = window.setTimeout(function () {
      deck.classList.remove("open");
      closeTimer = null;
    }, 260);
    if (openerBtn && document.contains(openerBtn)) {
      openerBtn.focus({ preventScroll: true });
    }
  }

  /* --- layar penuh --- */
  function enterFullscreen() {
    var root = document.documentElement;
    var req = root.requestFullscreen || root.webkitRequestFullscreen;
    if (!document.fullscreenElement && req) {
      try {
        var p = req.call(root);
        if (p && typeof p.catch === "function") p.catch(function () { /* gagal: lanjut tanpa FS */ });
      } catch (e) { /* abaikan */ }
    }
  }

  function toggleFullscreen() {
    try {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        enterFullscreen();
      }
    } catch (e) { /* abaikan */ }
  }

  function onFsChange() {
    var fs = !!document.fullscreenElement;
    deck.classList.toggle("is-fs", fs);
    fsBtn.title = fs ? "Keluar layar penuh (F)" : "Layar penuh (F)";
  }

  /* --- overview --- */
  function toggleOverview() {
    ovEl.hidden = !ovEl.hidden;
    if (!ovEl.hidden) {
      var cur = ovGrid.querySelector(".ov-item.current");
      if (cur) cur.scrollIntoView({ block: "center" });
    }
  }

  /* --- keyboard --- */
  function onKey(e) {
    if (!isOpen) return;
    var tag = (e.target && e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select") return;

    switch (e.key) {
      case "ArrowRight":
      case "PageDown":
      case " ":
      case "Spacebar":
        e.preventDefault();
        if (!ovEl.hidden) { ovEl.hidden = true; return; }
        go(idx + 1, "next");
        break;
      case "ArrowLeft":
      case "PageUp":
        e.preventDefault();
        if (!ovEl.hidden) { ovEl.hidden = true; return; }
        go(idx - 1, "prev");
        break;
      case "Home":
        e.preventDefault();
        ovEl.hidden = true;
        go(0, "prev");
        break;
      case "End":
        e.preventDefault();
        ovEl.hidden = true;
        go(SLIDES.length - 1, "next");
        break;
      case "f":
      case "F":
        e.preventDefault();
        toggleFullscreen();
        break;
      case "o":
      case "O":
        e.preventDefault();
        toggleOverview();
        break;
      case "Escape":
        if (!ovEl.hidden) { ovEl.hidden = true; break; }
        if (document.fullscreenElement) {
          try { document.exitFullscreen(); } catch (err) { /* abaikan */ }
        } else {
          close();
        }
        break;
    }
  }

  /* ---------- pasang tombol pemicu di halaman ---------- */
  function init() {
    build();
    document.querySelectorAll("[data-slide-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () { open(btn); });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
