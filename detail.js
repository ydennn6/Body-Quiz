/* ============================================================
   DETAIL.JS: penjelasan rinci per poin + model 3D interaktif
   Kunci angka = nomor bab dimulai dari 0 (0..6).
   ============================================================ */
const DETAIL = {
  3: [
    { focus: ["belakang", "femur"],
      p: ["Rangka adalah kerangka hidup tubuh. Tulang belakang yang tersusun dari 33 ruas membentuk sumbu tegak, sedangkan tulang panggul dan tulang kaki menyalurkan berat badan ke tanah. Tanpa rangka, tubuh akan runtuh seperti tenda tanpa tiang.",
          "Bentuk tubuh juga ditentukan rangka: panjang tulang paha dan lengan menentukan tinggi badan, dan bentuk tengkorak menentukan bentuk wajah. Tulang panjang seperti femur berongga di tengah sehingga kuat tetapi tidak terlalu berat."],
      f: ["Orang dewasa memiliki sekitar 206 tulang; bayi lahir memiliki ±270 tulang yang sebagian menyatu seiring pertumbuhan.", "Femur (tulang paha) adalah tulang terpanjang dan terkuat pada tubuh manusia."] },
    { focus: ["tengkorak", "rusuk"],
      p: ["Organ yang lunak dan vital dibungkus tulang yang keras. Tengkorak melindungi otak, rusuk dan tulang dada membentuk sangkar pelindung jantung dan paru-paru, dan ruas tulang belakang membentuk terowongan bagi sumsum tulang belakang.",
          "Rusuk tidak sepenuhnya kaku. Sambungannya dengan tulang rawan membuat rongga dada dapat mengembang dan mengempis saat kita bernapas."],
      f: ["Manusia memiliki 12 pasang tulang rusuk.", "Tengkorak tersusun dari banyak tulang pipih yang dihubungkan garis sambungan (sutura)."] },
    { focus: ["panggul", "femur"],
      p: ["Otot melekat pada tulang melalui tendon. Saat otot berkontraksi, tulang berperan sebagai tuas sehingga tarikan kecil dapat menghasilkan gerakan yang besar.",
          "Di bagian dalam tulang tertentu, seperti tulang panggul, tulang dada, dan ujung tulang paha, terdapat sumsum tulang merah yang membuat sel darah merah, sel darah putih, dan keping darah. Tulang juga menyimpan kalsium dan fosfor sebagai cadangan mineral tubuh."],
      f: ["Sumsum tulang kuning menyimpan lemak, sedangkan sumsum tulang merah menghasilkan sel darah.", "Tulang terus diperbarui (remodeling), itulah sebabnya tulang patah bisa menyambung kembali."] },
    { focus: ["belakang", "rusuk", "femur"],
      p: ["Kelainan pada tulang umumnya dibagi menjadi tiga kelompok: kelainan bentuk atau lengkung tulang belakang (kifosis, lordosis, skoliosis), gangguan kepadatan dan mineralisasi tulang (osteoporosis dan rakitis), serta cedera fisik pada struktur tulang (fraktur/patah tulang).",
          "Sebagian besar gangguan tersebut dapat dicegah dengan menjaga postur tubuh tetap tegak saat duduk atau mengangkat beban, berolahraga teratur, serta mencukupi kebutuhan kalsium, fosfor, dan vitamin D."],
      f: ["Membiasakan duduk tegak dan membawa tas di kedua bahu membantu mencegah kifosis, lordosis, dan skoliosis.", "Asupan kalsium, vitamin D, serta sinar matahari pagi penting untuk menjaga kekuatan dan kepadatan tulang."],
      itemsTitle: "Jenis-jenis kelainan dan gangguan pada tulang",
      items: [
        {
          title: "Kifosis (Tulang belakang membungkuk ke belakang)",
          desc: "Kelainan lengkung tulang belakang bagian punggung atas yang melengkung berlebihan ke belakang sehingga tubuh tampak membungkuk. Kifosis sering dipicu oleh kebiasaan duduk membungkuk dalam waktu lama, melemahnya otot punggung, atau pengeroposan tulang.",
          img: ["Kyphosis.png", "Vertebral_column_disorders_-_Normal_Scoliosis_Lordosis_Kyphosis_--_Smart-Servier.jpg"],
          cap: "Ilustrasi kelainan tulang belakang kifosis"
        },
        {
          title: "Lordosis (Tulang pinggang melengkung ke depan)",
          desc: "Kelainan tulang belakang pada daerah pinggang (lumbar) yang melengkung terlalu jauh ke depan sehingga bagian perut tampak terdorong maju dan bokong lebih menonjol. Kondisi ini dapat disebabkan oleh postur duduk yang salah, kelebihan berat badan, atau melemahnya otot perut.",
          img: ["Lordosis.png", "Vertebral_column_disorders_-_Normal_Scoliosis_Lordosis_Kyphosis_--_Smart-Servier.jpg"],
          cap: "Ilustrasi kelainan tulang belakang lordosis"
        },
        {
          title: "Skoliosis (Tulang belakang melengkung ke samping)",
          desc: "Kelainan lengkung tulang belakang yang miring atau melengkung ke sisi kiri maupun kanan membentuk huruf S atau C. Jika tidak ditangani, posisi bahu dan pinggul bisa tampak tidak sejajar akibat sering membawa beban berat hanya di satu sisi bahu atau posisi duduk miring.",
          img: ["Blausen_0785_Scoliosis_01.png", "Vertebral_column_disorders_-_Normal_Scoliosis_Lordosis_Kyphosis_--_Smart-Servier.jpg"],
          cap: "Ilustrasi kelainan tulang belakang skoliosis"
        },
        {
          title: "Osteoporosis (Pengeroposan tulang)",
          desc: "Gangguan penurunan kepadatan massa tulang sehingga rongga di dalam tulang membesar, tulang menjadi rapuh, dan mudah patah meskipun hanya terkena benturan ringan. Osteoporosis berkaitan erat dengan kurangnya kalsium, vitamin D, aktivitas fisik, serta faktor usia.",
          img: ["Blausen_0686_Osteoporosis_01.png"],
          cap: "Perbandingan struktur tulang normal dan tulang osteoporosis"
        },
        {
          title: "Rakitis (Pelunakan tulang akibat kurang vitamin D)",
          desc: "Kelainan pertumbuhan tulang pada masa anak-anak akibat kekurangan vitamin D, kalsium, atau fosfor. Karena tulang menjadi lunak dan kurang kuat menopang berat badan, tulang kaki dapat melengkung membentuk huruf O atau X.",
          img: ["Child_with_rickets.svg", "XrayRicketsLegssmall.jpg"],
          cap: "Ilustrasi pembengkokan tulang kaki akibat rakitis"
        },
        {
          title: "Fraktur (Patah atau retaknya tulang)",
          desc: "Terputusnya keutuhan jaringan tulang (retak atau patah) akibat benturan keras, kecelakaan, atau jatuh. Fraktur dibagi antara lain menjadi fraktur tertutup (tulang patah di dalam tanpa menembus kulit) dan fraktur terbuka (ujung tulang menembus kulit).",
          img: ["Kind_of_fractures_-_Comminuted_--_Smart-Servier.png", "Fracture_repair_--_Smart-Servier.jpg"],
          cap: "Ilustrasi jenis patah tulang (fraktur)"
        }
      ]
    }
  ],
  4: [
    { focus: ["siku"],
      p: ["Sendi engsel hanya mengizinkan gerak pada satu bidang, yaitu menekuk (fleksi) dan meluruskan (ekstensi), persis seperti engsel pintu. Ujung tulang yang satu berbentuk gulungan dan masuk ke lekuk ujung tulang lainnya.",
          "Karena geraknya terbatas, sendi engsel stabil dan kuat menahan beban. Itulah sebabnya siku dan lutut andal untuk mengangkat dan berjalan. Contoh lainnya adalah ruas-ruas jari."],
      f: ["Siku dibentuk oleh pertemuan humerus (lengan atas) dengan radius dan ulna (lengan bawah).", "Lutut adalah sendi engsel terbesar pada tubuh."] },
    { focus: ["bahu"],
      p: ["Pada sendi peluru, kepala tulang berbentuk bola masuk ke mangkuk sendi. Bentuk ini memungkinkan gerak ke segala arah: mengayun, memutar, dan mengangkat. Contohnya bahu dan pangkal paha.",
          "Kebebasan gerak itu ada harganya. Mangkuk sendi bahu dangkal sehingga bahu paling mudah mengalami dislokasi (sendi lepas), sedangkan panggul lebih stabil karena mangkuknya dalam."],
      f: ["Bahu adalah sendi dengan jangkauan gerak terluas.", "Ujung tulang dilapisi tulang rawan dan dilumasi cairan sinovial agar gerak lancar."] },
    { focus: ["leher", "pergelangan"],
      p: ["Pada sendi putar, satu tulang berputar mengelilingi tulang lain sebagai poros. Di leher, tulang atlas (C1) berputar pada tonjolan tulang aksis (C2) sehingga kita dapat menoleh ke kanan dan ke kiri.",
          "Pada sendi geser, dua permukaan tulang yang hampir rata saling meluncur sedikit. Delapan tulang karpal di pergelangan tangan bergeser tipis satu sama lain sehingga pergelangan terasa luwes."],
      f: ["Sendi pelana di pangkal ibu jari bergerak dua arah, sehingga jempol dapat menggenggam.", "Ruas-ruas tulang belakang juga dihubungkan sendi geser."] }
  ],
  5: [
    { focus: ["biseps", "triseps"],
      p: ["Otot hanya bisa menarik, tidak bisa mendorong, sehingga gerak bolak-balik memerlukan pasangan. Saat lengan menekuk (fleksi), biseps di depan lengan berkontraksi memendek dan menarik lengan bawah naik, sedangkan triseps di belakang berelaksasi.",
          "Untuk meluruskan lengan (ekstensi), peran keduanya bertukar: triseps berkontraksi dan biseps berelaksasi. Selain otot antagonis, ada otot sinergis yang bekerja searah, misalnya otot antartulang rusuk saat bernapas."],
      f: ["Biseps memiliki dua kepala otot, triseps memiliki tiga.", "Otot antagonis: satu berkontraksi, pasangannya berelaksasi."] },
    { focus: ["biseps"],
      p: ["Otot rangka berlurik, berinti banyak di tepi sel, bekerja atas kehendak kita, kuat dan cepat tetapi mudah lelah. Otot ini melekat pada tulang, contohnya biseps. Otot polos berbentuk gelendong dengan satu inti di tengah, bekerja tanpa disadari, lambat tetapi tahan lama, dan menyusun dinding lambung, usus, serta pembuluh darah.",
          "Otot jantung berlurik dan bercabang, berinti satu atau dua di tengah, bekerja tanpa disadari, dan berdenyut ritmis seumur hidup tanpa lelah. Sel-selnya terhubung oleh diskus interkalaris agar jantung memompa serentak."],
      f: ["Hanya otot rangka yang dapat kita kendalikan dengan sadar.", "Model di samping menampilkan otot rangka: biseps dan triseps."] },
    { focus: ["tendon"],
      p: ["Tendon adalah jaringan ikat padat berserat kolagen yang menyambung ujung otot ke tulang. Tarikan otot disalurkan lewat tendon ke tulang sehingga tulang bergerak. Ligamen berbeda: ligamen mengikat tulang dengan tulang di sendi.",
          "Tendon sangat kuat tetapi aliran darahnya sedikit, sehingga cedera tendon sembuh lambat. Tendon terbesar adalah tendon Achilles di tumit, sedangkan tendon patela di bawah tempurung lutut adalah tempat uji refleks lutut."],
      f: ["Tendon: otot ke tulang. Ligamen: tulang ke tulang.", "Klik atau arahkan kursor ke tendon pada model untuk melihat letaknya."] }
  ],
  0: [
    { focus: ["frontal", "parietal", "temporal", "oksipital"], p: ["Otak besar (serebrum) terbagi menjadi belahan kiri dan kanan yang dihubungkan korpus kalosum. Permukaannya berlipat-lipat agar korteks, lapisan neuron pengolah informasi, menjadi luas. Empat lobusnya punya tugas berbeda: frontal untuk berpikir dan gerak sadar, parietal untuk perabaan, temporal untuk pendengaran dan ingatan, oksipital untuk penglihatan."], f: ["Belahan otak kiri mengatur tubuh sisi kanan, dan sebaliknya.", "Lipatan pada otak memungkinkan permukaan yang luas muat dalam tengkorak."] },
    { focus: ["serebelum"], p: ["Otak kecil (serebelum) menerima informasi dari otot, sendi, dan telinga dalam, lalu membandingkannya dengan rencana gerak dari otak besar dan menyempurnakannya. Karena itu gerakan seperti bersepeda, menulis, atau menangkap bola menjadi halus. Jika rusak, gerakan menjadi gemetar, goyah, dan tidak tepat sasaran."], f: ["Serebelum tidak memulai gerakan, tetapi menyelaraskannya.", "Terletak di belakang bawah, di bawah lobus oksipital."] },
    { focus: ["batang"], p: ["Batang otak terdiri atas otak tengah, pons, dan medula oblongata. Medula mengatur pernapasan, detak jantung, tekanan darah, serta refleks batuk dan bersin. Seluruh jalur saraf antara otak dan sumsum tulang belakang melewati batang otak."], f: ["Fungsi vital diatur di sini tanpa kita sadari.", "Kerusakan batang otak sangat berbahaya karena mengganggu fungsi vital."] }
  ],
  1: [
    { focus: ["putih"], p: ["Jalur naik (sensorik) membawa informasi dari tubuh ke otak, sedangkan jalur turun (motorik) membawa perintah dari otak ke otot. Serabut saraf ini menyilang di batang otak, sehingga otak kiri mengendalikan tubuh sisi kanan."], f: ["Sumsum tulang belakang berukuran sekitar 45 cm.", "Ia dilindungi ruas tulang belakang dan selaput pelindung."] },
    { focus: ["kelabu", "putih"], p: ["Materi kelabu di tengah berbentuk kupu-kupu dan berisi badan sel saraf: tanduk dorsal menerima impuls sensorik, tanduk ventral mengirim impuls motorik. Materi putih di sekelilingnya tampak putih karena serabutnya diselubungi mielin, yang mempercepat hantaran impuls."], f: ["Di otak, susunannya terbalik: materi kelabu di luar (korteks).", "Mielin bekerja seperti isolasi kabel."] },
    { focus: ["saraf"], p: ["Busur refleks adalah jalur terpendek: reseptor, neuron sensorik, interneuron di sumsum tulang belakang, neuron motorik, lalu efektor. Otak diberi tahu bersamaan, sehingga rasa sakit baru disadari setelah tangan tertarik. Contohnya refleks lutut dan menarik tangan dari benda panas."], f: ["Refleks melindungi tubuh dari bahaya dalam sepersekian detik.", "Refleks lutut diuji dengan mengetuk tendon patela."] }
  ],
  2: [
    { focus: ["sensorik"], p: ["Reseptor di kulit, mata, telinga, lidah, dan hidung mengubah rangsangan menjadi impuls listrik. Saraf sensorik (aferen) membawa impuls itu menuju sumsum tulang belakang atau otak, dan menjadi dasar semua indra kita."], f: ["Pada serabut bermielin, impuls dapat melaju hingga ±120 m/detik.", "Sensorik = masuk ke pusat."] },
    { focus: ["motorik"], p: ["Saraf motorik (eferen) membawa perintah dari pusat saraf ke efektor. Di ujungnya, pada sambungan dengan otot, dilepaskan zat kimia yang memicu otot berkontraksi. Saraf motorik somatik mengatur gerak sadar, sedangkan saraf otonom mengatur organ dalam secara tidak sadar."], f: ["Motorik = keluar dari pusat.", "Gerak sadar diatur saraf somatik, gerak organ dalam oleh saraf otonom."] },
    { focus: ["tepi"], p: ["Manusia memiliki 12 pasang saraf kranial yang keluar dari otak, terutama melayani kepala dan leher, serta 31 pasang saraf spinal yang keluar dari sumsum tulang belakang: 8 leher, 12 dada, 5 pinggang, 5 kelangkang, dan 1 tulang ekor. Saraf spinal bersifat campuran, membawa serabut sensorik sekaligus motorik."], f: ["Total 12 + 31 = 43 pasang saraf.", "Saraf tepi menyebar hingga ujung jari kaki."] }
  ],
  6: [
    { focus: ["otak", "sumsum", "saraf", "otot"], p: ["Gerak sadar dimulai dari rangsangan yang ditangkap reseptor, dibawa saraf sensorik ke otak, diolah dan diputuskan, lalu perintah dikirim lewat saraf motorik ke otot. Karena melibatkan korteks, gerakan dapat direncanakan, ditunda, atau dikoreksi, tetapi memerlukan waktu sekitar 250 milidetik."], f: ["Contoh: membaca soal lalu menulis jawaban.", "Coba ukur dirimu di halaman Lab."] },
    { focus: ["sumsum", "saraf", "otot"], p: ["Pada gerak refleks, impuls dari saraf sensorik langsung diolah interneuron di sumsum tulang belakang dan dikembalikan lewat saraf motorik tanpa menunggu otak. Jalurnya pendek sehingga responsnya sangat cepat. Otak baru mengetahuinya sesudahnya, itulah sebabnya kita menarik tangan lebih dulu baru merasa panas."], f: ["Refleks tidak perlu dipikirkan dan sulit ditahan.", "Contoh: berkedip, bersin, refleks lutut."] },
    { focus: ["tulang", "sendi", "otot"], p: ["Setelah perintah saraf sampai, otot menarik tulang. Tulang berperan sebagai batang tuas, sendi sebagai titik tumpu, dan otot sebagai pemberi gaya. Pada lengan, siku adalah titik tumpu, biseps memberi gaya, dan beban ada di telapak tangan. Tanpa perintah saraf, rantai ini tidak pernah dimulai."], f: ["Tarikan kecil dekat sendi menghasilkan gerak besar di ujung tulang.", "Cedera saraf motorik membuat otot utuh tetapi tidak bergerak."] }
  ]
};

// Metadata bagian tiap model 3D [id, nama, deskripsi]
const MODEL = {
  0: [
    ["frontal", "Lobus frontal", "Berpikir, merencanakan, mengambil keputusan, dan memulai gerak sadar."],
    ["parietal", "Lobus parietal", "Mengolah perabaan, tekanan, suhu, serta orientasi ruang."],
    ["temporal", "Lobus temporal", "Mengolah pendengaran, bahasa, dan penyimpanan ingatan."],
    ["oksipital", "Lobus oksipital", "Pusat pengolahan sinyal visual dari mata."],
    ["serebelum", "Otak kecil", "Menjaga keseimbangan, postur, dan menghaluskan koordinasi gerak."],
    ["batang", "Batang otak", "Mengatur pernapasan & detak jantung; menghubungkan otak dengan sumsum."]
  ],
  1: [
    ["batang", "Batang otak", "Ujung atas penghubung otak menuju sumsum tulang belakang."],
    ["ruas", "Ruas tulang belakang", "Melindungi sumsum tulang belakang seperti sangkar pipa bertulang."],
    ["putih", "Materi putih", "Lapisan luar berisi serabut saraf bermielin pembawa impuls naik & turun."],
    ["kelabu", "Materi kelabu", "Inti berbentuk kupu-kupu berisi badan sel saraf; pusat pengolahan refleks."],
    ["saraf", "Saraf spinal", "Akar dorsal & ventral keluar berpasangan membawa sinyal sensorik dan motorik."]
  ],
  2: [
    ["otak", "Otak", "Pusat saraf yang mengolah informasi dari seluruh tubuh."],
    ["sumsum", "Sumsum tulang belakang", "Jalur penghubung utama antara otak dan saraf tepi."],
    ["sensorik", "Saraf sensorik", "Membawa impuls dari reseptor kulit dan indra masuk ke pusat saraf."],
    ["motorik", "Saraf motorik", "Membawa perintah keluar dari pusat saraf menuju otot atau kelenjar."],
    ["tepi", "Saraf tepi (anggota gerak)", "Pleksus lengan dan saraf tungkai yang menjangkau hingga ujung jari."]
  ],
  3: [
    ["tengkorak", "Tengkorak", "Melindungi otak, bola mata, dan organ pendengaran."],
    ["belakang", "Tulang belakang", "33 ruas tulang membentuk sumbu tegak dan melindungi sumsum tulang belakang."],
    ["rusuk", "Tulang rusuk dan dada", "12 pasang rusuk dan sternum melindungi jantung serta paru-paru."],
    ["panggul", "Tulang panggul", "Menopang berat tubuh bagian atas dan menghubungkan tulang belakang ke kaki."],
    ["femur", "Femur (tulang paha)", "Tulang terpanjang dan terkuat; ujungnya mengandung sumsum merah pembuat sel darah."]
  ],
  4: [
    ["kepala", "Kepala", "Tengkorak bertumpu pada ruas tulang leher teratas (atlas)."],
    ["leher", "Sendi putar (leher)", "Atlas (C1) berputar mengelilingi aksis (C2) sehingga kepala dapat menoleh."],
    ["bahu", "Sendi peluru (bahu)", "Kepala humerus berbentuk bola masuk ke mangkuk belikat untuk gerak ke segala arah."],
    ["humerus", "Tulang lengan atas", "Humerus menghubungkan sendi bahu dengan sendi siku."],
    ["siku", "Sendi engsel (siku)", "Mengizinkan gerak menekuk dan meluruskan satu arah seperti engsel pintu."],
    ["lengan", "Tulang lengan bawah", "Radius dan ulna sejajar yang bertemu humerus di siku."],
    ["pergelangan", "Sendi geser (pergelangan)", "Delapan tulang karpal saling meluncur tipis agar pergelangan luwes."]
  ],
  5: [
    ["humerus", "Tulang lengan atas", "Menjadi batang tuas dan tempat pangkal otot biseps dan triseps."],
    ["lengan", "Tulang lengan bawah", "Radius dan ulna yang ditarik naik saat biseps berkontraksi."],
    ["biseps", "Otot biseps (depan)", "Berkontraksi (memendek dan menebal) saat lengan menekuk."],
    ["triseps", "Otot triseps (belakang)", "Berelaksasi saat lengan menekuk, dan berkontraksi untuk meluruskan lengan."],
    ["tendon", "Tendon", "Jaringan ikat padat yang menyalurkan tarikan otot ke tulang."]
  ],
  6: [
    ["otak", "Otak", "Mengolah rangsangan dan memutuskan gerak sadar."],
    ["sumsum", "Sumsum tulang belakang", "Jalur penghantar impuls dan pusat gerak refleks."],
    ["saraf", "Saraf motorik", "Menyalurkan impuls perintah dari sumsum ke serabut otot."],
    ["otot", "Otot", "Berkontraksi menarik tulang setelah menerima perintah saraf."],
    ["tulang", "Tulang", "Berperan sebagai batang tuas pengungkit gerakan."],
    ["sendi", "Sendi", "Titik tumpu (poros) tempat tulang berputar saat ditarik otot."]
  ]
};

let stopViewer = () => {};
function loadThree(cb) {
  if (window.THREE) return cb();
  const s = document.createElement("script");
  s.src = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
  s.onload = () => cb();
  s.onerror = () => cb(1);
  document.head.appendChild(s);
}

/* ============================================================
   TEKSTUR PROSEDURAL & GEOMETRI ORGANIK ANATOMI
   ============================================================ */
const TEX_CACHE = {};
function getTex(kind) {
  if (TEX_CACHE[kind]) return TEX_CACHE[kind];
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const ctx = c.getContext("2d");

  if (kind === "gyri") {
    ctx.fillStyle = "#888";
    ctx.fillRect(0, 0, 256, 256);
    ctx.lineCap = "round";
    for (let i = 0; i < 65; i++) {
      const x = ((i * 73) % 256), y = ((i * 137) % 256);
      ctx.strokeStyle = i % 2 ? "rgba(255,255,255,0.45)" : "rgba(24,24,24,0.58)";
      ctx.lineWidth = 5 + (i % 5);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.bezierCurveTo(
        (x + 40 + (i % 20)) % 256, (y - 30 + (i % 35)) % 256,
        (x - 30 + (i % 25)) % 256, (y + 45) % 256,
        (x + 55) % 256, (y + 20) % 256
      );
      ctx.stroke();
    }
  } else if (kind === "folia") {
    ctx.fillStyle = "#808080";
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 7) {
      ctx.fillStyle = (y / 7) % 2 ? "#bcbcbc" : "#4a4a4a";
      ctx.fillRect(0, y, 256, 3);
    }
  } else if (kind === "muscle") {
    ctx.fillStyle = "#888888";
    ctx.fillRect(0, 0, 256, 256);
    for (let x = 0; x < 256; x += 6) {
      ctx.fillStyle = (x / 6) % 2 ? "rgba(255,255,255,0.28)" : "rgba(35,10,10,0.34)";
      ctx.fillRect(x, 0, 2, 256);
    }
    ctx.strokeStyle = "rgba(255,235,230,0.22)";
    ctx.lineWidth = 1.5;
    for (let y = 0; y < 256; y += 24) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(256, y + 12); ctx.stroke();
    }
  } else if (kind === "bone") {
    ctx.fillStyle = "#969696";
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 420; i++) {
      const x = (i * 53) % 256, y = (i * 97) % 256;
      ctx.fillStyle = i % 2 ? "rgba(255,255,255,0.12)" : "rgba(80,70,55,0.12)";
      ctx.fillRect(x, y, 3 + (i % 4), 2);
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  TEX_CACHE[kind] = tex;
  return tex;
}

function sculptGeo(geo, fn) {
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    fn(v);
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

function makeBoneGeo(len, rShaft, rTop, rBot) {
  const h = len / 2;
  const pts = [
    new THREE.Vector2(0.001, -h),
    new THREE.Vector2(rBot * 0.92, -h + len * 0.05),
    new THREE.Vector2(rBot, -h + len * 0.11),
    new THREE.Vector2(rShaft * 1.15, -h + len * 0.22),
    new THREE.Vector2(rShaft, 0),
    new THREE.Vector2(rShaft * 1.12, h - len * 0.22),
    new THREE.Vector2(rTop, h - len * 0.11),
    new THREE.Vector2(rTop * 0.88, h - len * 0.04),
    new THREE.Vector2(0.001, h)
  ];
  return new THREE.LatheGeometry(pts, 24);
}

function makeTube(pts, radius, segs = 28, radSegs = 12, closed = false) {
  const curve = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)));
  return { geo: new THREE.TubeGeometry(curve, segs, radius, radSegs, closed), curve };
}

function createSceneHelpers(rootGroup, metaList) {
  const partMap = new Map();
  const metaById = new Map(metaList.map(m => [m[0], { id: m[0], n: m[1], d: m[2] }]));
  const meshes = [];
  const matById = new Map();

  const getMat = (id, opts) => {
    const key = id + "|" + JSON.stringify(opts);
    if (matById.has(key)) return matById.get(key);
    const mat = new THREE.MeshStandardMaterial({
      color: opts.color ?? 0xe8dfc8,
      roughness: opts.roughness ?? 0.48,
      metalness: opts.metalness ?? 0.05,
      transparent: !!opts.transparent,
      opacity: opts.opacity ?? 1,
      depthWrite: opts.depthWrite ?? !opts.transparent,
      bumpMap: opts.bump ? getTex(opts.bump) : null,
      bumpScale: opts.bumpScale ?? 0.025,
      side: opts.double ? THREE.DoubleSide : THREE.FrontSide
    });
    matById.set(key, mat);
    return mat;
  };

  const addMesh = (id, geo, opts = {}, transform = null) => {
    const mat = getMat(id, opts);
    const mesh = new THREE.Mesh(geo, mat);
    if (transform) {
      if (transform.pos) mesh.position.set(...transform.pos);
      if (transform.rot) mesh.rotation.set(...transform.rot);
      if (transform.scale) mesh.scale.set(...transform.scale);
    }
    if (opts.order !== undefined) mesh.renderOrder = opts.order;
    if (id) {
      mesh.userData = metaById.get(id) || { id, n: id, d: "" };
      meshes.push(mesh);
      if (!partMap.has(id)) partMap.set(id, []);
      partMap.get(id).push(mat);
    }
    (opts.parent || rootGroup).add(mesh);
    return mesh;
  };

  return { addMesh, meshes, partMap };
}

/* ============================================================
   BUILDER MODEL 3D UNTUK TIAP BAB (0..6)
   ============================================================ */
function buildMiniBrain(H, parent, ids, scale = 1, pos = [0, 0, 0]) {
  const grp = new THREE.Group();
  grp.position.set(...pos);
  grp.scale.setScalar(scale);
  parent.add(grp);

  [-1, 1].forEach(sx => {
    const hemiGeo = sculptGeo(new THREE.SphereGeometry(0.42, 28, 22), v => {
      if (v.x * sx < 0) v.x *= 0.14;
      v.z *= 1.24;
      v.y *= 0.88;
      const g = Math.sin(v.x * 16 + v.y * 12) * Math.cos(v.z * 14) * 0.018;
      v.addScaledVector(v.clone().normalize(), g);
    });
    H.addMesh(ids.brain, hemiGeo, { color: 0xe6a19c, roughness: 0.52, bump: "gyri", bumpScale: 0.02, parent: grp }, { pos: [sx * 0.04, 0, 0] });

    const cereGeo = sculptGeo(new THREE.SphereGeometry(0.18, 20, 14), v => {
      v.z *= 0.9; v.y *= 0.72;
    });
    H.addMesh(ids.cerebellum || ids.brain, cereGeo, { color: 0xb595d8, roughness: 0.56, bump: "folia", bumpScale: 0.02, parent: grp }, { pos: [sx * 0.14, -0.26, -0.25] });
  });
  return grp;
}

const BUILDERS = {
  // Bab 0: Otak (2 belahan berlipat gyri/sulci, 4 lobus + serebelum + batang otak)
  0(H, g) {
    const lobes = [
      ["frontal", 0xe89c94, [0.58, 0.54, 0.76], [0.06, 0.16, 0.54], (v, sx) => {
        if (v.x * sx < 0) v.x *= 0.18;
        if (v.z > 0.25) { v.x *= 0.84; v.y *= 0.86; }
      }],
      ["parietal", 0xe5be73, [0.56, 0.52, 0.68], [0.06, 0.44, -0.18], (v, sx) => {
        if (v.x * sx < 0) v.x *= 0.18;
        if (v.y < -0.1) v.y *= 0.65;
      }],
      ["temporal", 0x7db2dd, [0.38, 0.34, 0.74], [0.46, -0.18, 0.08], (v, sx) => {
        v.y -= Math.sin(v.z * 1.4) * 0.08;
        if (v.x * sx < -0.1) v.x *= 0.4;
      }],
      ["oksipital", 0x95cc91, [0.46, 0.42, 0.52], [0.07, 0.05, -0.78], (v, sx) => {
        if (v.x * sx < 0) v.x *= 0.22;
        if (v.z < -0.2) { v.x *= 0.8; v.y *= 0.84; }
      }]
    ];

    lobes.forEach(([id, color, sc, pos, fn]) => {
      [-1, 1].forEach(sx => {
        const geo = sculptGeo(new THREE.SphereGeometry(1, 34, 24), v => {
          v.x *= sc[0]; v.y *= sc[1]; v.z *= sc[2];
          fn(v, sx);
          const gyri = Math.sin(v.x * 13 + v.z * 11) * Math.cos(v.y * 13 - v.z * 9) * 0.026;
          v.addScaledVector(v.clone().normalize(), gyri);
        });
        H.addMesh(id, geo, { color, roughness: 0.5, bump: "gyri", bumpScale: 0.032 }, { pos: [pos[0] * sx, pos[1], pos[2]] });
      });
    });

    // Otak kecil (serebelum) dengan lipatan folia horizontal
    [-1, 1].forEach(sx => {
      const cGeo = sculptGeo(new THREE.SphereGeometry(0.38, 28, 20), v => {
        v.x *= 0.95; v.y *= 0.68; v.z *= 0.85;
      });
      H.addMesh("serebelum", cGeo, { color: 0xb290da, roughness: 0.55, bump: "folia", bumpScale: 0.035 }, { pos: [0.3 * sx, -0.46, -0.64] });
    });
    H.addMesh("serebelum", new THREE.SphereGeometry(0.18, 18, 14), { color: 0xa683cf, roughness: 0.55, bump: "folia", bumpScale: 0.03 }, { pos: [0, -0.46, -0.66], scale: [0.7, 0.9, 1.1] });

    // Batang otak (otak tengah, pons membulat, medula oblongata)
    const stemPts = [
      new THREE.Vector2(0.001, -0.58),
      new THREE.Vector2(0.11, -0.55),
      new THREE.Vector2(0.13, -0.18),
      new THREE.Vector2(0.24, 0.08), // Pons
      new THREE.Vector2(0.22, 0.24),
      new THREE.Vector2(0.16, 0.42),
      new THREE.Vector2(0.001, 0.45)
    ];
    H.addMesh("batang", new THREE.LatheGeometry(stemPts, 24), { color: 0xd9d0bd, roughness: 0.46, bump: "bone", bumpScale: 0.01 }, { pos: [0, -0.62, -0.14], rot: [0.22, 0, 0] });
  },

  // Bab 1: Sumsum Tulang Belakang (ruas tulang, materi putih transparan, kupu-kupu kelabu, akar saraf + impuls)
  1(H, g) {
    const pulses = [];

    // Batang otak (pangkal atas)
    const stem = makeBoneGeo(0.65, 0.22, 0.34, 0.23);
    H.addMesh("batang", stem, { color: 0xd9d0bd, roughness: 0.46 }, { pos: [0, 1.85, 0] });

    // Materi putih (kolom luar transparan supaya materi kelabu di dalam terlihat jelas)
    const whiteGeo = new THREE.CylinderGeometry(0.32, 0.32, 3.05, 32);
    whiteGeo.scale(1.18, 1, 0.86);
    H.addMesh("putih", whiteGeo, { color: 0xf4f1ea, roughness: 0.35, transparent: true, opacity: 0.42, depthWrite: false, order: 2 }, { pos: [0, 0.05, 0] });

    // Materi kelabu berbentuk kupu-kupu (ExtrudeGeometry)
    const bf = new THREE.Shape();
    bf.moveTo(0, 0.04);
    bf.bezierCurveTo(0.08, 0.1, 0.14, 0.22, 0.2, 0.21);
    bf.bezierCurveTo(0.25, 0.19, 0.2, 0.06, 0.14, 0.01);
    bf.bezierCurveTo(0.24, -0.04, 0.28, -0.16, 0.21, -0.2);
    bf.bezierCurveTo(0.14, -0.23, 0.08, -0.1, 0, -0.04);
    bf.bezierCurveTo(-0.08, -0.1, -0.14, -0.23, -0.21, -0.2);
    bf.bezierCurveTo(-0.28, -0.16, -0.24, -0.04, -0.14, 0.01);
    bf.bezierCurveTo(-0.2, 0.06, -0.25, 0.19, -0.2, 0.21);
    bf.bezierCurveTo(-0.14, 0.22, -0.08, 0.1, 0, 0.04);

    const grayGeo = new THREE.ExtrudeGeometry(bf, { depth: 3.12, bevelEnabled: false, curveSegments: 16 });
    grayGeo.rotateX(Math.PI / 2);
    H.addMesh("kelabu", grayGeo, { color: 0x767f88, roughness: 0.55, order: 1 }, { pos: [0, 1.61, 0] });

    // Ruas tulang belakang pelindung (transparan/cutaway sehingga sumsum tetap terlihat)
    [-1.05, -0.25, 0.55].forEach(y => {
      // Korpus vertebra di depan
      H.addMesh("ruas", new THREE.CylinderGeometry(0.46, 0.48, 0.34, 24), { color: 0xe6dcc4, roughness: 0.5, bump: "bone", bumpScale: 0.015, transparent: true, opacity: 0.52, depthWrite: false, order: 3 }, { pos: [0, y, 0.34], scale: [1.1, 1, 0.72] });
      // Cincin arkus belakang
      H.addMesh("ruas", new THREE.TorusGeometry(0.44, 0.08, 12, 24, Math.PI * 1.2), { color: 0xe6dcc4, roughness: 0.5, transparent: true, opacity: 0.65, depthWrite: false, order: 3 }, { pos: [0, y, -0.05], rot: [Math.PI / 2, 0, -Math.PI * 0.1] });
      // Prosesus spinosus (duri belakang) & transversus (sayap samping)
      H.addMesh("ruas", new THREE.CylinderGeometry(0.06, 0.09, 0.48, 12), { color: 0xe6dcc4, roughness: 0.5 }, { pos: [0, y - 0.05, -0.62], rot: [Math.PI / 2.3, 0, 0] });
      [-1, 1].forEach(sx => {
        H.addMesh("ruas", new THREE.CylinderGeometry(0.05, 0.07, 0.42, 12), { color: 0xe6dcc4, roughness: 0.5 }, { pos: [sx * 0.64, y, -0.15], rot: [0, 0, sx * Math.PI / 2.2] });
      });
    });

    // Saraf spinal: akar dorsal + ganglion + akar ventral menyatu menjadi saraf spinal
    [-0.65, 0.15, 0.95].forEach((y, idx) => {
      [-1, 1].forEach(sx => {
        const dRoot = makeTube([[sx * 0.18, y, -0.14], [sx * 0.48, y + 0.04, -0.1], [sx * 0.85, y - 0.03, 0]], 0.032, 18);
        const vRoot = makeTube([[sx * 0.18, y, 0.14], [sx * 0.48, y - 0.02, 0.1], [sx * 0.85, y - 0.03, 0]], 0.032, 18);
        const trunk = makeTube([[sx * 0.85, y - 0.03, 0], [sx * 1.25, y - 0.14, 0.05], [sx * 1.55, y - 0.3, 0.12]], 0.042, 16);
        H.addMesh("saraf", dRoot.geo, { color: 0xe6c34a, roughness: 0.4 });
        H.addMesh("saraf", vRoot.geo, { color: 0xe6c34a, roughness: 0.4 });
        H.addMesh("saraf", trunk.geo, { color: 0xe6c34a, roughness: 0.4 });
        // Ganglion akar dorsal
        H.addMesh("saraf", new THREE.SphereGeometry(0.068, 16, 12), { color: 0xdfb436, roughness: 0.4 }, { pos: [sx * 0.58, y + 0.03, -0.07], scale: [1.3, 0.85, 0.85] });
        if (idx === 1 && sx === 1) {
          pulses.push({ curve: dRoot.curve, t: 0, speed: 0.012, color: 0xfff59d });
          pulses.push({ curve: trunk.curve, t: 0.4, speed: 0.012, color: 0xfff59d });
        }
      });
    });

    return pulses;
  },

  // Bab 2: Saraf Tepi (siluet tubuh transparan + otak + sumsum + jalur sensorik & motorik bercabang)
  2(H, g) {
    const pulses = [];

    // Siluet tubuh transparan (non-interaktif, sekadar konteks skala)
    const ghostMat = { color: 0x8fb8a3, roughness: 0.8, transparent: true, opacity: 0.1, depthWrite: false, order: 0 };
    H.addMesh(null, new THREE.SphereGeometry(0.36, 20, 16), ghostMat, { pos: [0, 1.95, 0], scale: [0.9, 1.08, 0.95] });
    H.addMesh(null, new THREE.CylinderGeometry(0.45, 0.34, 1.45, 20), ghostMat, { pos: [0, 0.72, 0], scale: [1.15, 1, 0.55] });
    [-1, 1].forEach(sx => {
      H.addMesh(null, new THREE.CylinderGeometry(0.11, 0.08, 1.25, 14), ghostMat, { pos: [sx * 0.68, 0.65, 0], rot: [0, 0, sx * -0.18] });
      H.addMesh(null, new THREE.CylinderGeometry(0.14, 0.09, 1.45, 14), ghostMat, { pos: [sx * 0.24, -0.82, 0], rot: [0, 0, sx * 0.05] });
    });

    // Otak
    buildMiniBrain(H, g, { brain: "otak", cerebellum: "otak" }, 0.68, [0, 1.98, 0]);

    // Sumsum tulang belakang
    const cord = makeTube([[0, 1.72, -0.02], [0, 1.0, -0.04], [0, 0.2, 0], [0, -0.1, -0.02]], 0.065, 28);
    H.addMesh("sumsum", cord.geo, { color: 0xf4f1ea, roughness: 0.4 });
    // Kauda ekuina (serabut bawah)
    [-0.08, 0, 0.08].forEach(ox => {
      const cauda = makeTube([[ox * 0.3, -0.08, 0], [ox * 1.1, -0.35, -0.02], [ox * 1.6, -0.58, 0]], 0.016, 12);
      H.addMesh("sumsum", cauda.geo, { color: 0xf4f1ea, roughness: 0.45 });
    });

    // Saraf sensorik (biru - sisi kanan model: reseptor tangan -> sumsum -> otak)
    const sensArm = makeTube([[0.82, 0.06, 0.08], [0.68, 0.68, 0.08], [0.42, 1.18, 0.06], [0.04, 1.26, 0.03], [0.04, 1.84, 0.05]], 0.028, 36);
    const sensBranch = makeTube([[0.68, 0.68, 0.08], [0.85, 0.32, 0.12], [0.92, 0.12, 0.08]], 0.018, 16);
    H.addMesh("sensorik", sensArm.geo, { color: 0x3b82c4, roughness: 0.38 });
    H.addMesh("sensorik", sensBranch.geo, { color: 0x3b82c4, roughness: 0.38 });
    H.addMesh("sensorik", new THREE.SphereGeometry(0.055, 14, 12), { color: 0x5ea6eb, roughness: 0.3 }, { pos: [0.82, 0.06, 0.08] });
    pulses.push({ curve: sensArm.curve, t: 0, speed: 0.0085, color: 0x8ad0ff });

    // Saraf motorik (merah-koral - sisi kiri model: otak -> sumsum -> otot lengan)
    const motArm = makeTube([[-0.04, 1.84, 0.02], [-0.04, 1.24, -0.02], [-0.4, 1.16, -0.02], [-0.66, 0.66, 0.02], [-0.78, 0.12, 0.04]], 0.028, 36);
    const motBranch = makeTube([[-0.56, 0.85, 0], [-0.66, 0.58, 0.06]], 0.018, 14);
    H.addMesh("motorik", motArm.geo, { color: 0xd65a3a, roughness: 0.38 });
    H.addMesh("motorik", motBranch.geo, { color: 0xd65a3a, roughness: 0.38 });
    H.addMesh("motorik", new THREE.SphereGeometry(0.05, 14, 12), { color: 0xf27d5e, roughness: 0.35 }, { pos: [-0.78, 0.12, 0.04] });
    pulses.push({ curve: motArm.curve, t: 0.35, speed: 0.0085, color: 0xffb39e });

    // Saraf tepi tungkai & pleksus (kuning emas)
    [-1, 1].forEach(sx => {
      const leg = makeTube([[sx * 0.06, -0.04, 0], [sx * 0.22, -0.22, 0.02], [sx * 0.25, -0.82, 0.02], [sx * 0.27, -1.48, 0.03]], 0.026, 28);
      const legBr = makeTube([[sx * 0.25, -0.82, 0.02], [sx * 0.32, -1.16, -0.03], [sx * 0.33, -1.42, -0.02]], 0.016, 16);
      H.addMesh("tepi", leg.geo, { color: 0xe6c34a, roughness: 0.4 });
      H.addMesh("tepi", legBr.geo, { color: 0xe6c34a, roughness: 0.4 });
      // Cabang saraf interkostal di dada
      [0.92, 0.68, 0.44].forEach(y => {
        const ribN = makeTube([[0, y, -0.02], [sx * 0.24, y - 0.04, 0.08], [sx * 0.4, y - 0.1, 0.15]], 0.014, 14);
        H.addMesh("tepi", ribN.geo, { color: 0xe6c34a, roughness: 0.42 });
      });
    });

    return pulses;
  },

  // Bab 3: Rangka Manusia (Tengkorak berongga mata + rahang, tulang belakang beruas, sangkar rusuk + sternum, panggul, femur)
  3(H, g) {
    const bone = { color: 0xebe3ce, roughness: 0.44, bump: "bone", bumpScale: 0.012 };

    // Tengkorak
    const cranium = sculptGeo(new THREE.SphereGeometry(0.4, 30, 24), v => {
      v.x *= 0.86; v.y *= 1.02; v.z *= 1.06;
      if (v.y < -0.1 && v.z > 0.1) v.x *= 0.72;
    });
    H.addMesh("tengkorak", cranium, bone, { pos: [0, 2.52, -0.02] });
    // Rahang atas & bawah (mandibula)
    H.addMesh("tengkorak", new THREE.BoxGeometry(0.32, 0.2, 0.28), bone, { pos: [0, 2.16, 0.16] });
    H.addMesh("tengkorak", new THREE.CylinderGeometry(0.16, 0.12, 0.16, 16), bone, { pos: [0, 2.04, 0.18], scale: [1.05, 1, 0.9] });
    // Rongga mata (orbita)
    [-1, 1].forEach(sx => {
      H.addMesh("tengkorak", new THREE.SphereGeometry(0.08, 16, 12), { color: 0x2c332e, roughness: 0.9 }, { pos: [sx * 0.12, 2.4, 0.34], scale: [1.05, 0.9, 0.55] });
    });

    // Tulang belakang (14 ruas bertumpuk mengikuti kurva S)
    for (let i = 0; i < 14; i++) {
      const t = i / 13;
      const y = 0.45 + t * 1.55;
      const z = -0.14 + Math.sin(t * Math.PI * 1.6) * 0.07;
      H.addMesh("belakang", new THREE.CylinderGeometry(0.1, 0.11, 0.085, 16), bone, { pos: [0, y, z] });
      H.addMesh("belakang", new THREE.BoxGeometry(0.04, 0.05, 0.14), bone, { pos: [0, y - 0.01, z - 0.12] });
    }

    // Tulang dada (sternum) + tulang selangka (klavikula) + 9 pasang rusuk melengkung
    H.addMesh("rusuk", new THREE.BoxGeometry(0.14, 0.68, 0.06), bone, { pos: [0, 1.5, 0.32] });
    [-1, 1].forEach(sx => {
      const clav = makeTube([[sx * 0.07, 1.88, 0.28], [sx * 0.28, 1.92, 0.2], [sx * 0.54, 1.87, 0.04]], 0.032, 16);
      H.addMesh("rusuk", clav.geo, bone);
      for (let r = 0; r < 8; r++) {
        const yTop = 1.8 - r * 0.095;
        const w = 0.36 + Math.sin((r + 1) / 8 * Math.PI * 0.85) * 0.22;
        const ribPts = [
          [sx * 0.08, yTop, -0.14],
          [sx * w, yTop - 0.05, 0.0],
          [sx * (w * 0.72), yTop - 0.11, 0.25],
          [sx * (r < 6 ? 0.08 : 0.22), yTop - 0.1, r < 6 ? 0.31 : 0.27]
        ];
        const rib = makeTube(ribPts, 0.025, 22);
        H.addMesh("rusuk", rib.geo, { color: 0xe8dfc8, roughness: 0.44, transparent: true, opacity: 0.86 });
      }
    });

    // Tulang panggul (sayap ilium melengkung + sakrum)
    const pelv = new THREE.Shape();
    pelv.moveTo(0, -0.1);
    pelv.bezierCurveTo(0.18, -0.12, 0.24, -0.26, 0.34, -0.22);
    pelv.bezierCurveTo(0.52, -0.12, 0.56, 0.2, 0.38, 0.3);
    pelv.bezierCurveTo(0.22, 0.34, 0.12, 0.12, 0, 0.1);
    pelv.bezierCurveTo(-0.12, 0.12, -0.22, 0.34, -0.38, 0.3);
    pelv.bezierCurveTo(-0.56, 0.2, -0.52, -0.12, -0.34, -0.22);
    pelv.bezierCurveTo(-0.24, -0.26, -0.18, -0.12, 0, -0.1);
    const pelvGeo = new THREE.ExtrudeGeometry(pelv, { depth: 0.18, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 3 });
    pelvGeo.center();
    H.addMesh("panggul", pelvGeo, bone, { pos: [0, 0.32, 0.02], rot: [-0.25, 0, 0] });

    // Sepasang tulang paha (femur) dengan kepala bola, leher miring, batang, dan kondilus lutut
    [-1, 1].forEach(sx => {
      H.addMesh("femur", new THREE.SphereGeometry(0.11, 18, 14), bone, { pos: [sx * 0.32, 0.16, 0.05] });
      const neck = makeTube([[sx * 0.32, 0.16, 0.05], [sx * 0.44, 0.06, 0.03]], 0.055, 8);
      H.addMesh("femur", neck.geo, bone);
      H.addMesh("femur", makeBoneGeo(1.3, 0.075, 0.11, 0.13), bone, { pos: [sx * 0.4, -0.56, 0.02], rot: [0, 0, sx * -0.06] });
    });
  },

  // Bab 4: Sendi (Kepala + Sendi putar leher + Sendi peluru bahu + Humerus + Sendi engsel siku + Radius/Ulna + 8 Karpal)
  4(H, g) {
    const bone = { color: 0xebe3ce, roughness: 0.44, bump: "bone", bumpScale: 0.012 };
    const joint = { color: 0x2d6a4f, roughness: 0.32 };
    const jointCap = { color: 0x52b788, roughness: 0.3, transparent: true, opacity: 0.36, depthWrite: false, order: 2 };

    // Kepala
    const cranium = sculptGeo(new THREE.SphereGeometry(0.36, 26, 20), v => { v.x *= 0.88; v.z *= 1.05; });
    H.addMesh("kepala", cranium, bone, { pos: [0, 2.52, 0] });
    H.addMesh("kepala", new THREE.BoxGeometry(0.28, 0.18, 0.24), bone, { pos: [0, 2.18, 0.14] });
    [-1, 1].forEach(sx => H.addMesh("kepala", new THREE.SphereGeometry(0.065, 14, 10), { color: 0x2c332e, roughness: 0.9 }, { pos: [sx * 0.11, 2.42, 0.3], scale: [1, 0.85, 0.5] }));

    // Sendi putar (leher C1-C2 + cincin poros putar)
    H.addMesh("leher", new THREE.CylinderGeometry(0.085, 0.1, 0.4, 20), bone, { pos: [0, 1.94, -0.02] });
    H.addMesh("leher", new THREE.TorusGeometry(0.16, 0.038, 12, 24), joint, { pos: [0, 2.02, -0.02], rot: [Math.PI / 2, 0, 0] });
    H.addMesh("leher", new THREE.TorusGeometry(0.22, 0.018, 10, 28, Math.PI * 1.4), { color: 0x52b788, roughness: 0.3 }, { pos: [0, 1.92, -0.02], rot: [Math.PI / 2, 0, 0.4] });

    // Tulang belikat (skapula) & klavikula sebagai mangkuk sendi bahu (bagian dari bahu)
    const clav = makeTube([[0.04, 1.72, 0.12], [0.24, 1.75, 0.08], [0.46, 1.7, -0.02]], 0.032, 16);
    H.addMesh("bahu", clav.geo, bone);
    H.addMesh("bahu", new THREE.BoxGeometry(0.32, 0.44, 0.08), bone, { pos: [0.34, 1.44, -0.14], rot: [0.1, 0, 0.12] });
    // Mangkuk + kepala bola sendi peluru
    H.addMesh("bahu", new THREE.SphereGeometry(0.145, 22, 16), joint, { pos: [0.54, 1.56, 0] });
    H.addMesh("bahu", new THREE.SphereGeometry(0.21, 22, 16), jointCap, { pos: [0.54, 1.56, 0] });

    // Humerus (tulang lengan atas)
    H.addMesh("humerus", makeBoneGeo(0.95, 0.068, 0.11, 0.1), bone, { pos: [0.58, 1.06, 0.02], rot: [0, 0, 0.08] });

    // Sendi engsel (siku)
    H.addMesh("siku", new THREE.CylinderGeometry(0.09, 0.09, 0.22, 20), joint, { pos: [0.62, 0.56, 0.04], rot: [0, 0, Math.PI / 2] });
    H.addMesh("siku", new THREE.SphereGeometry(0.17, 20, 14), jointCap, { pos: [0.62, 0.56, 0.04] });

    // Lengan bawah (Radius & Ulna sejajar sedikit menekuk ke depan)
    H.addMesh("lengan", makeBoneGeo(0.92, 0.044, 0.072, 0.068), bone, { pos: [0.57, 0.15, 0.22], rot: [-0.42, 0, -0.04] });
    H.addMesh("lengan", makeBoneGeo(0.94, 0.042, 0.08, 0.058), bone, { pos: [0.68, 0.15, 0.2], rot: [-0.42, 0, -0.02] });

    // Sendi geser pergelangan tangan (8 tulang karpal dalam 2 baris)
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 4; col++) {
        H.addMesh("pergelangan", new THREE.SphereGeometry(0.04, 12, 10), joint, {
          pos: [0.54 + col * 0.062, -0.29 - row * 0.065, 0.42 + row * 0.03],
          scale: [1.1, 0.9, 0.85]
        });
      }
    }
    // Pangkal telapak (metakarpal kecil sebagai konteks ujung)
    for (let m = 0; m < 4; m++) {
      H.addMesh("pergelangan", new THREE.CylinderGeometry(0.018, 0.02, 0.22, 10), bone, {
        pos: [0.54 + m * 0.062, -0.49, 0.52], rot: [-0.42, 0, 0]
      });
    }
  },

  // Bab 5: Otot Antagonis (Humerus + Radius/Ulna + Biseps 2 kepala + Triseps + Tendon + Animasi Fleksi/Ekstensi)
  5(H, g) {
    // Tulang lengan atas (Humerus)
    H.addMesh("humerus", makeBoneGeo(1.42, 0.08, 0.135, 0.125), { color: 0xebe3ce, roughness: 0.44, bump: "bone", bumpScale: 0.012 }, { pos: [0, 0.95, 0] });

    // Pivot siku untuk animasi menekuk/meluruskan lengan bawah
    const elbowPivot = new THREE.Group();
    elbowPivot.position.set(0, 0.24, 0);
    g.add(elbowPivot);

    // Tulang lengan bawah (Radius & Ulna) di dalam elbowPivot
    H.addMesh("lengan", makeBoneGeo(1.18, 0.048, 0.075, 0.07), { color: 0xebe3ce, roughness: 0.44, bump: "bone", bumpScale: 0.012, parent: elbowPivot }, { pos: [-0.06, -0.58, 0] });
    H.addMesh("lengan", makeBoneGeo(1.22, 0.045, 0.088, 0.062), { color: 0xebe3ce, roughness: 0.44, bump: "bone", bumpScale: 0.012, parent: elbowPivot }, { pos: [0.07, -0.56, 0] });

    // Otot Biseps (dua kepala bergabung di perut otot depan)
    const bicepsGrp = new THREE.Group();
    bicepsGrp.position.set(0, 0.96, 0.19);
    g.add(bicepsGrp);

    const biBelly = sculptGeo(new THREE.SphereGeometry(0.18, 28, 22), v => {
      v.y *= 2.4; v.x *= 1.12; v.z *= 0.85;
      if (v.y > 0.25) v.x *= 1.15; // melebar ke arah dua kepala
    });
    const biMesh = H.addMesh("biseps", biBelly, { color: 0xbf4b3d, roughness: 0.54, bump: "muscle", bumpScale: 0.032, parent: bicepsGrp });
    // Kepala pendek & panjang di bagian atas
    [-0.065, 0.065].forEach(ox => {
      H.addMesh("biseps", new THREE.SphereGeometry(0.085, 16, 12), { color: 0xb64538, roughness: 0.54, bump: "muscle", bumpScale: 0.025, parent: bicepsGrp }, { pos: [ox, 0.34, -0.02], scale: [0.8, 1.5, 0.75] });
    });

    // Otot Triseps (belakang humerus)
    const tricepsGrp = new THREE.Group();
    tricepsGrp.position.set(0, 0.94, -0.18);
    g.add(tricepsGrp);
    const triBelly = sculptGeo(new THREE.SphereGeometry(0.17, 26, 20), v => {
      v.y *= 2.55; v.x *= 1.06; v.z *= 0.78;
    });
    H.addMesh("triseps", triBelly, { color: 0x913b30, roughness: 0.56, bump: "muscle", bumpScale: 0.03, parent: tricepsGrp });

    // Tendon (atas & bawah untuk biseps dan triseps)
    const tMat = { color: 0xf4efe3, roughness: 0.34 };
    const topTendonL = makeTube([[-0.065, 1.38, 0.16], [-0.05, 1.56, 0.08], [0, 1.66, 0.02]], 0.03, 14);
    const topTendonR = makeTube([[0.065, 1.38, 0.16], [0.06, 1.56, 0.08], [0.02, 1.66, 0.02]], 0.03, 14);
    const botTendon = makeTube([[0, 0.56, 0.17], [-0.02, 0.38, 0.13], [-0.04, 0.22, 0.08]], 0.036, 14);
    const triTendon = makeTube([[0, 0.52, -0.15], [0.03, 0.34, -0.11], [0.05, 0.22, -0.05]], 0.042, 14);
    H.addMesh("tendon", topTendonL.geo, tMat);
    H.addMesh("tendon", topTendonR.geo, tMat);
    H.addMesh("tendon", botTendon.geo, tMat);
    H.addMesh("tendon", triTendon.geo, tMat);

    // Default posisi setengah menekuk agar kontraksi biseps tampak jelas
    elbowPivot.rotation.x = -0.85;
    bicepsGrp.scale.set(1.12, 0.92, 1.18);
    tricepsGrp.scale.set(0.92, 1.05, 0.88);

    // Kembalikan controller animasi lengan untuk tombol Tekuk/Luruskan
    return {
      isArmCtrl: true,
      targetFlex: true,
      progress: 1,
      update(dt) {
        const goal = this.targetFlex ? 1 : 0;
        this.progress += (goal - this.progress) * Math.min(1, dt * 6);
        const f = this.progress;
        elbowPivot.rotation.x = -0.15 - f * 1.15;
        bicepsGrp.scale.set(1 + f * 0.18, 1.06 - f * 0.2, 1 + f * 0.26);
        bicepsGrp.position.y = 0.92 + f * 0.06;
        tricepsGrp.scale.set(1.06 - f * 0.16, 0.9 + f * 0.18, 1.08 - f * 0.22);
      }
    };
  },

  // Bab 6: Hubungan Sistem Saraf dan Sistem Gerak (Otak + Sumsum -> Saraf Motorik -> Otot -> Tulang -> Sendi + Impuls)
  6(H, g) {
    const pulses = [];
    const bone = { color: 0xebe3ce, roughness: 0.44, bump: "bone", bumpScale: 0.012 };

    // Otak & Sumsum di sisi kiri
    buildMiniBrain(H, g, { brain: "otak", cerebellum: "otak" }, 0.72, [-0.88, 1.98, 0]);
    const cordCurve = makeTube([[-0.88, 1.7, -0.02], [-0.88, 1.15, -0.05], [-0.88, 0.55, 0], [-0.88, 0.15, -0.02]], 0.075, 24);
    H.addMesh("sumsum", cordCurve.geo, { color: 0xf4f1ea, roughness: 0.4 });
    // Cincin ruas tipis di sekitar sumsum
    [1.42, 0.95, 0.48].forEach(y => {
      H.addMesh("sumsum", new THREE.TorusGeometry(0.13, 0.026, 10, 20), { color: 0xd9d0bd, roughness: 0.5 }, { pos: [-0.88, y, -0.02], rot: [Math.PI / 2, 0, 0] });
    });

    // Saraf motorik melengkung dari sumsum menuju otot lengan di sisi kanan
    const nerveMain = makeTube([
      [-0.86, 1.66, 0],
      [-0.86, 1.12, -0.02],
      [-0.36, 1.14, 0.08],
      [0.24, 1.1, 0.18],
      [0.72, 0.96, 0.22]
    ], 0.036, 36);
    const nerveEnd1 = makeTube([[0.58, 1.02, 0.2], [0.76, 1.12, 0.22]], 0.02, 12);
    const nerveEnd2 = makeTube([[0.58, 1.02, 0.2], [0.76, 0.82, 0.21]], 0.02, 12);
    H.addMesh("saraf", nerveMain.geo, { color: 0xe6c34a, roughness: 0.36 });
    H.addMesh("saraf", nerveEnd1.geo, { color: 0xe6c34a, roughness: 0.36 });
    H.addMesh("saraf", nerveEnd2.geo, { color: 0xe6c34a, roughness: 0.36 });
    pulses.push({ curve: nerveMain.curve, t: 0, speed: 0.009, color: 0xfff394 });
    pulses.push({ curve: nerveMain.curve, t: 0.5, speed: 0.009, color: 0xfff394 });

    // Otot (biseps) di lengan kanan
    const mGeo = sculptGeo(new THREE.SphereGeometry(0.17, 24, 18), v => { v.y *= 2.35; v.z *= 0.85; });
    H.addMesh("otot", mGeo, { color: 0xbf4b3d, roughness: 0.54, bump: "muscle", bumpScale: 0.03 }, { pos: [0.85, 0.94, 0.16] });
    // Tendon pengait otot ke tulang
    H.addMesh("otot", makeTube([[0.85, 1.32, 0.14], [0.85, 1.54, 0.02]], 0.028, 10).geo, { color: 0xf4efe3, roughness: 0.36 });
    H.addMesh("otot", makeTube([[0.85, 0.56, 0.14], [0.85, 0.18, 0.18]], 0.028, 10).geo, { color: 0xf4efe3, roughness: 0.36 });

    // Tulang tuas (Humerus + lengan bawah sedikit terangkat)
    H.addMesh("tulang", makeBoneGeo(1.32, 0.072, 0.12, 0.11), bone, { pos: [0.85, 0.96, 0] });
    H.addMesh("tulang", makeBoneGeo(0.98, 0.056, 0.09, 0.075), bone, { pos: [0.85, 0.06, 0.34], rot: [-0.85, 0, 0] });

    // Sendi engsel sebagai titik tumpu
    H.addMesh("sendi", new THREE.CylinderGeometry(0.09, 0.09, 0.22, 20), { color: 0x2d6a4f, roughness: 0.32 }, { pos: [0.85, 0.32, 0], rot: [0, 0, Math.PI / 2] });
    H.addMesh("sendi", new THREE.SphereGeometry(0.16, 18, 14), { color: 0x52b788, roughness: 0.3, transparent: true, opacity: 0.38, depthWrite: false, order: 2 }, { pos: [0.85, 0.32, 0] });

    return pulses;
  }
};

/* ============================================================
   MOUNT 3D VIEWER
   ============================================================ */
function mount3D(box, ci, focus = []) {
  stopViewer();
  const parts = MODEL[ci];
  const isMuscleCh = ci === 5;
  box.innerHTML = `
    <div class="viewer-head">
      <h2 class="v-h">Model 3D interaktif</h2>
      <div class="v-controls" role="group" aria-label="Kontrol tampilan 3D">
        ${isMuscleCh ? `<button type="button" class="v-ctrl on" data-act="flex">Luruskan</button>` : ""}
        <button type="button" class="v-ctrl on" data-act="spin" aria-pressed="true" title="Putar otomatis">Putar</button>
        <button type="button" class="v-ctrl" data-act="zin" title="Perbesar">+</button>
        <button type="button" class="v-ctrl" data-act="zout" title="Perkecil">−</button>
        <button type="button" class="v-ctrl" data-act="reset" title="Atur ulang posisi">Reset</button>
      </div>
    </div>
    <div class="v3d">
      <canvas aria-label="Model 3D interaktif, seret untuk memutar"></canvas>
      <span class="v-hint">Seret untuk memutar</span>
      <div class="v-tip" hidden></div>
    </div>
    <div class="v-list" role="group" aria-label="Bagian model">${parts.map(p => `<button type="button" data-id="${p[0]}">${p[1]}</button>`).join("")}</div>
    <p class="v-info" aria-live="polite">Arahkan kursor ke bagian model, atau pilih namanya di atas.</p>`;

  loadThree(err => {
    const cv = box.querySelector("canvas");
    if (!cv || !cv.isConnected) return;
    const wrap = cv.parentElement, tip = box.querySelector(".v-tip"), info = box.querySelector(".v-info");
    let ren;
    try {
      if (err || !window.THREE) throw 0;
      ren = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: "high-performance" });
      ren.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      ren.outputEncoding = THREE.sRGBEncoding;
      ren.toneMapping = THREE.ACESFilmicToneMapping;
      ren.toneMappingExposure = 1.06;
    } catch (e) {
      wrap.innerHTML = '<p class="img-fail">Model 3D tidak dapat dimuat. Periksa koneksi internet atau dukungan WebGL browsermu.</p>';
      return;
    }

    const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    sc.add(new THREE.HemisphereLight(0xf6faf5, 0x6f8778, 0.85));
    const key = new THREE.DirectionalLight(0xfffaf0, 1.05); key.position.set(4, 6, 5); sc.add(key);
    const fill = new THREE.DirectionalLight(0xd8efe2, 0.45); fill.position.set(-5, 2, 3); sc.add(fill);
    const rim = new THREE.DirectionalLight(0xbbe8d0, 0.55); rim.position.set(0, 4, -6); sc.add(rim);

    const pivot = new THREE.Group(), g = new THREE.Group();
    pivot.add(g); sc.add(pivot);

    const H = createSceneHelpers(g, parts);
    const extra = BUILDERS[ci](H, g);

    // Impuls animasi (list partikel cahaya di sepanjang kurva saraf)
    const pulseMeshes = [];
    if (Array.isArray(extra)) {
      const pGeo = new THREE.SphereGeometry(0.048, 12, 10);
      extra.forEach(item => {
        const m = new THREE.Mesh(pGeo, new THREE.MeshBasicMaterial({ color: item.color }));
        g.add(m);
        pulseMeshes.push({ mesh: m, curve: item.curve, t: item.t, speed: item.speed });
      });
    }
    const armCtrl = extra && extra.isArmCtrl ? extra : null;

    // Pusatkan objek di dalam viewport
    const bb = new THREE.Box3().setFromObject(g);
    g.position.sub(bb.getCenter(new THREE.Vector3()));
    const size = bb.getSize(new THREE.Vector3());
    const baseDist = Math.max(size.y, size.x * 0.9, size.z) * 1.65 + 0.6;
    let zoom = 1;
    const initRotY = ci === 0 ? 0.65 : 0.45;
    pivot.rotation.set(0.08, initRotY, 0);
    cam.position.set(0, 0, baseDist);

    let hover = null, pinned = null, drag = null;
    const activeId = () => hover || pinned;

    const paint = () => {
      const act = activeId();
      H.partMap.forEach((mats, id) => {
        const hex = id === act ? 0x3b966a : focus.includes(id) ? 0x1e5c40 : 0x000000;
        mats.forEach(m => m.emissive.setHex(hex));
      });
      box.querySelectorAll(".v-list button").forEach(b => {
        b.classList.toggle("on", b.dataset.id === act || (!act && focus.includes(b.dataset.id)));
      });
    };

    const show = u => { info.innerHTML = `<strong>${u.n}.</strong> ${u.d}`; };
    const ray = new THREE.Raycaster(), mouse = new THREE.Vector2();
    const pick = e => {
      const r = cv.getBoundingClientRect();
      mouse.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(mouse, cam);
      const hit = ray.intersectObjects(H.meshes)[0];
      return hit ? hit.object.userData : null;
    };

    const setHover = (u, e) => {
      hover = u ? u.id : null;
      paint();
      cv.style.cursor = u ? "pointer" : "grab";
      if (!u) { tip.hidden = true; return; }
      show(u);
      if (e) {
        const r = wrap.getBoundingClientRect();
        tip.innerHTML = `<b>${u.n}</b>${u.d}`;
        tip.hidden = false;
        tip.style.left = Math.max(6, Math.min(e.clientX - r.left + 14, r.width - 230)) + "px";
        tip.style.top = Math.max(6, Math.min(e.clientY - r.top + 14, r.height - 92)) + "px";
      }
    };

    let downPos = null;
    cv.addEventListener("pointermove", e => {
      if (drag) {
        pivot.rotation.y += (e.clientX - drag.x) * 0.01;
        pivot.rotation.x = Math.max(-0.75, Math.min(0.75, pivot.rotation.x + (e.clientY - drag.y) * 0.006));
        drag = { x: e.clientX, y: e.clientY };
        tip.hidden = true;
      } else {
        setHover(pick(e), e);
      }
    });
    cv.addEventListener("pointerdown", e => {
      drag = { x: e.clientX, y: e.clientY };
      downPos = { x: e.clientX, y: e.clientY };
      cv.setPointerCapture(e.pointerId);
      cv.style.cursor = "grabbing";
      if (e.pointerType !== "mouse") setHover(pick(e), e);
    });
    cv.addEventListener("pointerup", e => {
      if (downPos && Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) < 5) {
        const u = pick(e);
        pinned = u ? (pinned === u.id ? null : u.id) : null;
        if (u) show(u);
        paint();
      }
      drag = null;
      downPos = null;
      cv.style.cursor = hover ? "pointer" : "grab";
    });
    cv.addEventListener("pointerleave", () => { if (!drag) setHover(null); });

    // Tombol bagian model (.v-list)
    box.querySelectorAll(".v-list button").forEach(b => {
      const p = parts.find(x => x[0] === b.dataset.id);
      const u = { id: p[0], n: p[1], d: p[2] };
      b.addEventListener("mouseenter", () => { hover = u.id; paint(); show(u); });
      b.addEventListener("mouseleave", () => { hover = null; paint(); });
      b.addEventListener("focus", () => { hover = u.id; paint(); show(u); });
      b.addEventListener("blur", () => { hover = null; paint(); });
      b.addEventListener("click", () => {
        pinned = pinned === u.id ? null : u.id;
        show(u);
        paint();
      });
    });

    // Kontrol toolbar (.v-controls)
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let autoSpin = !calm;
    const spinBtn = box.querySelector('[data-act="spin"]');
    if (spinBtn) {
      spinBtn.classList.toggle("on", autoSpin);
      spinBtn.setAttribute("aria-pressed", String(autoSpin));
      spinBtn.onclick = () => {
        autoSpin = !autoSpin;
        spinBtn.classList.toggle("on", autoSpin);
        spinBtn.setAttribute("aria-pressed", String(autoSpin));
      };
    }
    const setZoom = next => {
      zoom = Math.max(0.6, Math.min(1.8, next));
      cam.position.z = baseDist / zoom;
    };
    const zin = box.querySelector('[data-act="zin"]');
    const zout = box.querySelector('[data-act="zout"]');
    const rst = box.querySelector('[data-act="reset"]');
    const flx = box.querySelector('[data-act="flex"]');
    if (zin) zin.onclick = () => setZoom(zoom + 0.18);
    if (zout) zout.onclick = () => setZoom(zoom - 0.18);
    if (rst) rst.onclick = () => {
      pivot.rotation.set(0.08, initRotY, 0);
      setZoom(1);
      pinned = null;
      paint();
    };
    if (flx && armCtrl) {
      flx.onclick = () => {
        armCtrl.targetFlex = !armCtrl.targetFlex;
        flx.textContent = armCtrl.targetFlex ? "Luruskan" : "Tekuk";
        flx.classList.toggle("on", armCtrl.targetFlex);
      };
    }

    const f = parts.find(x => x[0] === focus[0]);
    if (f) show({ n: f[1], d: f[2] });

    const fit = () => {
      const w = wrap.clientWidth, h = wrap.clientHeight;
      if (!w || !h) return;
      ren.setSize(w, h, false);
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(wrap);

    let raf, lastT = performance.now();
    const loop = now => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;

      if (autoSpin && !drag && !activeId()) pivot.rotation.y += 0.004;
      if (!calm && pulseMeshes.length) {
        pulseMeshes.forEach(p => {
          p.t = (p.t + p.speed) % 1;
          p.mesh.position.copy(p.curve.getPointAt(p.t));
        });
      }
      if (armCtrl) armCtrl.update(dt);
      ren.render(sc, cam);
    };
    paint();
    raf = requestAnimationFrame(loop);

    stopViewer = () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      ren.dispose();
    };
  });
}

function showDetail(ci, k, dir) {
  const c = chapters[ci], d = DETAIL[ci][k], total = DETAIL[ci].length, base = `#/materi/${ci + 1}`;
  const items = d.items || [];
  $("chapter").innerHTML = `
  <article class="chapter ${dir === "prev" ? "prev" : ""}">
    <p class="crumb"><a href="${base}">← Kembali ke Bab ${ci + 1}: ${c.title}</a></p>
    <div class="chapter-head"><span class="no" aria-hidden="true">${ci + 1}.${k + 1}</span>
      <div><p class="group">${c.title} · Sub-bab ${k + 1} dari ${total}</p><h1 tabindex="-1" id="ch-title">${c.pts[k][0]}</h1></div></div>
    <p class="lead">${c.pts[k][1]}</p>
    ${renderSubnav(ci, k)}
    <div class="cols2">
      <div class="detail-text">${d.p.map(t => `<p class="para">${t}</p>`).join("")}
        <h2 class="v-h">Fakta penting</h2><ul class="facts">${d.f.map(x => `<li>${x}</li>`).join("")}</ul></div>
      <div class="viewer-sec card-box"><div id="viewer"></div></div>
    </div>
    ${items.length ? `
    <section class="detail-types" aria-labelledby="types-h">
      <h2 class="v-h" id="types-h">${d.itemsTitle || "Jenis-jenis materi"}</h2>
      <div class="type-list">
        ${items.map((item, idx) => `
          <article class="type-card card-box" style="animation-delay:${(idx * 0.06).toFixed(2)}s">
            <div class="type-body">
              <span class="type-no" aria-hidden="true">${idx + 1}</span>
              <h3>${item.title}</h3>
              <p>${item.desc}</p>
            </div>
            <figure class="figure">
              <div class="img-wrap"><img alt="${item.cap}" width="900" height="900"></div>
              <figcaption><span>Ilustrasi ${idx + 1}</span>${item.cap} · <a class="img-src" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a></figcaption>
            </figure>
          </article>
        `).join("")}
      </div>
    </section>` : ""}
  </article>`;
  const typeCards = $("chapter").querySelectorAll(".type-card");
  items.forEach((item, idx) => {
    const card = typeCards[idx];
    loadImage(card.querySelector("img"), item.img, card.querySelector(".img-src"));
  });
  mount3D($("viewer"), ci, d.focus);
  const prevSub = k > 0 ? c.pts[k - 1][0] : null;
  const nextSub = k < total - 1 ? c.pts[k + 1][0] : null;
  $("pager").innerHTML = `
    <a class="pager-btn prev" href="${k > 0 ? `${base}/${k}` : base}"><small>${k > 0 ? `← Sub-bab ${ci + 1}.${k}` : "← Ringkasan Bab"}</small><strong>${prevSub || c.title}</strong></a>
    <span class="count">Sub-bab ${k + 1} / ${total}</span>
    <a class="pager-btn next primary" href="${k < total - 1 ? `${base}/${k + 2}` : base}"><small>${k < total - 1 ? `Sub-bab ${ci + 1}.${k + 2} →` : "Selesai →"}</small><strong>${nextSub || `Kembali ke ${c.title}`}</strong></a>`;
  buildToc(ci, k);
  document.title = `${c.pts[k][0]} · NeuroPedia`;
  current = ci;
}
