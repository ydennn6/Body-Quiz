/* ============================================================
   GAME.JS: halaman Lab (reaksi, simulasi impuls, otot antagonis)
   ============================================================ */
const IMPULS = [
  { nama: "Gerak sadar", info: "Impuls diolah di otak sehingga gerakan terencana. Waktu reaksinya sekitar 250 milidetik.",
    s: [["Rangsangan", "Sebuah pena jatuh ke lantai"], ["Reseptor", "Mata menangkap bayangan pena"], ["Saraf sensorik", "Impuls berjalan menuju pusat saraf"], ["Otak", "Informasi diolah, otak memutuskan meraih pena"], ["Saraf motorik", "Perintah mengalir menuju otot tangan"], ["Otot", "Otot berkontraksi, tangan meraih pena"]] },
  { nama: "Gerak refleks", info: "Impuls diolah di sumsum tulang belakang tanpa menunggu otak, sehingga jauh lebih cepat. Otak diberi tahu belakangan.",
    s: [["Rangsangan", "Tangan menyentuh panci panas"], ["Reseptor", "Ujung saraf di kulit menangkap panas"], ["Saraf sensorik", "Impuls menuju sumsum tulang belakang"], ["Sumsum tulang belakang", "Interneuron langsung memberi respons"], ["Saraf motorik", "Perintah mengalir menuju otot lengan"], ["Otot", "Otot berkontraksi, tangan tertarik menjauh"]] }
];

function renderLab() {
  $("labbox").innerHTML = `
  <p class="kicker">Lab interaktif</p><h1 class="lab-h">Coba sendiri cara kerja tubuhmu</h1>
  <section class="lab-card"><h2>1. Uji waktu reaksi</h2>
    <p>Mata menangkap warna hijau, otak mengolah, lalu otot jari menekan. Klik kotak, tunggu sampai hijau, lalu klik secepat mungkin.</p>
    <button class="rt" id="rt" type="button">Klik untuk mulai</button><p class="lab-s" id="rts">Terbaik: - ms · rata-rata manusia ±250 ms</p></section>
  <section class="lab-card"><h2>2. Simulasi perjalanan impuls</h2>
    <div class="cta" id="modes">${IMPULS.map((m, i) => `<button class="btn ${i ? "btn-ghost" : "btn-primary"}" type="button" data-m="${i}">${m.nama}</button>`).join("")}</div>
    <ol class="steps" id="steps"></ol><p class="lab-s" id="stinfo"></p>
    <div class="cta"><button class="btn btn-primary" id="run" type="button">Simulasikan impuls</button><button class="btn btn-ghost" id="stp" type="button">Tahap berikutnya</button></div></section>
  <section class="lab-card"><h2>3. Otot antagonis</h2>
    <p>Tekan tombol dan amati bagaimana biseps dan triseps bekerja berlawanan.</p>
    <div class="arm-box"><svg viewBox="0 0 220 250" role="img" aria-label="Lengan: biseps di depan, triseps di belakang">
      <line x1="100" y1="20" x2="100" y2="120" stroke="#e8dfc8" stroke-width="18" stroke-linecap="round"/>
      <ellipse class="mu" id="bi" cx="122" cy="70" rx="15" ry="34" fill="#b5483a"/><ellipse class="mu" id="tri" cx="78" cy="70" rx="14" ry="34" fill="#8f3a30"/>
      <g class="fa" id="fa"><line x1="100" y1="120" x2="100" y2="225" stroke="#e8dfc8" stroke-width="15" stroke-linecap="round"/></g>
      <circle cx="100" cy="120" r="11" fill="#2d6a4f"/><text x="130" y="50" font-size="11" fill="currentColor">biseps</text><text x="22" y="50" font-size="11" fill="currentColor">triseps</text></svg>
      <div><div class="cta"><button class="btn btn-primary" id="flex" type="button">Tekuk lengan (fleksi)</button><button class="btn btn-ghost" id="ext" type="button">Luruskan (ekstensi)</button></div>
      <p class="lab-s" id="armtxt"></p></div></div></section>`;

  // 1. Reaksi
  let st = "idle", t0 = 0, tm, best = null; const rt = $("rt");
  const reset = (txt) => { st = "idle"; rt.className = "rt"; rt.textContent = txt; };
  rt.onclick = () => {
    if (st === "idle") {
      st = "wait"; rt.className = "rt wait"; rt.textContent = "Tunggu sampai hijau...";
      tm = setTimeout(() => { st = "go"; t0 = performance.now(); rt.className = "rt go"; rt.textContent = "KLIK SEKARANG!"; }, 1500 + Math.random() * 2500);
    } else if (st === "wait") { clearTimeout(tm); reset("Terlalu cepat! Klik untuk mencoba lagi"); }
    else {
      const ms = Math.round(performance.now() - t0); best = best === null ? ms : Math.min(best, ms);
      reset(`${ms} ms. Klik untuk mengulang`); $("rts").textContent = `Terbaik: ${best} ms · rata-rata manusia ±250 ms`;
    }
  };

  // 2. Impuls
  let mode = 0, cur = -1, timer;
  const drawSteps = () => {
    const m = IMPULS[mode];
    $("steps").innerHTML = m.s.map((x, i) => `<li class="${i <= cur ? "on" : ""}${i === cur ? " now" : ""}"><b>${i + 1}. ${x[0]}</b> <span>${x[1]}</span></li>`).join("");
    $("stinfo").textContent = cur === m.s.length - 1 ? m.info : "";
  };
  const step = () => { const n = IMPULS[mode].s.length; cur = cur >= n - 1 ? 0 : cur + 1; drawSteps(); };
  document.querySelectorAll("#modes button").forEach(b => b.onclick = () => {
    clearInterval(timer); mode = +b.dataset.m; cur = -1; drawSteps();
    document.querySelectorAll("#modes button").forEach(x => x.className = "btn " + (x === b ? "btn-primary" : "btn-ghost"));
  });
  $("stp").onclick = () => { clearInterval(timer); step(); };
  $("run").onclick = () => {
    clearInterval(timer); cur = -1; drawSteps();
    timer = setInterval(() => { step(); if (cur === IMPULS[mode].s.length - 1) clearInterval(timer); }, mode ? 500 : 900);
  };
  drawSteps();

  // 3. Antagonis
  const arm = flex => {
    $("fa").style.transform = `rotate(${flex ? -115 : 0}deg)`;
    const on = flex ? $("bi") : $("tri"), off = flex ? $("tri") : $("bi");
    on.style.transform = "scale(1.35,.75)"; on.style.opacity = 1; off.style.transform = "scale(.8,1.1)"; off.style.opacity = .35;
    $("armtxt").innerHTML = flex ? "<strong>Fleksi:</strong> biseps berkontraksi (memendek dan menegang), triseps berelaksasi (memanjang)." : "<strong>Ekstensi:</strong> triseps berkontraksi, biseps berelaksasi. Perannya bertukar.";
  };
  $("flex").onclick = () => arm(true); $("ext").onclick = () => arm(false); arm(false);
}
