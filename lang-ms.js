// Bahasa Melayu. Kunci dan susunan tatasusunan sama seperti lang-en.js.
window.I18N = window.I18N || {};
I18N.ms = {
  btn: 'BM',
  title: 'Nitroforms — Kehidupan nitrogen',
  desc: 'Kenali bentuk baja nitrogen, kitaran nitrogen dalam tanah dan pemakanan tanaman dari benih hingga tuaian.',
  ui: {
    skip: 'Langkau ke kandungan', brandNote: 'PANDUAN LADANG NITROGEN', install: 'Pasang aplikasi →', langBtn: 'Tukar bahasa',
    eyebrow: 'UNSUR KECIL. KESAN BESAR.',
    h1: 'Satu unsur.<br>Banyak <em>kemungkinan.</em>',
    heroP: 'Dari udara di atas kita hingga ke akar di bawah.<br>Lihat bagaimana nitrogen bertukar bentuk—dan bagaimana setiap<br class="desktop"> perubahan mempengaruhi pertumbuhan tanaman.',
    explore: 'Terokai kitaran nitrogen', atomicNo: 'NOMBOR ATOM', atomicMass: 'JISIM ATOM', macro: 'NUTRIEN MAKRO PENTING',
    heroArt: 'Ilustrasi nitrogen membantu tanaman membesar', plantArt: 'Daun, batang dan akar bercabang', artCaption: 'ASAS SETIAP DAUN HIJAU',
    nav: 'Terokai topik', tab1s: 'Kitaran', tab2s: 'Baja', tab3s: 'Kalendar', tab4s: 'Tanah', tab1: 'Kitaran nitrogen', tab2: 'Bentuk baja', tab3: 'Kalendar N durian', tab4: 'Makmal tanah',
    noteTitle: 'Sumber betul. Kadar betul. Masa betul. Tempat betul.',
    noteText: 'Beri makan pucuk baru selepas tuaian, tahan baja nitrogen sebelum berbunga, dan utamakan kalium semasa buah membesar.',
    noteTag: 'PRINSIP 4R', footer: 'Sedikit kimia. Lebih faham tentang pertumbuhan.', sourcesBtn: 'Sumber & nota ladang →', close: 'Tutup', toTop: 'Kembali ke atas', newVersion: 'Versi baharu aplikasi ini sudah sedia.', refresh: 'Muat semula', later: 'Nanti',
    size: 'Saiz teks', share: 'Kongsi', shareTitle: 'Kongsi aplikasi ini', shareHint: 'Imbas kod ini dengan kamera telefon untuk membuka aplikasi.', moreApps: 'Aplikasi lain:', wa: 'Kongsi di WhatsApp', copy: 'Salin pautan',more: 'Lagi…', copied: 'Pautan disalin.', copyFail: 'Tidak dapat menyalin. Tekan lama pautan di atas untuk menyalinnya.', shareMsg: 'Nitroforms: lihat bagaimana baja nitrogen berubah dalam tanah dan apa yang akar lakukan. Percuma, boleh digunakan di luar talian:',
    ready: 'Sedia untuk diterokai', online: '● Dalam talian', offline: '● Mod luar talian', offlineReady: '● Sedia di luar talian', offlineNo: 'Dalam talian · tetapan luar talian tidak tersedia',
    upside: 'KEBAIKAN', watch: 'BERHATI-HATI', transformation: 'PERUBAHAN', inField: 'DI LADANG', inTheField: 'Di ladang:'
  },
  cycle: {
    h: 'Perjalanan melalui tanah.', sub: 'Pilih satu bentuk atau perubahan untuk mengikuti langkah seterusnya nitrogen.', tag: 'IKUT UNSUR INI',
    top1: 'LALUAN NITROGEN', top2: 'UDARA → TANAH → TANAMAN', organic: 'N organik', mineral: 'Mineralisasi →', hydro: 'Hidrolisis →',
    note1: 'Dua laluan masuk: N organik → NH₄⁺ melalui mineralisasi; urea → NH₄⁺ melalui hidrolisis. Nitrifikasi menukar ammonium kepada nitrat melalui nitrit (NO₂⁻).',
    exploreH: 'TEROKAI SATU PERUBAHAN',
    note2: 'Akar menyerap NH₄⁺ dan NO₃⁻. Nitrogen juga boleh kembali kepada mikrob, turun ke bawah akar atau terlepas ke udara.'
  },
  forms: [
    {id:'organic',formula:'N organik',name:'Simpanan hidup',label:'DILEPASKAN OLEH MIKROB',text:'Nitrogen dalam kompos, daun gugur, sisa tanaman dan bahan organik tanah kebanyakannya terikat dalam molekul organik. Mikrob memineralkan sebahagiannya menjadi ammonium. Kadar pelepasan berubah mengikut suhu, kelembapan dan kualiti bahan.',good:'Membina simpanan N dan menambah bahan organik yang memegang ammonium.',risk:'Pelepasan mungkin tidak sepadan dengan keperluan tanaman. Sisa tinggi karbon boleh mengimobilisasi N mineral buat sementara; ia terlalu perlahan untuk mendorong pucuk baru dengan sendiri.'},
    {id:'urea',formula:'CO(NH₂)₂',name:'Urea',label:'PEKAT · 46% N',text:'Urea larut dalam air. Enzim urease menghidrolisisnya, menghasilkan ammonia yang kebanyakannya menjadi ammonium dalam tanah. pH setempat naik semasa hidrolisis, jadi risiko kehilangan ammonia dekat permukaan meningkat.',good:'Sumber N pekat yang mudah didapati. Mencampurkannya ke dalam tanah, atau hujan atau pengairan yang cukup dan tepat masanya, mengurangkan kehilangan di permukaan.',risk:'Jika ditabur di permukaan tanah atau sisa tanaman yang panas, lembap dan ber-pH tinggi, N boleh hilang sebagai ammonia. Longgokan di batang atau akar boleh membakar akar.'},
    {id:'ammonium',formula:'NH₄⁺',name:'Ammonium',label:'BOLEH DIGUNA TANAMAN · CAS POSITIF',text:'Akar boleh menyerap ammonium terus. Cas positifnya membuatkan ia dipegang oleh tanah liat dan bahan organik. Dalam tanah yang beraerasi, mikrob mengoksidakannya melalui nitrit menjadi nitrat.',good:'Kurang mudah larut lesap berbanding nitrat dalam kebanyakan tanah. Penting dalam sawah padi yang ditakung air, kerana nitrifikasi terhad dalam tanah yang kurang oksigen.',risk:'Ammonium berlebihan boleh menjadi toksik dan bersaing dengan pengambilan kation lain. Nitrifikasi menjadikan tanah berasid; kehilangan NH₃ di permukaan meningkat apabila pH tinggi.'},
    {id:'nitrate',formula:'NO₃⁻',name:'Nitrat',label:'BOLEH DIGUNA TANAMAN · BERGERAK DALAM AIR',text:'Nitrat ialah sumber N utama bagi kebanyakan tanaman. Cas negatifnya bermakna kebanyakan zarah tanah tidak dapat memegangnya, jadi ia bergerak bersama air tanah. Tanaman menurunkannya dahulu sebelum membina asid amino.',good:'Terus boleh diserap apabila akar aktif. Pembajaan berperingkat lebih sepadan dengan keperluan tanaman.',risk:'Boleh larut lesap ke bawah akar atau didenitrifikasi dalam tanah bertakung air. Pada pokok buah, N berlebihan menggalakkan daun dan melambatkan pembungaan.'}
  ],
  processes: [
    ['Hidrolisis','Urea → NH₄⁺','Urease memecahkan urea; ammonia terbentuk dan bertukar dengan ammonium. Tindak balas ini memerlukan kelembapan dan biasanya lebih cepat apabila panas.','Campurkan urea ke dalam tanah atau ikut masa pengairan atau hujan yang sesuai. Perencat urease boleh melambatkan hidrolisis tetapi tidak menghapuskan semua kehilangan.'],
    ['Mineralisasi','N organik → NH₄⁺','Mikrob membebaskan ammonium semasa mereputkan bahan organik. Tanah yang panas, lembap dan beraerasi biasanya membebaskan lebih banyak. Tanah sejuk atau kering melambatkannya.','Ambil kira N daripada kompos, kekacang penutup bumi dan tanah. Baja organik tidak bermakna baja yang terus boleh digunakan.'],
    ['Nitrifikasi','NH₄⁺ → NO₂⁻ → NO₃⁻','Mikrob mengoksidakan ammonium kepada nitrit, kemudian nitrat. Proses ini memerlukan oksigen dan menghasilkan asid. Nitrit biasanya cepat bertukar dan boleh menjadi toksik jika terkumpul.','Perencat nitrifikasi melambatkan perubahan ini. Nilainya bergantung pada keadaan dan masa risiko kehilangan nitrat.'],
    ['Pengambilan','NH₄⁺ / NO₃⁻ → N tanaman','Akar menyerap kedua-dua bentuk mineral. Nitrogen dijadikan asid amino, protein, asid nukleik dan klorofil. Fotosintesis dan pertumbuhan memerlukan N yang cukup.','Kesihatan akar, air, suhu dan nutrien lain semuanya mempengaruhi pengambilan; menambah N sahaja tidak dapat mengatasi semua masalah pertumbuhan.'],
    ['Imobilisasi','N mineral → N mikrob','Mikrob mengambil ammonium dan nitrat semasa mereputkan bahan yang tinggi karbon. Nitrogen keluar buat sementara daripada bahagian yang boleh diguna akar tanaman.','Sisa tinggi karbon boleh menyebabkan persaingan N jangka pendek. N ini mungkin kembali melalui mineralisasi kemudian.'],
    ['Pemeruapan','NH₄⁺ ⇌ NH₃ ↑','Ammonia boleh terlepas ke udara, terutama daripada urea yang ditinggalkan di permukaan. pH tinggi, cuaca panas dan baja terdedah meningkatkan risiko.','Mencampurkannya ke dalam tanah tepat pada masanya dan meletakkannya di tempat yang sesuai mengurangkan pendedahan. Hujan renyai mungkin memulakan hidrolisis tanpa membawa urea masuk ke dalam tanah.'],
    ['Larut lesap','NO₃⁻ ↓ Ke bawah akar','Saliran membawa nitrat ke bawah zon akar. Tanah berpasir, hujan lebat atau pengairan berlebihan menjadikan kehilangan lebih mudah. Urea yang terlarut juga boleh bergerak sebelum dihidrolisis.','Bahagikan baja N kepada beberapa kali, urus pengairan dan tanam tanaman penutup bumi untuk menangkap baki N jika sesuai.'],
    ['Denitrifikasi','NO₃⁻ → NO₂⁻ → NO → N₂O → N₂ ↑','Dalam tanah basah yang kurang oksigen, mikrob boleh menggunakan nitrat sebagai ganti oksigen. N hilang sebagai gas; nitrus oksida ialah gas rumah hijau yang kuat. N₂O juga boleh terhasil semasa nitrifikasi.','Elakkan banyak nitrat dalam tanah sebelum ia bertakung air. Pengurusan saliran dan masa penting; akar yang terendam juga sukar menyerap nutrien.'],
    ['Pengikatan nitrogen','N₂ → Ammonia → N organik','Mikrob khas menukar N₂ dari udara kepada N yang boleh digunakan oleh hidupan. Bakteria nodul akar kekacang menukar N yang diikat dengan karbon daripada tanaman. Pengikatan industri menghasilkan ammonia untuk membuat baja.','Kebanyakan tanaman tidak boleh menggunakan gas N₂ terus. Pengikatan oleh kekacang memerlukan rizobium dan keadaan tumbesaran yang sesuai; N mineral berlebihan boleh menghalang pembentukan nodul.']
  ],
  formsTab: {placeH: 'Di mana dan bila menabur', place: ['Di bawah kanopi hingga ke garis titisan, sekurang-kurangnya 45 cm dari batang.', 'Jangan longgokkan di pangkal batang.', 'Jangan pada tanah kering. Siram dahulu atau tunggu hujan.', 'Jangan pada tanah bertakung air. Salirkan dahulu.'], more: 'Cara ia bertindak dan perkara diperhati', h: 'Apa yang dijual di kedai, dan bila menggunakannya.', sub: 'Baja nitrogen biasa di kedai pertanian Malaysia, dan bila setiap satu sesuai untuk kebun durian.', tag: 'PERPUSTAKAAN BAJA', filter: 'Tapis baja',
    behaves: 'CARA IA BERTINDAK', choose: 'PILIH INI APABILA', speedL: 'Berapa cepat nitrogen sedia diserap', speeds: { fast: 'Cepat', mid: 'Sederhana', slow: 'Perlahan' },
    note: 'Gred ialah % N – P₂O₅ – K₂O mengikut berat; nombor pertama ialah nitrogen. Sentiasa semak label beg. Kadar kg sepokok dalam program Thailand adalah untuk pokok yang sudah berbuah.' },
  types: { All:'Semua', Straight:'Nitrogen sahaja', Compound:'Sebatian NPK', Slow:'Lepasan perlahan', Organic:'Organik' },
  fertilizers: [
    ['Urea','46-0-0','Straight','46% N','Bertukar menjadi ammonium dalam kira-kira 2 hingga 4 hari dalam tanah lembap, kemudian menjadi nitrat.','Anda mahu mendorong pucuk baru selepas tuaian, tanah lembap dan hujan akan turun. Nitrogen paling murah sekilogram.','Jika tertinggal di permukaan ia kehilangan ammonia: anggaran global 15–20% N urea yang ditabur, 5–15% jika dicampur ke dalam tanah. Jangan semasa berbunga.','fast','urea'],
    ['Ammonium sulfat','21-0-0 + 24 S','Straight','21% N, 23–24% S','Ammonium dipegang tanah, kemudian ditukar kepada nitrat. Ia mengasidkan tanah jauh lebih banyak daripada urea.','Tanah tidak berasid dan pokok juga perlukan sulfur.','Sangat mengasidkan dari masa ke masa. Elakkan pada tanah berasid (pH bawah 5.5).','fast','as'],
    ['Kalsium ammonium nitrat (CAN)','21–27 N','Straight','21–27% N','Kira-kira separuh ammonium, separuh nitrat, jadi sebahagian terus berkesan. Ia tidak mengasidkan tanah.','Anda perlukan nitrogen cepat untuk pucuk baru pada tanah berasid.','Separuh nitrat itu dihanyutkan hujan lebat. Jangan semasa berbunga.','fast','can'],
    ['Sebatian seimbang','15-15-15 / 16-16-16','Compound','15–16% N','Setiap butir membawa peratus N, P₂O₅ dan K₂O yang sama. Label mengira fosforus dan kalium sebagai oksida, jadi 15% P₂O₅ kira-kira 6.5% P dan 15% K₂O kira-kira 12.5% K. Nitrogen cepat sedia selepas larut.','Sejurus selepas tuaian dan untuk dua pusingan pucuk pertama. Program Thailand: 1–2 kg sepokok selepas tuaian, 2–3 kg sepokok untuk pucuk 1 dan 2.','Ia masih banyak nitrogen, jadi hentikan selepas pucuk siap dan anda mahukan bunga.','fast','npk'],
    ['Sebatian N rendah, P/K tinggi','8-24-24 / 12-24-12','Compound','8–12% N','Sedikit nitrogen, lebih banyak fosforus dan kalium.','Pucuk terakhir sedang matang dan anda mahukan bunga. Program Thailand: 8-24-24 pada 2–3 kg sepokok di tanah berpasir, 12-24-12 pada 1–2 kg di tanah halus.','Jangan tambah urea atau nitrogen lain pada peringkat ini.','fast','npkb'],
    ['Sebatian pokok berbuah','12-12-17-2 (+TE)','Compound','12% N','Lebih banyak kalium daripada nitrogen, serta magnesium (angka 2) dan unsur surih.','Pokok sedang berbuah dan buah membesar. Jabatan Pertanian Sarawak menggunakannya untuk durian dari tahun ke-3.','Kekalkan dos sederhana sekitar pembungaan; ia masih mengandungi nitrogen.','fast','npkc'],
    ['Sebatian kalium tinggi','13-13-21 / 12-3-36','Compound','12–13% N','Kaya kalium, untuk mengisi buah.','Buah berumur 8 hingga 11 minggu selepas berbunga. Program Thailand: 12-3-36 pada 1.5–2 kg sepokok, atau 13-13-21 pada 1–2 kg.','Program Thailand tidak menyenaraikan baja pada minggu-minggu masak sebelum tuaian.','fast','npkk'],
    ['Urea lepasan perlahan atau bersalut','Ikut label','Slow','Berbeza (semak label)','Salutan sulfur atau polimer melepaskan nitrogen dalam beberapa minggu, bergantung pada suhu dan kelembapan.','Tanah berpasir yang kerap hujan lebat, atau pokok muda, untuk mengurangkan kehilangan.','Jauh lebih mahal. Ia mungkin terus melepaskan nitrogen ketika anda mahukan bunga, jadi gunakan selepas tuaian sahaja.','slow','coat'],
    ['Kompos','Ikut label','Organic','Rendah, berbeza','Melepaskan nitrogen perlahan-lahan apabila mikrob mereputkannya, dan menambah bahan organik yang memegang ammonium.','Setiap tahun selepas tuaian, di bawah kanopi, untuk membina tanah.','Terlalu perlahan dan terlalu sedikit nitrogen untuk mendorong pucuk baru dengan sendiri.','slow','compost']
  ],
  clash: {
    h: 'Nitrogen bertentangan dengan apa',
    sub: 'Dua masalah yang berbeza. Dalam tanah, ammonium dan nitrat mengubah cara akar menyerap nutrien lain. Dalam beg atau tangki semburan, sesetengah produk bertindak balas antara satu sama lain. Tekan satu baja untuk melihat kedua-duanya, dan apa yang boleh digunakan bersama.',
    alt: 'Kiri: pada akar, ammonium menghalang kalium, kalsium dan magnesium. Kanan: dalam tangki semburan, kalsium dan sulfat mendap menjadi lumpur putih yang menyumbat muncung.',
    tap: 'Tekan satu baja:',
    soilH: 'DALAM TANAH DAN AKAR', tankH: 'DALAM BEG ATAU TANGKI SEMBURAN', fineH: 'BOLEH BERSAMA',
    sev: { safety: 'Keselamatan', ruin: 'Merosakkan campuran', mild: 'Berhati-hati' },
    ev: { est: 'Sudah terbukti', crops: 'Dilihat pada tanaman lain', none: 'Tiada sumber' },
    noTank: 'Tiada pertentangan dengan baja biasa ditemui dalam sumber.',
    noSoil: 'Tiada sumber yang menyebut pertentangan dalam tanah.',
    jar: 'Sebelum mencampur sesuatu yang baharu dalam satu tangki, campur sedikit pada kepekatan semburan dalam balang jernih dan tunggu 12 hingga 24 jam. Jika ia menjadi keruh atau ada lapisan di dasar, jangan gunakan.',
    durian: 'Tiada kajian menguji pertentangan ini pada durian. Kesan pada akar dan tanah datang daripada sayur, bijirin dan epal; tindak balas dalam tangki ialah kimia dan berlaku pada semua tanaman.',
    forms: [
      ['Urea', '46-0-0',
        [['gas', '46-0-0', 'CaCO₃', 'est', 'Urea bertukar menjadi gas ammonia dan hilang apabila jatuh pada kapur, tanah yang baru dikapur atau lapisan sungkupan lalu kering. Lebih tinggi pH tanah, lebih banyak yang hilang.', 'Jarakkan urea dan kapur beberapa minggu. Tabur pada tanah lembap dan siram, atau tutup dengan lapisan nipis tanah.'],
         ['root', 'NH₄⁺', 'K⁺', 'crops', 'Dalam tanah lembap urea menjadi ammonium dalam beberapa hari, jadi satu dos besar membawa pertentangan ammonium dengan kalium, kalsium dan magnesium (lihat ammonium sulfat).', 'Bahagikan dos dan pastikan kalium cukup.'],
         ['acid', '46-0-0', 'pH', 'est', 'Perlahan-lahan menjadikan tanah lebih berasid, tetapi kurang daripada ammonium sulfat.', 'Perhatikan pH tanah jika urea sumber nitrogen utama anda.']],
        [['bag', '46-0-0', 'CAN', 'ruin', 'Jika dicampur dengan ammonium nitrat atau CAN, urea menyerap air dari udara dan menjadi pes basah.', 'Jangan sekali-kali campur. Gunakan salah satu sahaja.'],
         ['bag', '46-0-0', '0-46-0', 'ruin', 'Dicampur dengan superfosfat ia boleh menjadi lembap dan melekit, lebih teruk jika disimpan dalam beg.', 'Campur sebelum menabur sahaja, atau tabur berasingan.']],
        [['46-0-0', '0-0-60', 'Urea dan baja kalium tidak bertindak balas. Pilih butiran yang hampir sama saiz supaya campuran tidak terpisah.']]],
      ['Ammonium sulfat', '21-0-0',
        [['root', 'NH₄⁺', 'K⁺', 'crops', 'Ammonium dan kalium berebut masuk ke akar, dan ammonium berlebihan menurunkan kalsium dan magnesium dalam pokok. Dilihat pada barli, gandum, cili dan tomato.', 'Bahagikan dos, pastikan kalium cukup, dan jangan bergantung pada ammonium sahaja semasa buah mengumpul kalsium.'],
         ['acid', '21-0-0', 'pH', 'est', 'Baja nitrogen yang paling banyak menghasilkan asid: bagi setiap kg nitrogen, hampir tiga kali ganda urea.', 'Perhatikan pH tanah jika ia sumber nitrogen utama anda.'],
         ['gas', '21-0-0', 'CaCO₃', 'est', 'Pada tanah berkapur atau beralkali, sebahagiannya hilang sebagai gas ammonia. Ujian di Australia kehilangan sehingga satu pertiga.', 'Jarakkan daripada kapur beberapa minggu.']],
        [['tank', '21-0-0', 'Ca(NO₃)₂', 'ruin', 'Bersama kalsium nitrat dalam satu tangki ia membentuk lumpur gipsum putih yang menyumbat muncung dan penitis.', 'Guna tangki berasingan atau sembur pada hari berlainan.'],
         ['warn', '21-0-0', 'NH₄NO₃', 'safety', 'Panduan keselamatan industri melarang mencampurnya dengan ammonium nitrat.', 'Jangan campur atau simpan bersama.']],
        [['21-0-0', '0-0-60', 'Boleh bersama baja kalium. Sulfurnya juga membantu pokok menggunakan nitrogen.']]],
      ['Kalsium ammonium nitrat (CAN)', 'CAN',
        [['help', 'NH₄⁺', 'NO₃⁻', 'crops', 'Separuh ammonium, separuh nitrat. Akar yang diberi kedua-dua bentuk menyerap kalium, kalsium dan magnesium dengan lebih seimbang berbanding ammonium sahaja.', 'Pilihan baik jika anda mahu sebahagian nitrogen bertindak segera.']],
        [['bag', 'CAN', '46-0-0', 'ruin', 'Dicampur dengan urea ia menyerap lembapan dan menjadi bubur.', 'Jangan sekali-kali campur dengan urea.'],
         ['warn', 'CAN', 'NH₄NO₃', 'safety', 'Produk yang mengandungi ammonium nitrat mesti disimpan jauh daripada minyak, petrol, habuk kayu dan benda lain yang mudah terbakar, dan jauh daripada urea.', 'Simpan berasingan di tempat kering, dan beli sekadar yang akan ditabur.'],
         ['tank', 'CAN', 'PO₄³⁻', 'ruin', 'Dilarutkan bersama baja fosfat atau sulfat ia membentuk mendapan yang menyumbat paip.', 'Guna tangki lain.']],
        []],
      ['Kalsium nitrat', 'Ca(NO₃)₂',
        [['help', 'NO₃⁻', 'Ca²⁺', 'crops', 'Tidak menjadikan tanah berasid. Nitrat membantu akar menyerap kalium, kalsium dan magnesium, dan kalsium tambahan mengurangkan kerosakan ammonium.', 'Berguna di tempat ammonium atau urea menjadi sumber nitrogen utama.'],
         ['root', 'Ca(NO₃)₂', 'N', 'crops', 'Ia juga nitrogen, bukan kalsium sahaja. Pada epal, nitrogen berlebihan menghasilkan buah besar yang kurang kalsium.', 'Dalam peringkat kalendar yang menghentikan nitrogen, kira ia sebagai nitrogen juga.']],
        [['tank', 'Ca(NO₃)₂', 'SO₄²⁻', 'ruin', 'Bersama mana-mana sulfat (garam Epsom, ammonium sulfat, zink, kuprum atau mangan sulfat) ia membentuk lumpur gipsum. Mencampurnya dengan garam Epsom ialah kesilapan paling biasa.', 'Guna tangki berasingan atau hari berlainan.'],
         ['tank', 'Ca(NO₃)₂', 'PO₄³⁻', 'ruin', 'Bersama fosfat (MAP, DAP, baja sebatian yang ada P, asid fosforik) ia membentuk kalsium fosfat yang menyumbat penitis.', 'Guna tangki berasingan atau hari berlainan.'],
         ['warn', 'Ca(NO₃)₂', '!', 'safety', 'Simpan jauh daripada minyak, petrol, habuk kayu dan benda lain yang mudah terbakar, dan jauh daripada asid.', 'Simpan kering dan berasingan.']],
        [['Ca(NO₃)₂', 'KNO₃', 'Kalsium nitrat dan kalium nitrat boleh berkongsi satu tangki.']]],
      ['Kalium nitrat', 'KNO₃',
        [['help', 'NO₃⁻', 'K⁺', 'crops', 'Membawa nitrat dan kalium bersama, dua perkara yang mengurangkan kerosakan ammonium. Ia tidak menjadikan tanah berasid.', 'Kira nitrogennya dalam jumlah kalendar.']],
        [],
        [['KNO₃', 'Ca(NO₃)₂', 'Boleh berkongsi tangki dengan kalsium nitrat.']]],
      ['Baja sebatian (NPK)', '15-15-15',
        [['root', 'NH₄⁺', 'K⁺', 'crops', 'Nitrogennya kebanyakan ammonium atau urea, jadi satu dos besar membawa pertentangan ammonium. Kalium dalam butiran yang sama mengurangkannya.', 'Bahagikan dos seperti dalam kalendar.']],
        [['tank', '15-15-15', 'Ca(NO₃)₂', 'ruin', 'Apabila dilarutkan untuk fertigasi atau semburan, fosfat dan sulfatnya bertindak balas dengan kalsium nitrat dan membentuk mendapan.', 'Jangan sekali-kali masukkan kalsium nitrat ke dalam tangki yang sama dengan baja sebatian yang dilarutkan.']],
        [['N', 'K', 'Nitrogen hanya berkesan jika pokok cukup kalium; lebih nitrogen perlukan lebih kalium.']]],
      ['Urea lepasan perlahan atau bersalut', '46-0-0',
        [['gas', '46-0-0', 'CaCO₃', 'est', 'Setelah keluar dari salutannya ia sama seperti urea, jadi langkah berjaga-jaga urea terpakai, cuma dalam beberapa minggu.', 'Jauhkan daripada kapur, seperti urea.']],
        [['crack', '46-0-0', '!', 'mild', 'Pengendalian kasar atau mencampur terlalu lama memecahkan salutan, dan butiran yang retak bertindak seperti urea biasa yang lebih mahal.', 'Angkat beg dengan cermat dan jangan hancurkan butiran.']],
        []],
      ['Kompos', 'C:N',
        [['tie', 'C:N', 'N', 'est', 'Bahan berkayu yang sedikit nitrogen membuat mikrob tanah menahan nitrogen buat sementara (lihat Sungkupan serpihan kayu dan daun kuning di atas). Tiada sumber menyebut kompos yang matang bertentangan dengan baja lain.', 'Jika daun menguning selepas sungkupan kayu baharu, beri nitrogen kalendar tepat pada masanya.']],
        [],
        []],
      ['Asid amino dan FAA', 'NH₂',
        [],
        [['tank', 'NH₂', 'Cu', 'mild', 'Tiada sumber pernah menguji asid amino atau asid amino ikan yang dicampur dengan semburan kuprum. Kuprum lebih mudah membakar daun jika semburan berasid, dan tiada sumber menyatakan keasidan asid amino ikan.', 'Sembur kuprum secara berasingan, dan buat ujian balang untuk campuran lain.']],
        []]
    ]
  },
  growthTab: { h: 'Kalendar nitrogen durian.', sub: 'Beri makan pucuk baru, tahan nitrogen sebelum berbunga, kemudian utamakan kalium semasa buah membesar.', tag: 'TUAIAN → TUAIAN',
    legendN: 'Hijau: nitrogen dalam satu dos', legendK: 'Oren: kalium dalam satu dos',
    when: 'BILA', tree: 'KEADAAN POKOK', doL: 'BUAT INI', example: 'PROGRAM JABATAN PERTANIAN THAILAND, SEPOKOK BERBUAH', little: 'NITROGEN TERLALU SEDIKIT', much: 'NITROGEN TERLALU BANYAK',
    annualH: 'Lebih banyak nitrogen tidak bermakna lebih banyak buah.',
    annualP: 'Dalam ujian Monthong di Surat Thani, kira-kira 1.15 kg N sepokok setahun memberi hasil sama dengan 1.48 kg yang digunakan petani, dan lebih banyak nitrogen masuk ke dalam buah. Satu kajian di Filipina mendapati N sehingga 3.9 kg sepokok setahun tidak mengubah hasil.',
    plannerP: 'Untuk rancangan produk setahun penuh, lihat', plannerLink: 'Fertilizer Planner anda',
    leafH: 'Baca daun', leafSub: 'Daun hanya petunjuk awal, bukan bukti: air bertakung, akar rosak atau kekurangan nutrien lain boleh nampak sama. Lihat daun tua dan pucuk baru, tolak sebab-sebab itu, dan bandingkan dengan pokok sihat berdekatan sebelum menukar baja.',
    leaves: [
      ['Nampak cukup nitrogen', 'Daun matang hijau tua dan agak berkilat, sedia untuk berbunga.'],
      ['Nampak kurang nitrogen', 'Seluruh daun menguning bermula dari hujung, pada daun tua di bawah dahulu. Jika saliran dan akar baik, baja selepas tuaian.'],
      ['Nampak terlalu banyak nitrogen', 'Hijau gelap luar biasa, pucuk lembut dan subur, lebih banyak serangga penghisap dan hama, bunga lambat. Jika anda memberi nitrogen lebih, hentikan baja nitrogen sahaja.']
    ] },
  stages: [
    ['Selepas tuaian','Pulih','Sejurus selepas buah terakhir dipetik. Pucuk pertama keluar kira-kira 21–28 hari selepas membaja.','Pokok letih selepas berbuah dan perlu menumbuhkan daun baru.','Cantas dahan yang tidak akan berbuah. Tabur kompos, kemudian sebatian seimbang di bawah kanopi dan tutup dengan sedikit tanah.','15-15-15 atau 16-16-16: 1–2 kg sepokok.','Pucuk sedikit dan lemah, daun tua pucat.','Jarang berlebihan sekarang, tetapi longgokan urea membakar akar dan kehilangan ammonia.'],
    ['Pucuk daun','Pucuk','Pokok perlukan 2 hingga 3 pusingan pucuk serentak. Setiap daun mengembang dalam kira-kira dua minggu.','Daun baru membina simpanan makanan untuk bunga dan buah nanti.','Baja untuk pucuk 1 dan 2 apabila tanah lembap. Hentikan nitrogen selepas pucuk kedua menjadi hijau tua.','16-16-16: 2–3 kg sepokok untuk pucuk 1 dan 2.','Pucuk kecil, simpanan tidak cukup untuk berbunga.','Pokok terus berpucuk dan pembungaan lambat.'],
    ['Sebelum berbunga','Tahan N','Pucuk terakhir matang. Musim kering kira-kira 10–14 hari mencetuskan pembungaan; putik kelihatan kira-kira 40–60 hari kemudian.','Pokok bertukar daripada daun kepada bunga.','Jangan beri urea, ammonium sulfat atau CAN sekarang. Beri sebatian N rendah, P/K tinggi dan biarkan tanah kering.','8-24-24: 2–3 kg sepokok di tanah berpasir; 12-24-12: 1–2 kg di tanah halus.','Pembungaan lemah jika daun kekurangan makanan sebelum ini.','Nitrogen sekarang mengembalikan pokok kepada pertumbuhan daun, dan bunga lambat atau tidak keluar.'],
    ['Berbunga & buah menjadi','Bunga','Musang King: putik mengambil kira-kira 49 hari untuk berkembang, dan buah menjadi kira-kira 7 hari selepas berbunga.','Bunga dan buah kecil bersaing dengan daun baru untuk makanan.','Hanya satu dos seimbang yang sederhana. Tiada urea, ammonium sulfat atau CAN.','16-16-16: 1.5 kg sepokok semasa berbunga.','Kurang makanan untuk bunga dan buah muda.','Pucuk baru bermula dan mengambil makanan daripada buah muda.'],
    ['Buah membesar','Isi','Musang King: kira-kira 90 hari dari buah menjadi hingga tuaian; varieti lain 85–155 hari dari berbunga.','Buah mengisi; kalium paling penting sekarang.','Beri sebatian kaya kalium dengan sedikit nitrogen. Tiada baja pada minggu-minggu masak.','Minggu 4–5 selepas berbunga: 12-11-18 atau 12-12-24, 1.5 kg + 15-15-15, 0.5 kg. Minggu 5–8: 12-11-18, 1.5–2 kg. Minggu 8–10: 12-3-36 atau 15-15-15, 1.5–2 kg. Minggu 10–11: 13-13-21, 1–2 kg. Minggu masak: tiada.','Daun tua menguning dari hujung (lihat gambar daun di bawah).','Pucuk daun bersaing dengan buah; pada mangga, N berlebihan juga memburukkan kerosakan isi buah.']
  ],
  lab: {
    doH: 'BUAT INI SEKARANG', doSat: 'Keluarkan air dahulu. Jangan membaja sehingga tanah kering semula.', doDrain: 'Tunggu hujan lebat berlalu, kemudian beri dos yang lebih kecil.', doDry: 'Siram dahulu atau tunggu hujan sebelum membaja.', doAcid: 'Betulkan pH dahulu dengan serbuk batu kapur atau dolomit pada kadar yang dicadangkan di kawasan anda, dan pilih CAN berbanding ammonium sulfat.', doUreaHigh: 'Siram masuk dengan kira-kira 6 mm air atau campurkan ke dalam tanah; jangan biarkan urea di atas.', doUrea: 'Masa yang baik: tabur urea di bawah kanopi apabila hujan dijangka, dan jauhkan dari batang.', doAmm: 'Masa yang baik: tabur sekata di bawah kanopi; akar boleh menggunakannya sekarang.', doNitrate: 'Masa yang baik, tetapi beri dos kecil supaya hujan lebat tidak menghanyutkan dos besar.', doOrganic: 'Tabur kompos di bawah kanopi setiap tahun, tetapi jangan harapkan ia untuk pucuk cepat.',
    h: 'Ubah tanah. Ubah ceritanya.', sub: 'Lihat bagaimana keadaan tanah mempengaruhi nitrogen—ini bukan kalkulator kadar baja.', tag: 'MAKMAL TANAH INTERAKTIF',
    source: 'Sumber nitrogen', sources: { urea:'Urea ditabur di permukaan', ammonium:'Ammonium dalam tanah', nitrate:'Nitrat dalam tanah', organic:'Sisa organik' },
    moisture: 'Kelembapan tanah', moistures: { balanced:'Lembap & beraerasi', dry:'Kering', draining:'Hujan lebat & saliran', saturated:'Tepu air & kurang oksigen' },
    temp: 'Suhu tanah:', ph: 'pH tanah:', scenario: 'SENARIO KUALITATIF', activity: 'Aktiviti biologi:',
    speeds: { Slow:'perlahan', 'Oxygen-limited':'terhad oleh oksigen', Active:'aktif', Moderate:'sederhana' }, watchH: 'PERLU DIPERHATIKAN',
    ureaHydro: 'Urea mesti dihidrolisis dahulu sebelum kebanyakan N menjadi ammonium yang boleh digunakan. Hidrolisis di permukaan mewujudkan kawasan kecil yang beralkali, walaupun pH tanah secara keseluruhan lebih rendah.',
    ureaRiskHigh: 'Risiko pemeruapan ammonia di permukaan tinggi.', ureaRisk: 'Kehilangan ammonia di permukaan masih boleh berlaku; kedudukan baja dan masa hujan penting.',
    ureaDry: 'Kekeringan melambatkan hidrolisis. Apabila tanah basah semula, ia bermula semula.',
    ammSat: 'Kurang oksigen menghadkan nitrifikasi, jadi lebih banyak N kekal sebagai ammonium.', amm: 'Ammonium boleh dipegang oleh tapak pertukaran tanah dan bertukar menjadi nitrat di tempat yang ada oksigen.',
    nitrate: 'Nitrat sudah boleh diserap, tetapi aktiviti akar dan bekalan air masih menentukan sama ada ia sampai ke akar.',
    organic: 'Mineralisasi membebaskan ammonium, tetapi sisa tinggi karbon pula boleh menyebabkan imobilisasi sementara. Jumlah N sahaja tidak dapat meramalkan pelepasan.',
    drainNitrate: 'Risiko larut lesap nitrat tinggi apabila saliran membawanya ke bawah akar.', drain: 'Saliran boleh membawa pergi nitrat yang ada atau yang baru terbentuk; urea yang terlarut juga boleh bergerak.',
    sat: 'Risiko denitrifikasi meningkat jika ada nitrat dan karbon. Akar yang kekurangan oksigen juga kurang menyerap.',
    dry: 'Tanah kering menghadkan pergerakan nutrien dan pengambilan oleh akar.', acid: 'Keadaan berasid boleh melambatkan banyak bakteria nitrifikasi dan menghadkan pertumbuhan tanaman; nilaikan keperluan pengapuran untuk tanaman itu.',
    none: 'Keadaan yang baik pun tidak menjamin pengambilan yang cekap. Padankan bekalan dengan keperluan tanaman.',
    note: 'Kategori gambaran sahaja, bukan kadar yang diukur atau peratus kehilangan. Tekstur tanah, cuaca, tanaman, bekalan karbon, kedudukan baja dan perencat juga penting. Tanah tepu air memberi kesan berbeza kepada setiap proses.'
  },
  chain: {
    h: 'Dari nitrogen ke protein, dan kembali', sub: 'Nitrogen, asid amino, peptida dan protein ialah satu rantai, dari kepingan terkecil hingga terbesar.',
    alt: 'Atas: satu atom nitrogen, satu asid amino, rantai peptida pendek dan protein yang panjang dan berlipat. Bawah, dalam tanah: mikrob memecahkan protein kepada peptida dan asid amino, kemudian kepada ammonium dan nitrat yang diserap akar.',
    back: 'Dalam tanah rantai ini berjalan ke belakang: mikrob memecahkan protein kepada peptida dan asid amino, kemudian kepada NH₄⁺, dan mikrob lain menukarnya kepada NO₃⁻ (mineralisasi dan nitrifikasi di atas). Akar boleh menyerap sebahagian asid amino terus, tetapi dalam tanah ladang mikrob mengambil kebanyakannya dalam beberapa jam dan melepaskan NH₄⁺. Akar masih mendapat kebanyakan nitrogen sebagai NH₄⁺ dan NO₃⁻.',
    tap: 'Ketik satu untuk melihatnya dengan dekat:', farmH: 'DI LADANG',
    parts: [
      ['UNSUR', 'Nitrogen (N)', 'Satu atom: N dalam urea, NH₄⁺, NO₃⁻ dan setiap asid amino. Kira-kira 78% udara ialah gas nitrogen (N₂), tetapi kebanyakan tumbuhan tidak boleh menggunakannya; kekacang boleh, melalui bintil akar.', 'Akar menyerap nitrogen sebagai ammonium (NH₄⁺) atau nitrat (NO₃⁻). Pada beg baja, nombor pertama ialah peratus nitrogen.', 'Baca nombor pertama pada beg. Urea 46-0-0 mengandungi 46 kg nitrogen dalam setiap 100 kg; 15-15-15 mengandungi 15 kg.'],
      ['BLOK BINAAN', 'Asid amino', 'Molekul kecil dengan karbon di tengah yang memegang kumpulan amino (NH₂, tempat nitrogen), kumpulan asid (COOH), satu hidrogen dan satu rantai sisi. Kira-kira 20 jenis membina semua protein.', 'Kedai menjual produk asid amino yang dibuat dengan memecahkan protein tumbuhan atau haiwan, termasuk ikan. Kajian menganggapnya biostimulan: peraturan EU mentakrifkan biostimulan sebagai produk yang membantu tumbuhan menggunakan nutrien atau menahan tekanan, bukan kerana nutrien yang dibawanya. Dalam tanah, mikrob mengambil kebanyakan asid amino bebas dalam beberapa jam.', 'Gunakan sebagai tambahan kecil mengikut kadar label, bukan pengganti baja nitrogen dalam kalendar. Sembur pada waktu sejuk; terlalu banyak pada daun boleh mengganggu keseimbangan asid amino daun.'],
      ['RANTAI PENDEK', 'Peptida', 'Dua atau lebih asid amino yang disambung oleh ikatan peptida menjadi rantai pendek. Memotong protein dengan asid, haba atau enzim menghasilkan campuran peptida dan asid amino bebas.', 'Produk yang dijual sebagai baja peptida atau hidrolisat protein ialah campuran ini. Sesetengah peptida kecil bertindak sebagai isyarat dalam tumbuhan: satu ulasan menyebut satu peptida yang menambah bulu akar. Hanya sedikit yang telah dikaji, dan produk berbeza mengikut bahan asal dan cara dibuat.', 'Anggap seperti produk asid amino: tambahan kecil mengikut kadar label, bukan pengganti baja dalam kalendar.'],
      ['RANTAI PANJANG', 'Protein', 'Rantai asid amino yang panjang dan berlipat. Protein mengandungi kira-kira 16% nitrogen, sebab itu makmal mendarab nitrogen dengan 6.25 untuk menganggar protein.', 'Daun, ranting cantasan, ikan dan biji semuanya mengandungi protein. Apabila reput, mikrob tanah memecahkan protein dan melepaskan ammonium perlahan-lahan (mineralisasi).', 'Tabur kompos di bawah kanopi selepas tuaian, seperti dalam kalendar, supaya mikrob memberi makan pokok perlahan-lahan.'],
      ['BANCUHAN LADANG', 'Asid amino ikan (FAA)', 'Cecair yang dibancuh di ladang, bukan satu bahan: ikan dan gula perang kira-kira 1 berbanding 1 mengikut berat, diperam 2 hingga 6 bulan. Protein ikan pecah menjadi peptida dan asid amino bebas.', 'Setiap kelompok sangat berbeza. Satu kajian di Thailand mendapati baja ikan yang diperam itu masin: campuran pekat (1:100) menaikkan natrium dalam daun salad dan dalam tanah, manakala 1:500 atau lebih cair tidak menaikkan natrium dalam pokok.', 'Gunakan FAA sebagai tambahan kecil: kira-kira 1 mL dalam 1 L air (1:1,000), sembur pada pagi atau petang yang sejuk, dan jangan semasa pokok berbunga atau berbuah. Teruskan baja sebatian dalam kalendar, kerana FAA tidak menggantikannya.']
    ]
  },
  nh4: {
    h: 'Apabila ammonium mencederakan akar',
    sub: 'Akar memerlukan ammonium, tetapi terlalu banyak di satu tempat mencederakannya. Lihat kedua-dua gambar.',
    alt1: 'Animasi dalam seketul tanah. Kiri: akar di antara ammonium, nitrat, kalium, kalsium dan magnesium menyerap semuanya dan hujungnya terus memanjang. Kanan: akar di antara ammonium yang jauh lebih banyak membebaskan asid, kalium, kalsium dan magnesium melantun pergi, dan akar kekal pendek.',
    cap1: 'Kiri: dengan nitrogen bercampur, akar terus memanjang dan menyerap kalium, kalsium dan magnesium. Kanan: dengan terlalu banyak ammonium, akar mengeluarkan asid, kurang menyerap nutrien itu dan berhenti memanjang.',
    alt2: 'Animasi: butiran urea larut di atas tanah, kawasan pH tinggi merebak di sekelilingnya, gas ammonia terlepas dan satu hujung akar muda di dalam kawasan itu mati. Kemudian kawasan itu hilang apabila ammonia bertukar menjadi ammonium. Kanan: urea ditabur nipis dan disiram, di sebelah akar yang sihat.',
    cap2: 'Di tempat butiran urea larut, tanah menjadi beralkali selama beberapa jam dan membebaskan ammonia bebas (NH₃), yang boleh membunuh akar muda di kawasan kecil itu. Kawasan itu hilang apabila ammonia bertukar menjadi ammonium. Jika ditabur nipis dan disiram masuk, urea jauh lebih selamat.',
    pause: 'Jeda', play: 'Main',
    points: [
      'Terlalu banyak ammonium sekali gus: hujung akar dan akar sisi berhenti memanjang, akar kurang menyerap kalium, kalsium dan magnesium, dan kemudian daun boleh menguning.',
      'Dekat butiran urea yang sedang larut: ammonia bebas (NH₃) membakar akar muda selama beberapa jam. Ini kecederaan yang lain, dan berlaku di tempat urea bertimbun atau berjalur dekat akar.',
      'Durian: kami tidak menemui kajian tentang kecederaan ammonium pada durian. Semua di sini datang daripada tumbuhan lain, kebanyakannya kajian makmal pada Arabidopsis, padi dan barli.'
    ],
    todo: [
      ['Untuk mengelak:', 'tabur urea dan baja ammonium secara nipis dan sekata di gelang bawah hujung kanopi, jangan bertimbun atau rapat ke batang. Tabur ketika tanah lembap sebelum hujan, atau siram selepas itu; air kira-kira 6 mm sudah cukup. Beri nitrogen setahun mengikut dos berasingan dalam kalendar, bukan sekali gus.'],
      ['Untuk mengenal:', 'di tempat baja pernah bertimbun, akar penyerap kekal pendek dan tumpul dengan sedikit akar sisi, dan kemudian daun mungkin menguning. Daun kuning sahaja tidak membuktikan apa-apa: kekurangan nitrogen, tanah bertakung air dan penyakit akar kelihatan serupa.'],
      ['Jika sudah berlaku:', 'garu timbunan baja supaya nipis ke seluruh gelang. Jangan beri pokok itu urea atau baja ammonium lagi sehingga dos seterusnya dalam kalendar. Pastikan tanah lembap tetapi tidak bertakung, supaya akar baharu boleh tumbuh.']
    ],
    moreH: 'Untuk pakar: apa yang diketahui dan apa yang masih dipertikaikan',
    more: [
      'Disepakati: ammonium tinggi mula-mula melambatkan pemanjangan akar utama dan akar sisi, menurunkan nisbah akar kepada pucuk dan boleh menguningkan daun (Esteban et al. 2016; Xie et al. 2025). Sesetengah spesies jauh lebih sensitif daripada yang lain.',
      'Disokong kukuh: kurang penyerapan kalium, kalsium dan magnesium, yang disebut oleh Esteban et al. sebagai punca utama; dan asid di sekeliling akar, kerana akar membebaskan H⁺ semasa menyerap dan menggunakan ammonium. Xie et al. menyebut asid itu “mungkin hanya faktor penyumbang”.',
      'Dipertikaikan: punca utamanya. Kedua-dua ulasan mengatakan belum ada persetujuan. Calonnya termasuk ketidakseimbangan nutrien, asid, tekanan oksidatif, perubahan hormon dan ketidakseimbangan karbon–nitrogen. Idea lama, bahawa akar membazir tenaga mengepam ammonium masuk dan keluar, telah dibuktikan salah: ammonium merentas membran akar kebanyakannya sebagai NH₃ (Esteban et al. 2016).',
      'pH memberi kesan dua hala. Dalam ujian makmal, asid di sekeliling akar memburukkan kecederaan ammonium: menaikkan pH dari 5.7 ke 7 meredakannya pada Arabidopsis. Tetapi pada pH tinggi, seperti di sekeliling butiran urea yang larut, lebih banyak ammonium bertukar menjadi gas ammonia, yang mencederakan akar secara terus (UMN). Jadi langkah selamat bukan mengubah pH, tetapi menabur ammonium secara nipis.',
      'Dalam ujian makmal, sedikit nitrat, walaupun pada paras rendah, dan lebih banyak kalium meredakan kecederaan itu (Esteban et al. 2016; Xie et al. 2025). Semua baja sebatian dalam kalendar mengandungi kalium.',
      'Had: kajian makmal menggunakan 1 hingga 80 mM ammonium dalam larutan nutrien. Tanah berbeza, dan tiada had untuk durian pernah diterbitkan, jadi aplikasi ini tidak memberikannya.'
    ]
  },
  mulch: {
    h: 'Sungkupan serpihan kayu dan daun kuning',
    alt: 'Tiga panel. Pokok muda dengan serpihan kayu segar: mikrob dalam serpihan menarik nitrogen dari tanah atas dan daun bawah menguning. Salah: urea ditabur di atas serpihan kehilangan gas ammonia, dan serpihan dicangkul masuk ke tanah. Betul: serpihan digaru ke tepi, urea ditabur nipis di atas tanah, serpihan diletak semula dengan ruang di batang, dan disiram.',
    text: [
      'Sebabnya: kayu kebanyakannya karbon dengan sedikit nitrogen. Mikrob yang mereputkan serpihan segar mengambil nitrogen dari tanah di bawahnya, kebanyakannya 8 hingga 15 cm teratas (OSU EC 1629). Kebanyakan akar durian berada dalam 45 cm teratas (Brown 1997). Apabila kayu reput, nitrogen itu dikembalikan perlahan-lahan.',
      'Siapa terjejas: pokok muda dan tanaman baharu. Pokok besar yang sudah mantap biasanya tidak terjejas, kerana akarnya lebih dalam dan ia menyimpan nitrogen (OSU).',
      'Periksa daun dahulu: kekurangan nitrogen menguningkan daun tua dahulu (UC IPM). Jika daun paling muda menguning dahulu, cari punca lain.'
    ],
    todo: 'Biarkan serpihan di atas. Jangan cangkul masuk ke tanah: serpihan yang dicampur ke dalam tanah mengikat lebih banyak nitrogen (UVM). Jauhkan kira-kira selebar tapak tangan dari batang dan jangan lebih tebal daripada kira-kira 10 cm (OSU). Jika daun tua pokok muda menguning, garu serpihan ke tepi, tabur dos peringkat itu dari kalendar secara nipis di atas tanah, letak semula serpihan dan siram. Jangan tabur urea di atas serpihan: di atas sisa tumbuhan, lebih banyak hilang sebagai ammonia (UW–Madison).',
    note: 'Kajian ini dibuat pada pokok renek iklim sederhana, sayur-sayuran dan tanaman lain, bukan durian.'
  },
  freeAA: {
    h: 'Asid amino bebas atau jumlah asid amino pada label?',
    alt: 'Label botol dengan dua baris. Baris pertama sepadan dengan asid amino tunggal yang lepas, dibulatkan dengan oren. Baris kedua sepadan dengan semua isi botol, di dalam garis putus-putus: asid amino lepas, rantai peptida pendek dan protein panjang.',
    text: [
      'Asid amino bebas ialah satu asid amino tunggal, tidak bercantum dengan apa-apa. Peptida ialah dua atau lebih asid amino yang bercantum dalam rantai. Kedua-duanya bertentangan, bukan dua nama untuk satu benda.',
      '“Jumlah asid amino” mengira setiap asid amino dalam botol, termasuk yang masih bercantum dalam peptida dan protein. “Asid amino bebas” hanya mengira yang lepas. Satu kajian makmal terhadap 22 produk mendapati asid amino bebas antara kurang daripada 1% hingga kira-kira 20%, dan cara produk dibuat lebih penting daripada bahan asalnya (Cavani et al. 2017).'
    ],
    todo: 'Apabila membandingkan botol, cari angka asid amino bebas, bukan jumlahnya sahaja. Jika hanya jumlah yang dicetak, tanya penjual angka bebasnya, dan bandingkan harga seliter dengan angka yang sama.'
  },
  calcium: {
    h: 'Mengapa kalsium dicampur dengan asid amino?',
    alt: 'Pokok dilihat dari sisi. Air membawa kalsium naik dari akar, kebanyakannya ke daun tua yang besar yang paling banyak melepaskan air; buah dan daun muda mendapat sedikit. Penyembur meletakkan kalsium yang dipegang oleh asid amino terus pada buah, berulang kali.',
    text: [
      'Kalsium hanya bergerak ke atas bersama air yang dilepaskan oleh daun, dan ia tidak bergerak keluar dari daun tua ke daun muda atau buah (University of Delaware). Buah dan pucuk muda melepaskan sedikit air, jadi ia mendapat sedikit kalsium.',
      'Pengeluar mengikat kalsium dengan asid amino supaya ia kekal larut dalam tangki dan lebih mudah masuk ke daun, dan mereka mengatakan ia kurang membakar daun. Kami tidak menemui kajian yang mengukur dakwaan ini.',
      'Apa yang ditunjukkan ujian: pada epal, semburan kalsium klorida, kalsium nitrat, satu produk kalsium asid amino dan kelat lain semuanya menaikkan kalsium buah selepas 10 semburan, tiada yang berjaya selepas 2 atau 6, dan kelat lain paling baik (Kuzin et al. 2021). Pada zaitun, kelat jenis asid amino memberi hasil lebih tinggi daripada kalsium klorida, tetapi kalsium buah tidak diukur (El-Hady et al. 2020). UMass mendapati kalsium klorida, kalsium nitrat dan satu produk berjenama sama berkesan pada jumlah kalsium yang sama. Tiada ujian pada durian.'
    ],
    todo: 'Bandingkan botol mengikut berapa banyak kalsium yang anda dapat bagi setiap ringgit: label menulisnya sebagai Ca atau CaO, dan 10% CaO kira-kira 7% Ca. Sembur terus pada daun muda dan buah kecil, lebih daripada sekali; dalam ujian, satu atau dua semburan jarang menaikkan kalsium buah. Kalsium dari tanah sampai ke buah hanya dengan aliran air yang berterusan, jadi pastikan tanah lembap. Baca label sebelum mencampur dengan produk lain.',
    note: 'Ujian dibuat pada epal, zaitun dan kranberi, bukan durian.'
  },
  sources: {
    h: 'Sumber rujukan', intro: 'Panduan ini menggunakan sumber kerajaan Malaysia, Thailand dan Indonesia, kajian universiti tropika dan FAO. Kadar sepokok ialah contoh daripada Jabatan Pertanian Thailand untuk pokok durian berbuah; sentiasa semak label beg.',
    nH: 'Nitrogen dan baja durian',
    links: [
      'FAO · Pemakanan tumbuhan untuk keselamatan makanan, bab 3: Sumber nutrien tumbuhan (kandungan N setiap baja)',
      'FAO/IFA · Anggaran global pelepasan gas NH₃, NO dan N₂O (kehilangan ammonia urea)',
      'Jabatan Pertanian Thailand, OARD 8 · Pengeluaran durian di selatan bawah (program mengikut peringkat, tanda daun; bahasa Thai)',
      'Kementerian Pertanian Indonesia · Nuraini et al. 2023, pengurusan fasa pembungaan dan pembuahan durian',
      'Duong et al. 2025, Open Agriculture · Perkembangan buah Musang King (hari setiap peringkat)',
      'Love, Gasik & Paull 2019, University of Hawaiʻi CTAHR · Durian untuk Hawaiʻi (kemarau untuk berbunga, berbunga hingga matang)',
      'E-buku Universiti Kasetsart · Baja durian mengikut analisis tanah, selatan atas Thailand (1.15 lwn 1.48 kg N; bahasa Thai)',
      'Pinduma & Angeles 2009, Philippine Journal of Crop Science · N daun dan hasil durian',
      'Ogawa et al. 1995, Journal of Plant Research · Pengembangan daun durian (abstrak)',
      'Jabatan Pertanian Sarawak · Jadual baja durian (12-12-17-2)',
      'UC IPM · Kekurangan nitrogen (daun tua menguning dahulu)',
      'UC IPM · Nitrogen berlebihan (hijau gelap, pertumbuhan lembut, serangga penghisap)',
      'UF/IFAS · Penanaman mangga (N berlebihan dan kerosakan isi buah)',
      'Brown 1997, IPGRI · Durio: kajian bibliografi (akar durian: 72–87% dalam 45 cm atas)',
      'University of Minnesota Extension · Memahami nitrogen dalam tanah'
    ],
    chainH: 'Asid amino, peptida dan asid amino ikan',
    chainLinks: [
      'LibreTexts Microbiology · Asid amino (NH₂, COOH, rantai sisi; kira-kira 20 jenis; ikatan peptida; Inggeris)',
      'Weinert et al. 2014, University of Hawaiʻi CTAHR · Natural Farming: Fish Amino Acid (ikan dan gula perang 1:1, 2–6 bulan, 1:1,000; Inggeris)',
      'Gauthankar et al. 2021, Scientific Reports · Asid amino dalam silaj ikan (Inggeris)',
      'Colla et al. 2017, Frontiers in Plant Science · Hidrolisat protein (peptida dan asid amino bebas, juga daripada sisa ikan; Inggeris)',
      'Sukitprapanon 2026, Waste · Baja ikan diperam pada tanah berpasir tropika, Thailand (masin pada campuran pekat; Inggeris)',
      'Näsholm, Kielland & Ganeteg 2009, New Phytologist · Penyerapan nitrogen organik oleh tumbuhan (Inggeris)',
      'Jones et al. 2013, New Phytologist · Akar gandum dan bakteria tanah berebut nitrogen asid amino (Inggeris)',
      'FAO 2003 · Tenaga makanan: kaedah analisis, bab 2 (protein kira-kira 16% nitrogen; faktor 6.25; Inggeris)',
      'Peraturan (EU) 2019/1009, Lampiran I, PFC 6 · Takrif biostimulan tumbuhan (Inggeris)',
      'NASA · Helaian fakta Bumi (udara 78.08% N₂)'
    ],
    nh4H: 'Ammonium dan akar',
    nh4Links: [
      'Esteban et al. 2016, Plant Science · Mekanisme ketoksikan ammonium dan usaha mencari toleransi',
      'Xie et al. 2025, Int. J. Mol. Sci. · Fenotip dan mekanisme ketoksikan ammonium',
      'University of Minnesota Extension · Baja urea (kawasan pH tinggi dan ammonia bebas dekat butiran)'
    ],
    mulchH: 'Sungkupan serpihan kayu',
    mulchLinks: [
      'Bell, Sullivan & Cook 2009, Oregon State University EC 1629 · Sungkupan untuk pokok hiasan berkayu',
      'Caldwell, University of Vermont · Serpihan kayu dalam pengeluaran sayur',
      'Rayne & Bandura, UW–Madison Extension · Kehilangan ammonia daripada baja urea',
      'UC IPM · Kekurangan nitrogen (daun tua menguning dahulu)'
    ],
    labelH: 'Label asid amino dan semburan kalsium',
    clashH: 'Nitrogen bertentangan dengan apa',
    clashLinks: [
      'ten Hoopen et al. 2010, Journal of Experimental Botany · Ammonium and potassium compete at the root',
      'Hernández-Gómez et al. 2015, AoB Plants · Extra calcium eases ammonium harm (pepper)',
      'Bonomelli et al. 2021, Agronomy · Too much ammonium limits calcium (tomato)',
      'University of Kentucky · Blossom-end rot: ammonium, potassium and calcium uptake',
      'Ontario OMAFRA · Bitter pit in apples: nitrogen, potassium and fruit calcium',
      'University of Hawaiʻi CTAHR · Soil acidity and nitrogen fertilisers',
      'NSW DPI · How nitrogen fertilisers acidify soil',
      'UW–Madison Extension · Ammonia loss from urea fertilisers',
      'GRDC GroundCover · Lime and ammonium sulphate',
      'Penn State Extension · Sulphur and nitrogen use',
      'Potash Development Association (industry) · Potassium and nitrogen interactions',
      'UC ANR · Fertiliser reactions that block drip lines',
      'Purdue Vegetable Crops Hotline · Fertiliser compatibility in the tank',
      'University of Kentucky · Jar test for fertiliser solubility and compatibility',
      'Penn State Extension · Two-tank nutrient solutions (calcium nitrate and potassium nitrate)',
      'TVA 1983 (IFDC) · Handling urea and urea blends',
      'Fertilizers Europe (industry) · Compatibility of fertiliser blending materials',
      'US EPA, OSHA and ATF 2015 · Safe storage of ammonium nitrate',
      'Ohio State University · Granule size and spreading blends',
      'University of Minnesota Extension · Polymer-coated urea',
      'Cornell, McGrath 2022 · Copper sprays and leaf injury'
    ],
    labelLinks: [
      'Cavani et al. 2017, AIMS Agriculture and Food · Biostimulan hidrolisat protein (asid amino bebas dan jumlah)',
      'Johnson & Ernest 2022, University of Delaware · Gangguan kalsium pada sayur dan buah',
      'Autio & Bramlage, UMass Extension F-119R · Semburan kalsium pada daun epal',
      'Kuzin et al. 2021, Acta Horticulturae · Produk kalsium dan kalsium buah epal',
      'El-Hady et al. 2020, Bulletin of the National Research Centre · Semburan kalsium pada zaitun',
      'Rojas-Barros et al. 2025, J. Soil Sci. Plant Nutr. · Kalsium daun pada kranberi'
    ],
    soilH: 'Di bawah satu pokok, serentak',
    readH: 'Lihat seluruh ladang, bukan daun sahaja.', readP: 'Daun kuning sahaja bukan diagnosis. Tanah bertakung air, akar rosak, perosak dan penuaan daun biasa boleh kelihatan seperti kekurangan nitrogen. Periksa saliran dan akar sebelum menambah nitrogen.',
    installH: 'Pasang pada telefon anda', installP: 'Apabila pelayar menawarkan pemasangan, butang Pasang aplikasi muncul dalam kotak Kongsi. Pada iPhone atau iPad, gunakan menu Kongsi Safari → Tambah ke Skrin Utama. Buka salinan yang dipasang dari senarai aplikasi telefon.',
    aboutH: 'Tentang aplikasi ini', aboutP: 'Semua modul pembelajaran boleh digunakan di luar talian selepas dibuka dengan berjaya kali pertama. Laman rujukan luar perlukan internet. Tiada akaun, penjejakan atau pengumpulan data ladang.'
  },
  soil: {
    h: 'Di bawah satu pokok, serentak.', sub: 'Dalam tanah sebenar, sembilan perubahan ini berlaku pada masa yang sama, bersebelahan. Ketik satu nombor untuk membaca maksudnya.', tag: 'TANAH & AKAR',
    caption: 'Lukisan, bukan mengikut skala.', allSteps: 'Semua 9 penerangan', step: 'Langkah {n}', do: 'Buat:',
    svgTitle: 'Keratan rentas tanah di bawah sebatang pokok, menunjukkan sembilan proses nitrogen serentak: urea menjadi ammonium, ammonia terlepas, ammonium dipegang tanah liat, nitrifikasi, pengambilan oleh akar, akar tumbuh ke kawasan kaya nitrogen, larut lesap nitrat, denitrifikasi dalam tanah bertakung air dan air larian di permukaan.',
    urea: 'Urea → NH₄⁺', ground: 'Air bawah tanah', wet: 'Bertakung air', sand: 'Subtanah berpasir', patch: 'Kawasan kaya N',
    condH: 'Apabila tanah berubah, akar dan pokok juga berubah.', cSoil: 'Tanah', cRoots: 'Akar', cTree: 'Tanda pada pokok',
    note: 'Daun kuning ada banyak sebab. Periksa saliran, kelembapan tanah dan akar sebelum menambah nitrogen. Angka diambil daripada sumber yang disenaraikan di bawah Sumber & nota ladang; kadar sebenar berbeza mengikut tanah, cuaca dan tanaman.',
    steps: [
      ['Urea menjadi ammonium', 'Urea → NH₄⁺', 'Urease, sejenis enzim pada tanah dan sisa tanaman, memecahkan urea. Dalam tanah lembap ini mengambil masa kira-kira 2 hingga 4 hari, lebih cepat pada tanah ber-pH tinggi. Ia tidak bermula dalam tanah yang benar-benar kering.', 'Tabur urea apabila tanah lembap dan hujan atau pengairan dijangka, supaya ia dibawa masuk ke dalam tanah.'],
      ['Ammonia terlepas ke udara', 'NH₃ ↑', 'Urea yang tertinggal di permukaan membebaskan gas ammonia. Kehilangan meningkat apabila panas dan pH tinggi: dalam satu ujian, kira-kira 18% N hilang dalam 4 hari pada pH 7.0, tetapi hanya kira-kira 1% pada pH 5.0.', 'Hujan kira-kira 6 mm (0.25 inci) sudah cukup untuk membawa urea masuk ke dalam tanah. Jangan biarkan ia di permukaan berhari-hari.'],
      ['Ammonium dipegang oleh tanah', 'NH₄⁺ + tanah liat / humus', 'Ammonium bercas positif, jadi tanah liat dan bahan organik yang bercas negatif memegangnya. Ammonium yang dipegang tidak mudah dihanyutkan.', 'Kekalkan dan tambah bahan organik (sungkupan, kompos) supaya tanah dapat memegang lebih banyak ammonium untuk akar.'],
      ['Mikrob menukar ammonium kepada nitrat', 'NH₄⁺ → NO₃⁻', 'Mikrob tanah perlukan udara untuk melakukannya. Ia berlaku cepat dalam tanah yang panas, lembap dan berudara, dan setiap kali menjadikan tanah lebih berasid.', 'Saliran yang baik memastikan proses ini berjalan. Baja ammonium menjadikan tanah berasid dari masa ke masa, jadi periksa pH tanah secara berkala.'],
      ['Akar menyerap ammonium dan nitrat', 'NH₄⁺ + NO₃⁻ → akar', 'Akar menyerap kedua-dua bentuk. Kebanyakan nitrat sampai ke akar dibawa oleh air yang diserap pokok, jadi pengambilan memerlukan tanah lembap dan daun yang berfungsi.', 'Akar penyerap yang sihat dan tanah yang lembap sama penting dengan baja itu sendiri.'],
      ['Akar tumbuh ke arah nitrogen', 'Gugusan akar', 'Di tempat tanah yang kaya nitrogen, terutama nitrat, akar sisi bercabang dan bertambah banyak. Akar jarang di tempat yang kurang nutrien.', 'Tabur baja sekata di bawah kanopi hingga ke garis titisan, sekurang-kurangnya 45 cm dari batang, di mana akar penyerap boleh menemuinya.'],
      ['Nitrat dihanyutkan ke bawah akar', 'NO₃⁻ ↓', 'Nitrat bercas negatif, jadi tanah tidak memegangnya. Hujan lebat membawanya ke bawah, melepasi akar, ke arah air bawah tanah. Tanah berpasir paling mudah kehilangannya.', 'Beri dos kecil lebih kerap dan bukan satu dos besar, dan elakkan membaja sejurus sebelum hujan lebat.'],
      ['Tanah bertakung air menukar nitrat kepada gas', 'NO₃⁻ → N₂O, N₂ ↑', 'Apabila tanah kekal tepu air selama 2 hingga 3 hari dalam cuaca panas, mikrob yang tiada udara menggunakan nitrat dan melepaskannya sebagai gas. N₂O ialah gas rumah hijau yang kuat.', 'Buka parit supaya air tidak bertakung berhari-hari. Jangan membaja tanah yang bertakung air.'],
      ['Hujan menghanyutkan baja di permukaan', 'Air larian →', 'Baja yang masih di permukaan boleh dihanyutkan apabila hujan lebat turun dalam beberapa hari selepas ditabur.', 'Semak ramalan cuaca. Elakkan menabur baja apabila hujan lebat dijangka dalam beberapa hari, dan bahagikan dos.']
    ],
    conds: [
      ['Lembap, berudara dan panas', 'good', 'Urea menjadi ammonium dalam beberapa hari dan mikrob cepat menukarnya kepada nitrat.', 'Akar penyerap aktif dan menyerap kedua-dua bentuk.', 'Daun hijau sekata dan pucuk baru keluar dengan stabil.', 'Inilah masa terbaik membaja: tanah lembap, akar aktif, dan hujan mungkin membawa baja masuk ke tanah.'],
      ['Musim kering', 'dry', 'Urea hampir tidak berubah dan mikrob menjadi perlahan. Nitrat kekal di tempatnya kerana air kurang bergerak.', 'Nitrat sampai ke akar bersama air yang diserap pokok. Apabila air kurang, pengambilan menurun.', 'Daun pucat atau kuning dan layu, walaupun baja sudah ditabur.', 'Jangan membaja tanah kering. Siram dahulu atau tunggu hujan. Lebih banyak baja tidak dapat mengatasi kemarau.'],
      ['Hujan lebat pada tanah berpasir', 'rain', 'Air terus mengalir melalui tanah dan membawa nitrat ke bawah akar. Tanah berpasir menyimpan sedikit air.', 'Nitrat keluar dari jangkauan akar; hanya ammonium yang dipegang tanah liat dan humus yang tinggal.', 'Daun baru kecil dan pucat jika kehilangan besar.', 'Bahagikan dos kepada beberapa pusingan kecil dan tambah bahan organik supaya tanah memegang lebih banyak.'],
      ['Bertakung air berhari-hari', 'flood', 'Udara keluar dari tanah. Nitrifikasi berhenti dan nitrat hilang sebagai gas selepas 2 hingga 3 hari tepu air.', 'Akar penyerap mati dan tertanggal. Pengambilan air dan nitrogen menurun. Reput akar (Phytophthora) merebak dalam tanah basah yang bersaliran buruk.', 'Layu secara tiba-tiba walaupun tanah basah, daun gugur, kemudian pucuk baru yang kecil dan pucat.', 'Keluarkan air dahulu. Tangguhkan baja sehingga tanah kering semula, kerana akar tidak dapat menggunakannya sekarang.'],
      ['Tanah berasid (pH bawah 5.5)', 'acid', 'Aluminium mula larut di bawah kira-kira pH 5.5, dan kira-kira 1,000 kali lebih banyak pada pH 4.5. Baja ammonium menjadikan tanah lebih berasid dari masa ke masa.', 'Aluminium merosakkan akar sehingga ia berhenti tumbuh, dan menyerap kurang air dan nutrien.', 'Pertumbuhan terbantut dan tanda kekurangan yang tidak pulih dengan baja.', 'Uji pH tanah. Betulkan dengan serbuk batu kapur atau dolomit pada kadar yang dicadangkan di kawasan anda.'],
      ['Baja dilonggokkan di satu tempat', 'heap', 'Semua nitrogen berada di satu tempat. Longgokan urea di permukaan boleh kehilangan ammonia, dan dekat batang hanya sedikit akar penyerap yang sampai.', 'Akar bercabang ke kawasan kaya itu, tetapi kebanyakan sistem akar tidak mendapat apa-apa.', 'Pertumbuhan tidak sekata; akar yang menyentuh longgokan baja boleh rosak.', 'Tabur sekata di bawah kanopi hingga ke garis titisan, sekurang-kurangnya 45 cm dari batang.']
    ],
    src: [
      'University of Minnesota Extension · Baja urea (hidrolisis 2–4 hari; hujan 0.25 inci; kehilangan ammonia mengikut pH)',
      'University of Minnesota Extension · Memahami nitrogen dalam tanah (ammonium dipegang tanah; nitrifikasi; larut lesap; denitrifikasi selepas 2–3 hari tepu air)',
      'Cornell NRCCA · Konsep asas kesuburan tanah (nitrat sampai ke akar melalui aliran jisim)',
      'Hutchings & John 2004, Annals of Botany 94:1–8 · Pertumbuhan akar dalam tanah tidak sekata (akar bertambah di kawasan kaya nitrat)',
      'University of Florida IFAS Citrus REC · Kerosakan banjir (3+ hari tepu air; akar mati; pucuk baru pucat; Phytophthora)',
      'Oklahoma State University Extension · Punca dan kesan keasidan tanah (aluminium di bawah pH 5.5; akar rosak; ammonium mengasidkan)',
      'Virginia Cooperative Extension SPES-39 · Potensi larut lesap N (N di permukaan dihanyutkan hujan lebat; pembajaan berperingkat)',
      'University of New Hampshire Extension · Membaja pokok buah (tabur di bawah garis titisan, 18 inci dari batang)'
    ]
  }
};
