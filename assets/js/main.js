(function ($) {
  "use strict";

  const categories = [
    { key: "all", label: "Semua Misi", icon: "bx-grid-alt" },
    { key: "analisis", label: "Analisis", icon: "bx-search-alt" },
    { key: "deteksi", label: "Deteksi Virus", icon: "bx-radar" },
    { key: "solusi", label: "Resolusi Krisis", icon: "bx-shield-quarter" }
  ];

  const questionBank = [
    {
      id: "an-1",
      category: "analisis",
      type: "knowledge",
      xp: 50,
      question: "Warga tiba-tiba panik karena pesan berantai tentang 'Pemadaman Energi Total'. Apa langkah pertamamu?",
      hint: "Jangan ikut panik. Cari fakta dari sumber utama.",
      options: ["Teruskan pesan agar warga lain bersiap", "Tunggu hingga listrik benar-benar padam", "Cek portal resmi Pemerintah Kota", "Abaikan saja karena itu urusan distrik lain"],
      answer: 2,
      insight: "Detektif yang baik tidak bergerak berdasarkan rumor, melainkan data dari sumber otoritas."
    },
    {
      id: "an-2",
      category: "analisis",
      type: "knowledge",
      xp: 60,
      question: "Kamu menemukan gambar kerusuhan, tapi gambar tersebut terlihat sangat halus dan tidak memiliki detail bayangan yang natural. Apa kecurigaan pertamamu?",
      hint: "Teknologi modern bisa membuat manipulasi yang sangat meyakinkan.",
      options: ["Ini adalah gambar hasil kamera resolusi tinggi", "Ini adalah gambar buatan AI (Deepfake/Generatif)", "Gambar ini diambil oleh fotografer profesional", "Gambar ini sudah difilter untuk media sosial"],
      answer: 1,
      insight: "Gambar buatan AI sering kali gagal merender detail kompleks seperti bayangan, tulisan kecil, atau jumlah jari yang akurat."
    },
    {
      id: "an-3",
      category: "analisis",
      type: "text",
      xp: 40,
      question: "Mengapa virus disinformasi sangat mudah menyebar di kalangan masyarakat?",
      hint: "Pikirkan tentang emosi manusia saat menerima berita mengejutkan.",
      chips: ["Memicu ketakutan", "Judul clickbait", "Kurang cek fakta", "Validasi kelompok"],
      insight: "Hoaks dirancang untuk membypass logika dan langsung memicu respons emosional (marah/takut)."
    },
    {
      id: "det-1",
      category: "deteksi",
      type: "either",
      xp: 45,
      question: "Kamu memiliki dua alat bantu. Mana yang akan kamu gunakan untuk melacak jejak digital sebuah artikel anonim?",
      hint: "Alat mana yang bisa melacak sejarah suatu data?",
      options: ["Scanner Biometrik", "Reverse Image & Archive Search"],
      insight: "Mencari jejak lampau (archive) dan sumber asli gambar adalah teknik OSINT (Open Source Intelligence) dasar."
    },
    {
      id: "det-2",
      category: "deteksi",
      type: "knowledge",
      xp: 60,
      question: "Akun @PahlawanNeon mendadak memiliki 500,000 pengikut dalam semalam dan menyebarkan narasi kebencian. Apa ciri utama akun bot/troll ini?",
      hint: "Lihat pola interaksinya.",
      options: ["Sering membalas komentar panjang", "Posting ratusan kali sehari dengan tagar yang sama", "Memiliki foto profil wajah asli yang jelas", "Akun sudah berusia lebih dari 5 tahun"],
      answer: 1,
      insight: "Bot amplifier sering menggunakan skrip otomatis untuk menaikkan tren (trending topic) secara buatan."
    },
    {
      id: "sol-1",
      category: "solusi",
      type: "text",
      xp: 50,
      question: "Setelah virus disinformasi berhasil diredam, edukasi apa yang akan kamu berikan kepada warga agar tidak tertipu lagi?",
      hint: "Pilih skill yang paling krusial.",
      chips: ["Skeptisisme sehat", "Membaca pelan", "Berpikir kritis", "Saring sebelum sharing"],
      insight: "Ketahanan kota di masa depan bergantung pada mental 'berhenti sejenak dan berpikir' sebelum membagikan sesuatu."
    },
    {
      id: "sol-2",
      category: "solusi",
      type: "knowledge",
      xp: 55,
      question: "Sebagai bagian dari Generasi Pintar, bagaimana caramu memutus rantai kebencian online yang sedang viral?",
      hint: "Terkadang, merespons justru memberikan bahan bakar.",
      options: ["Ikut berdebat untuk membuktikan mereka salah", "Melaporkan konten (Report) dan memutus amplifikasi (Block/Mute)", "Membuat thread panjang balasan", "Menghapus akun media sosial pribadi"],
      answer: 1,
      insight: "Algoritma menyukai interaksi (engagement). Berdebat dengan troll justru membuat konten mereka semakin viral. Report dan block adalah cara elegan memutuskan rantai."
    },
    {
      id: "an-4",
      category: "analisis",
      type: "knowledge",
      xp: 65,
      question: "Apa kepanjangan dari metode OSINT yang sering digunakan oleh detektif siber untuk melacak jejak digital pelaku penipuan secara legal?",
      hint: "Metode ini menggunakan data yang bersifat publik.",
      options: ["Offensive Security Integration", "Open Source Intelligence", "Online System Internal Network", "Over-Sight Information Tracking"],
      answer: 1,
      insight: "OSINT (Open Source Intelligence) mengumpulkan data dari sumber publik sah untuk menghasilkan intelijen berharga tanpa harus meretas sistem privat."
    },
    {
      id: "det-3",
      category: "deteksi",
      type: "knowledge",
      xp: 60,
      question: "Mengapa mengaktifkan Autentikasi Dua Faktor (2FA) sangat krusial dalam Kerangka Pertahanan Siber pribadi?",
      hint: "Sandi saja tidak cukup jika bocor.",
      options: ["Mencegah peretas masuk meski mereka tahu kata sandimu", "Membuat internet lebih cepat", "Memperbesar batas ukuran unggahan di media sosial", "Menghapus virus di HP secara otomatis"],
      answer: 0,
      insight: "2FA menambahkan lapisan verifikasi fisik/perangkat selain kata sandi, sehingga sangat efektif menggagalkan akses peretasan."
    },
    {
      id: "sol-3",
      category: "solusi",
      type: "knowledge",
      xp: 75,
      question: "Menurut MAFINDO (Masyarakat Anti Fitnah Indonesia), salah satu program untuk mencegah penyebaran hoaks di kalangan pelajar adalah?",
      hint: "Cari nama program edukatif mereka.",
      options: ["Pemblokiran Massal", "Sekolah Kebangsaan (Tular Nalar)", "Sita Gawai Nasional", "Peretasan Balik"],
      answer: 1,
      insight: "Program Sekolah Kebangsaan Tular Nalar melatih siswa mempraktikkan proses hoax filtering dan verifikasi informasi via situs cek fakta resmi."
    }
  ];

  const storyData = {
    habit: {
      index: 0,
      tag: "Kasus 01",
      icon: "bx-search-alt",
      title: "Virus Disinformasi di Dunia Digital",
      body: "Detektif Arka (kamu) menerima sinyal bahaya. Sebuah broadcast misterius membuat warga kehilangan nalar dan mudah marah. Ralf, AI pendampingmu, mendeteksi sumbernya berasal dari pesan berantai.",
      insight: "Hoaks menyebar lebih cepat karena memicu emosi. Langkah pertama: kendalikan emosimu sendiri sebelum memproses informasi.",
      choices: [
        { label: "Validasi sumber pesan tersebut", next: "school" },
        { label: "Sebarkan peringatan ke warga sekarang juga", next: "tool" }
      ]
    },
    school: {
      index: 1,
      tag: "Validasi",
      icon: "bx-check-shield",
      title: "Jejak Digital Tidak Pernah Bohong",
      body: "Kamu memilih memvalidasi. Dengan bantuan Ralf, kamu menemukan bahwa broadcast tersebut berasal dari server anonim yang memanipulasi gambar lama. Warga mulai tenang setelah kamu mengirimkan bukti.",
      insight: "Cross-check informasi selalu lebih baik daripada reaksi cepat yang keliru.",
      choices: [
        { label: "Cari tahu siapa dalangnya", next: "future" },
        { label: "Ajari warga cara cek fakta", next: "future" }
      ]
    },
    tool: {
      index: 2,
      tag: "Kesalahan",
      icon: "bx-error-circle",
      title: "Kepanikan Massal",
      body: "Kamu menyebarkan peringatan tanpa bukti. Bukannya waspada, warga malah semakin panik dan sistem menjadi kacau. Ralf memperingatkan: 'Keputusan impulsif memperburuk situasi, Detektif.'",
      insight: "Niat baik tanpa literasi digital dapat menjadi bumerang.",
      choices: [
        { label: "Tarik pesan dan lakukan klarifikasi", next: "future" },
        { label: "Minta bantuan agen lain", next: "future" }
      ]
    },
    future: {
      index: 3,
      tag: "Misi Selesai",
      icon: "bx-trophy",
      title: "Pangkat Generasi Pintar",
      body: "Apapun jalan yang kamu pilih, pengalaman ini mengajarkan bahwa dunia maya membutuhkan pengguna yang rasional. Dunia digital kini lebih aman karena kamu belajar dari prosesnya.",
      insight: "Tanggung jawab digital adalah melindungi pikiran kita dan orang lain dari polusi informasi.",
      choices: [
        { label: "Mainkan ulang simulasi kasus", next: "habit" }
      ]
    }
  };

  const moodData = {
    curious: {
      text: "Rasa penasaran adalah bahan bakar terbaik. Pilih satu pertanyaan dan ubah menjadi misi mencari bukti.",
      className: "",
      aura: "linear-gradient(135deg, rgba(91, 184, 232, 0.30), rgba(27, 58, 92, 0.24))"
    },
    stuck: {
      text: "Mentok bukan gagal. Pecah tugas menjadi 10 menit, cari contoh dekat, lalu mulai dari bagian paling mudah.",
      className: "is-stuck",
      aura: "linear-gradient(135deg, rgba(124, 58, 237, 0.32), rgba(27, 58, 92, 0.22))"
    },
    focused: {
      text: "Mode fokus aktif. Tutup distraksi, tulis satu target, dan biarkan timer menjaga ritme.",
      className: "is-focused",
      aura: "linear-gradient(135deg, rgba(27, 58, 92, 0.32), rgba(91, 184, 232, 0.26))"
    }
  };

  const educationalFacts = [
    "Otak kita lebih mudah mengingat informasi jika disajikan dalam bentuk cerita.",
    "Bermain game edukasi selama 20 menit dapat meningkatkan daya fokus secara signifikan.",
    "Cahaya biru dari gadget bisa mengganggu pola tidur. Yuk, kurangi layar sejam sebelum tidur!",
    "Istirahat 5 menit setiap 25 menit belajar (Teknik Pomodoro) bikin materi lebih awet di ingatan.",
    "Hoaks menyebar 6x lebih cepat dari fakta. Pastikan cek sumber sebelum sebar!",
    "Menulis dengan tangan ternyata mengaktifkan lebih banyak area otak dibanding mengetik.",
    "Musik instrumental tempo lambat dapat menurunkan stres dan mempermudah masuk ke fase 'deep work'.",
    "Punya hobi kreatif seperti menggambar atau musik bisa meningkatkan skill problem solving.",
    "Kompetisi CTF (Capture The Flag) sangat efektif untuk belajar keamanan siber secara interaktif (Jeopardy & Attack-Defence).",
    "Sekitar 92,40% hoaks disebarkan melalui media sosial. Jangan asal forward sebelum cek kebenaran di MAFINDO!",
    "Terapi musik klasik (karya Mozart) selama 20 menit menstimulasi gelombang otak alfa untuk fokus dan meredam hormon kortisol."
  ];

  const state = {
    points: 0,
    level: 1,
    streak: 0,
    answered: 0,
    activeCategory: "all",
    currentIndex: 0,
    selectedAnswer: "",
    selectedOption: null,
    submitted: false,
    badges: new Set(["Starter"])
  };

  const focusState = {
    seconds: 25 * 60,
    running: false,
    interval: null,
    rounds: 0
  };

  let storySwiper = null;

  function showToast(message) {
    const $toast = $("#toast");
    $toast.text(message).addClass("is-visible");
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => $toast.removeClass("is-visible"), 3300);
  }

  function getFilteredQuestions() {
    if (state.activeCategory === "all") {
      return questionBank;
    }
    return questionBank.filter((question) => question.category === state.activeCategory);
  }

  function getCurrentQuestion() {
    const filtered = getFilteredQuestions();
    if (!filtered.length) {
      return questionBank[0];
    }
    return filtered[state.currentIndex % filtered.length];
  }

  function getLevel(points) {
    if (points >= 520) return "Generasi Pintar";
    if (points >= 360) return "Truth Defender";
    if (points >= 220) return "Fact Checker";
    if (points >= 90) return "Cyber Scout";
    return "Digital Citizen";
  }

  function renderLeaderboard() {
    $(".leader-row").each(function () {
      const score = Number($(this).attr("data-score"));
      $(this).find("b").css("width", `${Math.min(score, 100)}%`);
    });
  }

  function renderBadges() {
    const badges = Array.from(state.badges)
      .map((badge) => `<span class="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-xs font-extrabold text-white"><i class='bx bxs-star text-sky'></i>${badge}</span>`)
      .join("");
    $("#gameBadgeList").html(badges);
  }

  function syncDashboard() {
    const total = questionBank.length;
    const progress = Math.min(100, Math.round((state.answered / total) * 100));
    state.level = getLevel(state.points);

    $("#dashXP").text(state.points);
    $("#dashLevel").text(state.level);
    $("#dashAnswered").text(state.answered);
    $("#dashFocusRounds").text(focusState.rounds);
    $("#gameXP").text(state.points);
    $("#gameLevel").text(state.level);
    $("#gameStreak").text(state.streak);
    $("#gameProgressText").text(`${progress}%`);
    $("#gameProgressBar").css("width", `${progress}%`);
    $("#leaderUserScore").text(state.points);
    $(".leader-row.current").attr("data-score", Math.min(98, 10 + Math.floor(state.points / 8)));
    
    // Update tools
    let toolsHtml = "";
    if (state.points >= 90) toolsHtml += `<div class="rounded bg-sky/10 border border-sky/20 p-2 text-xs font-bold text-sky-900"><i class='bx bx-search text-sky'></i> Basic OSINT</div>`;
    if (state.points >= 220) toolsHtml += `<div class="rounded bg-ocean/10 border border-ocean/20 p-2 text-xs font-bold text-ocean-900"><i class='bx bx-scan text-ocean'></i> Deepfake Scanner</div>`;
    if (state.points >= 360) toolsHtml += `<div class="rounded bg-grape/10 border border-grape/20 p-2 text-xs font-bold text-grape-900"><i class='bx bx-network-chart text-grape'></i> Bot Network Tracer</div>`;
    if (state.points >= 520) toolsHtml += `<div class="rounded bg-night/10 border border-night/20 p-2 text-xs font-bold text-night"><i class='bx bx-shield-quarter text-night'></i> Sentinel Override</div>`;
    if (!toolsHtml) toolsHtml = `<div class="text-sm text-ink/70 italic">Kumpulkan 90 XP untuk membuka alat.</div>`;
    $("#detectionTools").html(toolsHtml);

    // Update e-portfolio
    let portfolioHtml = "";
    if (state.badges.has("Fact Checker") || state.badges.has("Analyst Junior")) {
        portfolioHtml += `
        <a href="#" onclick="alert('Mengunduh Laporan Analisis...'); return false;" class="flex items-center gap-3 rounded-md border border-ink/10 p-2 text-sm font-bold text-ink/70 transition hover:border-ocean hover:text-ocean">
          <i class='bx bxs-file-pdf text-red-500 text-lg'></i> Laporan Analisis Hoaks
        </a>`;
    }
    if (state.points >= 360) {
        portfolioHtml += `
        <a href="#" onclick="alert('Mengunduh Sertifikat Siber...'); return false;" class="flex items-center gap-3 rounded-md border border-ink/10 p-2 text-sm font-bold text-ink/70 transition hover:border-ocean hover:text-ocean">
          <i class='bx bxs-certification text-yellow-500 text-lg'></i> Sertifikat Siber OpenBadge
        </a>`;
    }
    if (!portfolioHtml) portfolioHtml = `<div class="text-sm text-ink/70 italic">Selesaikan kasus untuk membuka artefak.</div>`;
    $("#ePortfolioList").html(portfolioHtml);

    renderBadges();
    renderLeaderboard();
  }

  function categoryMeta(key) {
    return categories.find((category) => category.key === key) || categories[0];
  }

  function renderCategoryTabs() {
    const tabs = categories
      .map((category) => {
        const active = category.key === state.activeCategory ? "is-active" : "";
        return `<button class="category-organic ${active}" type="button" data-category="${category.key}"><i class='bx ${category.icon}'></i>${category.label}</button>`;
      })
      .join("");
    $("#categoryTabs").html(tabs);
  }

  function renderAnswerArea(question) {
    state.selectedAnswer = "";
    state.selectedOption = null;
    state.submitted = false;

    if (question.type === "text") {
      const chips = question.chips
        .map((chip) => `<button class="quick-chip" type="button" data-chip="${chip}"><i class='bx bx-plus'></i>${chip}</button>`)
        .join("");
      $("#questAnswerArea").html(`
        <textarea id="reflectionInput" class="field-input reflection-area !h-auto py-4" placeholder="Tulis jawaban singkatmu di sini..."></textarea>
        <div class="flex flex-wrap gap-2">${chips}</div>
      `);
      return;
    }

    const options = question.options
      .map((option, index) => `<button class="answer-organic" type="button" data-option="${index}">${option}</button>`)
      .join("");
    $("#questAnswerArea").html(options);
  }

  function renderQuestion() {
    const question = getCurrentQuestion();
    const meta = categoryMeta(question.category);
    const filtered = getFilteredQuestions();
    const counter = filtered.findIndex((item) => item.id === question.id) + 1;

    $("#questCategoryLabel").html(`<i class='bx ${meta.icon} text-coral'></i>${meta.label}`);
    $("#questCounter").html(`<i class='bx bx-list-check text-ocean'></i>Quest ${counter}/${filtered.length}`);
    $("#questQuestion").text(question.question);
    $("#questHint").text(question.hint);
    $("#questFeedback").addClass("hidden").removeClass("border-red-200 border-green-200 bg-red-50 bg-green-50 text-red-700 text-green-700").text("");
    $("#questSubmit").removeClass("hidden");
    $("#questNext").addClass("hidden");
    renderAnswerArea(question);
    renderCategoryTabs();
    syncDashboard();
  }

  function burstConfetti(x, y) {
    const colors = ["#1B3A5C", "#5BB8E8", "#7DD3F0", "#0F2A4A", "#7C3AED"];
    for (let i = 0; i < 18; i += 1) {
      const piece = document.createElement("span");
      const angle = Math.random() * Math.PI * 2;
      const distance = 90 + Math.random() * 90;
      piece.className = "confetti-piece";
      piece.style.left = `${x}px`;
      piece.style.top = `${y}px`;
      piece.style.background = colors[i % colors.length];
      piece.style.setProperty("--x", `${Math.cos(angle) * distance}px`);
      piece.style.setProperty("--y", `${Math.sin(angle) * distance + 120}px`);
      document.body.appendChild(piece);
      window.setTimeout(() => piece.remove(), 980);
    }
  }

  function collectAnswer(question) {
    if (question.type === "text") {
      const text = ($("#reflectionInput").val() || "").trim();
      return text || state.selectedAnswer;
    }

    if (state.selectedOption === null) {
      return "";
    }

    return question.options[state.selectedOption];
  }

  function badgeForQuestion(question, correct) {
    if (question.type === "knowledge") {
      return correct ? "Fact Checker" : "Berani Mencoba";
    }
    if (question.category === "analisis") {
      return "Analyst Junior";
    }
    if (question.category === "deteksi") {
      return "Virus Tracker";
    }
    if (question.category === "solusi") {
      return "Crisis Solver";
    }
    return "Self Aware";
  }

  function submitQuest() {
    const question = getCurrentQuestion();
    const answer = collectAnswer(question);

    if (!answer) {
      showToast("Isi atau pilih jawaban dulu.");
      return;
    }

    let earned = question.xp;
    let correct = true;
    let feedbackClass = "border-green-200 bg-green-50 text-green-700";
    let prefix = "Refleksi terkirim.";

    if (question.type === "knowledge") {
      correct = state.selectedOption === question.answer;
      earned = correct ? question.xp : Math.round(question.xp * 0.4);
      prefix = correct ? "Jawaban tepat." : "Belum tepat, tapi kamu tetap belajar.";
      feedbackClass = correct ? "border-green-200 bg-green-50 text-green-700" : "border-red-200 bg-red-50 text-red-700";
      $(".answer-organic").each(function () {
        const index = Number($(this).attr("data-option"));
        if (index === question.answer) {
          $(this).addClass("is-correct");
        } else if (index === state.selectedOption) {
          $(this).addClass("is-wrong");
        }
      });
    }

    state.points += earned;
    state.answered += 1;
    state.streak = correct ? state.streak + 1 : 0;
    state.badges.add(badgeForQuestion(question, correct));
    state.submitted = true;

    // Show a random educational fact
    const randomFact = educationalFacts[Math.floor(Math.random() * educationalFacts.length)];
    $("#dailyFactCard").text(randomFact);

    // Ralf Mentor Feedback
    const ralfResponse = correct 
      ? `<strong>Ralf (Mentor):</strong> "Luar biasa, Detektif! Analisismu tajam."` 
      : `<strong>Ralf (Mentor):</strong> "Tidak apa-apa, Detektif. Kita belajar dari kesalahan ini."`;

    $("#questFeedback")
      .removeClass("hidden border-red-200 border-green-200 bg-red-50 bg-green-50 text-red-700 text-green-700")
      .addClass(feedbackClass)
      .html(`<div class="mb-2 text-ocean">${ralfResponse}</div><strong>${prefix} +${earned} XP.</strong> ${question.insight}`);

    $("#questSubmit").addClass("hidden");
    $("#questNext").removeClass("hidden");
    
    // Animate Ralf's avatar face if it exists
    if (correct) {
       $("#ralfAvatar").removeClass("bxs-sad text-red-500").addClass("bxs-happy-heart-eyes text-green-500").addClass("animate-bounce");
       setTimeout(() => $("#ralfAvatar").removeClass("animate-bounce"), 1000);
       const rect = document.getElementById("questSubmit").getBoundingClientRect();
       burstConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2);
    } else {
       $("#ralfAvatar").removeClass("bxs-happy-heart-eyes text-green-500").addClass("bxs-sad text-red-500");
    }
    
    syncDashboard();
  }

  function nextQuest() {
    const filtered = getFilteredQuestions();
    state.currentIndex = (state.currentIndex + 1) % filtered.length;
    renderQuestion();
  }

  function shuffleQuest() {
    const filtered = getFilteredQuestions();
    state.currentIndex = Math.floor(Math.random() * filtered.length);
    renderQuestion();
  }

  function initGamification() {
    if (!$("#gamification").length) return;
    renderCategoryTabs();
    renderQuestion();

    $("#categoryTabs").on("click", ".category-organic", function () {
      state.activeCategory = $(this).data("category");
      state.currentIndex = 0;
      renderQuestion();
    });

    $("#questAnswerArea").on("click", ".answer-organic", function () {
      if (state.submitted) {
        return;
      }
      $(".answer-organic").removeClass("is-selected");
      $(this).addClass("is-selected");
      state.selectedOption = Number($(this).attr("data-option"));
    });

    $("#questAnswerArea").on("click", ".quick-chip", function () {
      if (state.submitted) {
        return;
      }
      $(".quick-chip").removeClass("is-selected");
      $(this).addClass("is-selected");
      state.selectedAnswer = $(this).data("chip");
      $("#reflectionInput").val(state.selectedAnswer);
    });

    $("#questSubmit").on("click", submitQuest);
    $("#questNext").on("click", nextQuest);
    $("#questShuffle").on("click", shuffleQuest);
  }

  function initStoryChoices() {
    if (!$("#storytelling").length) return;

    let currentUtterance = null;

    function playAudio(text) {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        currentUtterance = new SpeechSynthesisUtterance(text);
        currentUtterance.lang = 'id-ID';
        currentUtterance.rate = 0.95;
        currentUtterance.pitch = 1;
        window.speechSynthesis.speak(currentUtterance);
        
        $("#playAudio").html("<i class='bx bx-volume-mute'></i> Stop").addClass("text-coral");
        
        currentUtterance.onend = function() {
          $("#playAudio").html("<i class='bx bx-volume-full'></i> Dengar").removeClass("text-coral");
        };
      } else {
        showToast("Browser tidak mendukung fitur suara.");
      }
    }

    $("#playAudio").on("click", function() {
      if (window.speechSynthesis && window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
        $(this).html("<i class='bx bx-volume-full'></i> Dengar").removeClass("text-coral");
      } else {
        const textToRead = $("#storyTitle").text() + ". " + $("#storyBody").text() + " Insight: " + $("#storyInsight").text();
        playAudio(textToRead);
      }
    });

    function loadStory(key) {
      const story = storyData[key];
      if (!story) return;

      $(".story-choice").removeClass("is-active");
      $(`.story-choice[data-story="${key}"]`).addClass("is-active");

      $("#storyTag").html(`<i class='bx ${story.icon} text-coral'></i>${story.tag}`);
      $("#storyTitle").text(story.title);
      $("#storyBody").text(story.body);
      $("#storyInsight").text(story.insight);

      const choicesHtml = story.choices.map(c => 
        `<button class="story-branch-btn" data-next="${c.next}"><i class='bx bx-right-arrow-alt'></i> ${c.label}</button>`
      ).join("");
      
      $("#storyChoicesInteractive").html(choicesHtml);

      if (window.speechSynthesis) window.speechSynthesis.cancel();
      $("#playAudio").html("<i class='bx bx-volume-full'></i> Dengar").removeClass("text-coral");

      if (storySwiper) {
        storySwiper.slideToLoop(story.index);
      }
    }

    $(".story-choice").on("click", function () {
      loadStory($(this).data("story"));
    });

    $("#storyChoicesInteractive").on("click", ".story-branch-btn", function() {
      const nextKey = $(this).data("next");
      loadStory(nextKey);
    });
  }

  function initAvatar() {
    if (!$("#focus-lab").length) return;
    $(".avatar-chip").on("click", function () {
      const mood = $(this).data("mood");
      const moodConfig = moodData[mood];

      if (!moodConfig) {
        return;
      }

      $(".avatar-chip").removeClass("is-active");
      $(this).addClass("is-active");
      $("#avatarMessage").text(moodConfig.text);
      $(".avatar-face").removeClass("is-stuck is-focused").addClass(moodConfig.className);
      $("#avatarAura").css("background", `${moodConfig.aura}, repeating-linear-gradient(45deg, rgba(255,255,255,0.10) 0 2px, transparent 2px 12px)`);
    });
  }

  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainder = seconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
  }

  function renderTimer() {
    $("#timerValue").text(formatTime(focusState.seconds));
    $("#timerStart").html(focusState.running ? "<i class='bx bx-pause'></i>Pause" : "<i class='bx bx-play'></i>Start");
    $("#focusRounds").text(focusState.rounds);
    syncDashboard();
  }

  function completeFocusRound() {
    focusState.rounds += 1;
    focusState.seconds = 5 * 60;
    focusState.running = false;
    window.clearInterval(focusState.interval);
    $("#timerMode").text("Jeda pemulihan");
    $("#focusSignal").text("Siklus fokus selesai. Ambil jeda tanpa feed: peregangan, minum air, atau lihat objek jauh.");
    state.points += 60;
    state.badges.add("Deep Work");
    renderTimer();
    showToast("Focus Lab selesai. +60 XP dan lencana Deep Work terbuka.");
  }

  function initTimer() {
    if (!$("#focus-lab").length) return;
    renderTimer();

    $("#timerStart").on("click", function () {
      if (focusState.running) {
        focusState.running = false;
        window.clearInterval(focusState.interval);
        $("#focusSignal").text("Timer dijeda. Lanjutkan saat siap kembali fokus.");
        renderTimer();
        return;
      }

      const task = $("#focusTask").val().trim();
      focusState.running = true;
      $("#timerMode").text("Sesi fokus");
      $("#focusSignal").text(task ? `Fokus pada: ${task}` : "Sesi fokus dimulai. Jauhkan HP dan kerjakan satu tugas saja.");
      focusState.interval = window.setInterval(() => {
        focusState.seconds -= 1;
        if (focusState.seconds <= 0) {
          completeFocusRound();
          return;
        }
        renderTimer();
      }, 1000);
      renderTimer();
    });

    $("#timerReset").on("click", function () {
      focusState.seconds = 25 * 60;
      focusState.running = false;
      window.clearInterval(focusState.interval);
      $("#timerMode").text("Sesi fokus");
      $("#focusSignal").text("Timer direset. Siapkan satu tugas spesifik sebelum mulai.");
      renderTimer();
    });

    $("#finishFocus").on("click", completeFocusRound);
  }

  function initConverter() {
    if (!$("#focus-lab").length) return;

    const missionTemplates = {
      desain: "buat poster carousel 3 slide berisi satu tips belajar yang kamu temukan",
      "public speaking": "rekam video 30 detik menjelaskan satu konsep dengan bahasa sendiri",
      coding: "cari satu tutorial pendek, lalu tulis ulang langkahnya menjadi catatan mini",
      "bahasa Inggris": "pilih satu video pendek berbahasa Inggris dan tulis 5 kosakata baru"
    };

    $("#convertHabit").on("click", function () {
      const app = $("#appChoice").val();
      const skill = $("#skillChoice").val();
      const mission = missionTemplates[skill] || "buat satu karya kecil dari konten yang kamu tonton";
      $("#converterOutput").text(`Misi dari ${app}: selama 20 menit, cari konten ${skill} yang bermanfaat, lalu ${mission}. Simpan hasilnya sebagai bukti e-Portfolio.`);
      state.points += 25;
      state.badges.add("Social to Skill");
      syncDashboard();
      showToast("Misi Social to Skill dibuat. +25 XP.");
    });
  }

  function initCountUp() {
    const counters = document.querySelectorAll("[data-count-to]");

    if (!("IntersectionObserver" in window)) {
      counters.forEach((counter) => {
        counter.textContent = counter.dataset.countTo;
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || entry.target.dataset.done) {
            return;
          }

          const target = entry.target;
          const end = Number(target.dataset.countTo);
          const start = performance.now();
          target.dataset.done = "true";

          function tick(now) {
            const progress = Math.min(1, (now - start) / 1100);
            target.textContent = Math.round(end * progress);
            if (progress < 1) {
              requestAnimationFrame(tick);
            }
          }

          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.4 }
    );

    counters.forEach((counter) => observer.observe(counter));
  }

  function initLibraries() {
    if (window.AOS) {
      AOS.init({
        duration: 760,
        easing: "ease-out-cubic",
        once: true,
        offset: 80
      });
    }

    if (window.Typed && $("#typedWords").length) {
      new Typed("#typedWords", {
        strings: ["quest seru", "game refleksi", "story interaktif", "skill masa depan"],
        typeSpeed: 54,
        backSpeed: 28,
        backDelay: 1350,
        loop: true
      });
    }

    if (window.Swiper && $(".story-swiper").length) {
      storySwiper = new Swiper(".story-swiper", {
        loop: true,
        speed: 700,
        autoplay: {
          delay: 4200,
          disableOnInteraction: false
        },
        pagination: {
          el: ".swiper-pagination",
          clickable: true
        },
        navigation: {
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev"
        }
      });
    }

    if ($.fn.owlCarousel) {
      $(".mentor-carousel").owlCarousel({
        loop: true,
        margin: 18,
        dots: true,
        autoplay: true,
        autoplayTimeout: 4200,
        smartSpeed: 650,
        responsive: {
          0: { items: 1 },
          760: { items: 2 },
          1120: { items: 3 }
        }
      });
    }

    if (window.Fancybox) {
      Fancybox.bind("[data-fancybox]", {
        animated: true,
        dragToClose: true
      });
    }
  }

  function initNavigation() {
    const $header = $("#site-header");
    const $mobileMenu = $("#mobile-menu");

    function handleScroll() {
      $header.toggleClass("is-scrolled", window.scrollY > 18);
    }

    handleScroll();
    $(window).on("scroll", handleScroll);

    $("#menu-toggle").on("click", function () {
      $mobileMenu.stop(true, true).slideToggle(180);
      $(this).find("i").toggleClass("bx-menu bx-x");
    });

    $("#mobile-menu a").on("click", function () {
      $mobileMenu.slideUp(160);
      $("#menu-toggle i").removeClass("bx-x").addClass("bx-menu");
    });
  }

  class InteractiveStory {
    constructor(containerId, storyData) {
      this.container = document.getElementById(containerId);
      this.narrativeArea = document.getElementById('narrative-area');
      this.choicesArea = document.getElementById('choices-area');
      this.rewardArea = document.getElementById('reward-area');
      this.glow = document.getElementById('ambient-glow');
      this.storyData = storyData;
      this.isStarted = false;
    }

    init() {
      if (!this.container) return;
      const startBtn = document.getElementById('startInteractiveBtn');
      if (startBtn) {
        startBtn.addEventListener('click', () => {
          if (this.isStarted) return;
          this.isStarted = true;
          startBtn.style.display = 'none';
          document.getElementById('narrative-placeholder').style.display = 'none';
          this.renderNarrative();
        });
      }
    }

    async renderNarrative() {
      for (let i = 0; i < this.storyData.narrative.length; i++) {
        const p = document.createElement('p');
        p.className = "opacity-0 translate-y-4 transition-all duration-700 ease-out";
        p.innerHTML = this.storyData.narrative[i];
        this.narrativeArea.appendChild(p);

        await new Promise(r => setTimeout(r, 100));
        p.classList.remove('opacity-0', 'translate-y-4');
        
        await new Promise(r => setTimeout(r, 1200)); 
      }

      if (this.glow) {
        this.glow.classList.replace('from-indigo-500/20', 'from-amber-500/20');
        this.glow.classList.replace('to-purple-600/20', 'to-red-600/20');
      }

      this.renderChoices();
    }

    renderChoices() {
      this.choicesArea.classList.remove('hidden');
      this.storyData.choices.forEach((choice, index) => {
        const btn = document.createElement('button');
        btn.className = `choice-btn-organic animate-fade-up`;
        btn.style.animationDelay = `${index * 150}ms`;
        btn.innerHTML = `<div class="h-10 w-10 bg-white/10 rounded-xl flex items-center justify-center font-black text-neon">${String.fromCharCode(65 + index)}</div> <span class="font-bold text-slate-300 group-hover:text-white transition-colors">${choice.text}</span>`;
        
        btn.addEventListener('click', () => this.handleChoice(choice));
        this.choicesArea.appendChild(btn);
      });
    }

    handleChoice(selectedChoice) {
      this.choicesArea.innerHTML = '';
      this.choicesArea.classList.add('hidden');

      this.rewardArea.classList.remove('hidden');
      this.rewardArea.innerHTML = `
        <h4 class="font-bold text-white mb-2">Konsekuensi Keputusanmu:</h4>
        <p class="text-sm text-slate-300 leading-relaxed">${selectedChoice.consequence}</p>
        
        <div class="mt-4 rounded-lg bg-cyan-900/30 p-3 border border-cyan-500/30">
          <p class="text-xs font-bold text-cyan-400 uppercase tracking-widest mb-1">Pesan Edukasi (The Takeaway)</p>
          <p class="text-sm text-cyan-50 italic">"${selectedChoice.takeaway}"</p>
        </div>
        
        <div class="mt-5 flex items-center justify-between border-t border-indigo-500/30 pt-4">
          <div class="flex items-center gap-2">
            <div class="flex h-8 w-8 items-center justify-center rounded-full ${selectedChoice.xp > 0 ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}">
              <i class='bx ${selectedChoice.xp > 0 ? 'bx-check' : 'bx-x'} text-xl'></i>
            </div>
            <span class="font-bold ${selectedChoice.xp > 0 ? 'text-green-400' : 'text-red-400'}">${selectedChoice.xp > 0 ? '+' : ''}${selectedChoice.xp} XP</span>
          </div>
          ${selectedChoice.badge ? `<span class="inline-flex items-center gap-1 rounded-full bg-cyan-500/20 px-3 py-1 text-xs font-bold text-cyan-300 ring-1 ring-cyan-500/50 animate-pulse"><i class='bx bx-lock-open-alt'></i> ${selectedChoice.badge} Unlocked!</span>` : ''}
        </div>
      `;

      state.points += selectedChoice.xp;
      if (selectedChoice.badge) {
        state.badges.add(selectedChoice.badge);
      }
      syncDashboard();
      if (typeof showToast === 'function') {
         showToast(selectedChoice.xp > 0 ? "Pilihan Bijak! XP ditambahkan." : "Pilihan Berisiko! XP dikurangi.");
      }
    }
  }

  function initInteractiveStory() {
    if (!document.getElementById('story-container')) return;
    const storyRaka = {
      narrative: [
        "<strong class='text-cyan-400 font-display'>KARAKTER UTAMA:</strong><br>Raka (22 tahun), mahasiswa tingkat akhir yang sedang pusing revisi skripsi sambil kerja paruh waktu sebagai desainer grafis. Dilema utamanya: Ia butuh uang cepat untuk membayar tunggakan kos yang jatuh tempo lusa.",
        "<strong class='text-purple-400 font-display'>SKENARIO KONFLIK (THE HOOK):</strong><br>Notifikasi ponsel menyala pukul 23:45. Sebuah email dari agensi masuk menawarkan <strong>Rp 5.000.000</strong> hanya untuk satu kali postingan IG Story di akun Raka yang lumayan besar.",
        "Brief-nya mudah: <em>'Promosikan aplikasi DanaKuliah sebagai solusi cepat bayar UKT'</em>.",
        "Namun, saat Raka iseng menelusuri nama aplikasi tersebut di forum, ia menemukan banyak mahasiswa yang mengeluh terjebak utang pinjol berbunga gila-gilaan dan data pribadinya disebar ke kontak mereka. Di sisi lain, uang 5 juta itu sangat menggiurkan untuk menyelesaikan masalah Raka malam ini juga..."
      ],
      choices: [
        {
          text: "<strong>(Tindakan Impulsif)</strong> Terima tawaran tanpa pikir panjang. Toh yang penting dapat uang cepat, tanggung jawab risiko ada di audiens.",
          consequence: "<strong>Konsekuensi Pendek:</strong> Kamu mendapat uangnya dan kos aman hari ini. <br><strong>Konsekuensi Panjang:</strong> Sebulan kemudian, puluhan teman kampusmu mulai diteror debt collector karena menginstal aplikasi dari link milikmu. Reputasimu hancur total, dan akunmu di-report massal hingga di-banned.",
          takeaway: "Jejak digital dan pengaruh (influence) yang kamu miliki adalah tanggung jawab. Keputusan impulsif demi uang cepat di era digital seringkali dibayar dengan hancurnya reputasi seumur hidup.",
          xp: -50,
          badge: null
        },
        {
          text: "<strong>(Tindakan Setengah Benar)</strong> Tolak halus tawaran tersebut, lalu diam saja dan lupakan.",
          consequence: "<strong>Konsekuensi:</strong> Kamu aman secara pribadi. Namun keesokan harinya, kamu melihat teman sesama kreator mempromosikan aplikasi pinjol yang sama. Kamu selamat, tapi membiarkan orang lain jatuh ke lubang yang sama karena ketidakpedulianmu.",
          takeaway: "Menghindari masalah adalah langkah awal, tetapi literasi digital yang baik juga menuntut kita untuk saling melindungi dan mengingatkan sesama pengguna di ekosistem siber.",
          xp: 20,
          badge: null
        },
        {
          text: "<strong>(Tindakan Paling Bijak)</strong> Tolak tegas, screenshot tawaran (sensor nama agensi), dan buat utas edukasi anonim tentang bahaya aplikasi ini.",
          consequence: "<strong>Konsekuensi:</strong> Uang 5 juta melayang, dan kamu harus meminjam uang teman untuk bayar kos. Namun, utas edukasimu viral menyelamatkan ribuan mahasiswa baru dari jeratan pinjol ilegal. Integritasmu dilirik oleh NGO Literasi Digital yang akhirnya menawarimu pekerjaan tetap.",
          takeaway: "Berani bersuara melawan disinformasi dan praktik manipulatif siber tidak hanya melindungi komunitas, tetapi juga membangun kredibilitas E-Portofolio dan karakter aslimu.",
          xp: 100,
          badge: "Ethics Defender"
        }
      ]
    };

    const storyComponent = new InteractiveStory('story-container', storyRaka);
    storyComponent.init();
  }

  $(function () {
    try {
      initNavigation();
      initLibraries();
      initGamification();
      initStoryChoices();
      initAvatar();
      initTimer();
      initConverter();
      initCountUp();
      initInteractiveStory();
      syncDashboard();
    } catch (err) {
      console.warn("Init error:", err);
    } finally {
      window.setTimeout(() => {
        $("#page-loader").addClass("is-hidden");
      }, 450);
    }

    window.setTimeout(() => {
      $("#page-loader").addClass("is-hidden");
    }, 1500); // Fail-safe
  });
})(jQuery);
