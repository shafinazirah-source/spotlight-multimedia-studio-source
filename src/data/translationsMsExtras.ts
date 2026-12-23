import type { FlipCardTerm, QuizQuestion, SoftwareRecommendation } from '../types/curriculum';

export const FLIP_CARDS_MS: Record<
  string,
  { term: string; definition: string; simpleExplanation: string; practicalExample: string }
> = {
  'fc-1-1': {
    term: 'Multimedia',
    definition: 'Mempersembahkan teks, grafik, video, animasi dan bunyi melalui penggunaan komputer.',
    simpleExplanation: 'Menggabungkan perkataan, gambar, klip bergerak dan muzik supaya projek kelihatan hidup serta menarik.',
    practicalExample: 'Pembentangan sains sekolah yang mempunyai tajuk WordArt, foto, kesan bunyi dan video eksperimen ringkas.',
  },
  'fc-1-2': {
    term: 'WYSIWYG',
    definition: 'Singkatan bagi "What You See Is What You Get"—membolehkan anda melihat di skrin rupa sebenar dokumen apabila dicetak.',
    simpleExplanation: 'Tiada kejutan semasa mencetak! Monitor anda memaparkan halaman sama seperti helaian kertas sebenar.',
    practicalExample: 'Menyemak panduan susun atur biru dan jidar dalam Microsoft Publisher sebelum menghantar risalah ke pencetak.',
  },
  'fc-1-3': {
    term: 'Pasteboard (Papan Tampal)',
    definition: 'Kawasan kelabu di luar tepi halaman penerbitan untuk memegang grafik, teks atau item lain sebelum disusun ke halaman.',
    simpleExplanation: 'Bayangkan ia seperti meja seni digital di sekeliling kertas—item di situ kekal selamat dan tidak akan tercetak.',
    practicalExample: 'Meletakkan dua ikon kucing clip-art di atas pasteboard kelabu sambil memilih mana yang paling sesuai.',
  },
  'fc-1-4': {
    term: 'WordArt & Pemegang (Handles)',
    definition: 'WordArt ialah teks yang dilengkungkan menjadi bentuk hiasan khas; Handles ialah 8 bulatan putih di sisi dan penjuru untuk mengubah saiz objek.',
    simpleExplanation: 'WordArt menukar tajuk biasa kepada sepanduk melengkung, manakala bulatan putih membolehkan anda membesarkan atau mengecilkan kotak.',
    practicalExample: 'Menyeret pemegang penjuru tajuk WordArt melengkung supaya muat kemas di dalam panduan atas.',
  },
  'fc-2-1': {
    term: 'Portrait vs. Landscape',
    definition: 'Orientasi Portrait ialah menegak (lebih tinggi daripada lebar); orientasi Landscape ialah mendatar (lebih lebar daripada tinggi).',
    simpleExplanation: 'Portrait berdiri tegak seperti pintu; Landscape terbaring melebar seperti skrin pawagam.',
    practicalExample: 'Menukar Page Setup ke Landscape supaya tiga penanda buku 2" x 6" muat bersebelahan di atas satu helaian.',
  },
  'fc-2-2': {
    term: 'Clipboard (Papan Keratan)',
    definition: 'Tempat halimunan dalam memori komputer untuk menyimpan teks atau grafik yang disalin buat sementara waktu.',
    simpleExplanation: 'Salin sekali dengan Ctrl+C dan Clipboard mengingatinya supaya anda boleh tampal (Ctrl+V) seberapa banyak kali!',
    practicalExample: 'Menyalin satu segi empat penanda buku sekali dan menampalnya dua kali untuk menghasilkan tiga penanda buku serupa.',
  },
  'fc-2-3': {
    term: 'Free Rotate (Putar Bebas)',
    definition: 'Alat bar Standard yang menukar 8 pemegang putih kepada bulatan hijau supaya objek boleh diputar 360°.',
    simpleExplanation: 'Klik Free Rotate dan seret titik hijau penjuru untuk mencondongkan kotak teks atau bentuk pada sebarang sudut.',
    practicalExample: 'Mencondongkan perkataan hobi pada sudut 15° dan -12° di atas penanda buku tersuai.',
  },
  'fc-2-4': {
    term: 'Crop & Washout',
    definition: 'Crop memotong bahagian luar foto yang tidak diingini; Washout menghasilkan versi foto yang dicerahkan.',
    simpleExplanation: 'Crop membuang latar berlebihan seperti gunting digital, manakala Washout melembutkan foto supaya teks gelap mudah dibaca.',
    practicalExample: 'Memotong foto kepada saiz 2" x 6", meletakkan kesan Washout dan menulis puisi gelap dengan jelas di atasnya.',
  },
  'fc-3-1': {
    term: 'Skema Warna & Skema Fon',
    definition: 'Color Scheme mengemas kini semua warna isian dan fon dalam penerbitan; Font Scheme menetapkan pasangan fon Major dan Minor yang serasi.',
    simpleExplanation: 'Satu klik memberikan keseluruhan kad atau kalendar palet warna seragam serta padanan fon tajuk dan isi.',
    practicalExample: 'Menggunakan Skema Warna Magenta pastel pada keempat-empat panel kad ucapan Terima Kasih.',
  },
  'fc-3-2': {
    term: 'Kad Ucapan Lipat Empat',
    definition: 'Kad prareka bentuk yang dicetak pada satu helaian kertas surat dan dilipat empat, disunting merentasi 4 panel: Front, Inside Left, Inside Right, Back.',
    simpleExplanation: 'Empat butang panel di bawah skrin membolehkan anda mereka bentuk bahagian luar dan dalam kad berlipat.',
    practicalExample: 'Memilih Suggested Verse di panel Inside Right dan menyesuaikannya untuk guru kesayangan.',
  },
  'fc-3-3': {
    term: 'Schedule of Events & Ctrl+Shift+X',
    definition: 'Schedule of Events menyenaraikan peringatan kalendar penting; Ctrl+Shift+X memadam kotak teks dipilih berserta isinya.',
    simpleExplanation: 'Buang kotak maklumat contoh templat dengan pantas menggunakan Ctrl+Shift+X supaya ruang untuk tarikh dan foto lebih luas.',
    practicalExample: 'Memadam kotak templat yang tidak digunakan pada kalendar bulanan dan menambah sasaran membaca dalam Schedule of Events.',
  },
  'fc-3-4': {
    term: 'Bar Navigasi (Navigation Bar)',
    definition: 'Sekumpulan hiperpautan (menegak atau di bawah) yang membolehkan pelawat laman web bergerak antara halaman atau pautan luar.',
    simpleExplanation: 'Butang menu boleh klik bagi laman web anda—ditambah pula kemas kini logo laman akan dikemas kini automatik di setiap halaman!',
    practicalExample: 'Memautkan halaman Home, Projects List, Employee List dan Related Links dalam Easy Web Site Builder.',
  },
  'fc-4-1': {
    term: 'Storyboard (Papan Cerita)',
    definition: 'Draf kasar yang merangka urutan adegan projek multimedia dengan kotak besar untuk klip/foto dan kotak kecil untuk peralihan.',
    simpleExplanation: 'Ibarat menyusun panel komik mengikut urutan supaya anda dapat melihat keseluruhan aliran filem dari mula hingga akhir.',
    practicalExample: 'Menyeret Klip Video 5, Foto Budak 1 dan Klip Video 2 ke atas Storyboard mengikut urutan.',
  },
  'fc-4-2': {
    term: 'Timeline (Garis Masa)',
    definition: 'Memaparkan masa tepat merentasi trek Video, Transition, Audio, Audio/Music dan Title Overlay (dikembangkan melalui "+" di sebelah Video).',
    simpleExplanation: 'Paparan jam randik filem anda yang menunjukkan setiap trek video, bunyi dan teks disusun mendatar mengikut masa.',
    practicalExample: 'Mengembangkan Timeline untuk menyelaraskan muzik Beethoven pada trek Audio/Music.',
  },
  'fc-4-3': {
    term: 'Klip Video & Collections',
    definition: 'Klip ialah bahagian kecil video yang terhasil setiap kali kamera mula dan berhenti merakam; Collections menyusun video, gambar dan audio berasingan.',
    simpleExplanation: 'Asingkan video, foto dan lagu ke dalam folder berlainan supaya kerja penyuntingan teratur dan pantas.',
    practicalExample: 'Klik kanan Collections untuk membina folder "Pictures" dan "Audio" berasingan sebelum mengimport bahan.',
  },
  'fc-4-4': {
    term: 'Peraturan Hak Cipta 30s / 10%',
    definition: 'Garis panduan penggunaan saksama yang hanya membenarkan 30 saat atau 10% daripada lagu berhak cipta—mana yang lebih pendek—tanpa kebenaran.',
    simpleExplanation: 'Sentiasa pilih angka yang lebih kecil! Untuk lagu 200 saat, 10% ialah 20 saat (kurang daripada 30s), maka hadnya ialah 20 saat.',
    practicalExample: 'Menyemak tempoh lagu sebelum memotong muzik latar bagi dokumentari sekolah.',
  },
  'fc-5-1': {
    term: 'Membelah Klip Video (Splitting)',
    definition: 'Memotong klip video kepada dua atau lebih klip berasingan pada bingkai tepat menggunakan Next Frame dan butang Split.',
    simpleExplanation: 'Langkah bingkai demi bingkai hingga saat yang ingin dipotong, tekan Split dan padam separuh yang tidak diingini.',
    practicalExample: 'Melangkah ke 0:00:26.73 dalam Klip 3, klik Split dan tekan Delete pada rakaman tidak terpakai.',
  },
  'fc-5-2': {
    term: 'Kesan Video & Bintang Biru',
    definition: 'Kesan Video menentukan cara klip, gambar atau teks dipaparkan (cth. Slow Down, Half atau Fade In). Bintang biru muncul pada klip.',
    simpleExplanation: 'Kesan mengubah cara satu klip dimainkan—dan bintang kecil di penjuru kiri bawah bertukar biru sebagai pengesahan!',
    practicalExample: 'Menyeret Slow Down, Half dan Fade Out, To Black ke klip akhir sehingga dua bintang biru kelihatan.',
  },
  'fc-5-3': {
    term: 'Peralihan Video (Transition)',
    definition: 'Mengawal bagaimana filem dimainkan dari satu klip video atau gambar ke klip seterusnya (Windows Movie Maker mempunyai 60 peralihan).',
    simpleExplanation: 'Peralihan seperti Circle dan Fan In ialah jambatan visual yang menyambung Adegan A ke Adegan B dengan lancar.',
    practicalExample: 'Menyeret peralihan Circle dan Fan In ke dalam kotak kecil di antara klip pada Storyboard.',
  },
  'fc-5-4': {
    term: 'Aras Audio & Kredit',
    definition: 'Set Audio Levels mengimbangi trek Video berbanding Audio/Music; Credits ialah teks penutup yang menamakan individu terlibat.',
    simpleExplanation: 'Potong muzik dengan anak panah merah dua hala, laraskan aras bunyi supaya muzik jelas dan paparkan kredit penutup!',
    practicalExample: 'Memotong muzik ke 0:01:00.00, menambah kredit "Terima kasih kerana menonton!" dan mengeksport melalui Finish Movie.',
  },
};

export const QUIZZES_MS: Record<
  string,
  { question: string; options: string[]; sourceLabel: string; explanation: string }
> = {
  'ch1-q1': {
    question: 'Dalam Spotlight On Multimedia and Publications, apakah maksud akronim WYSIWYG?',
    options: [
      'What You See Is What You Get',
      'Where You Save Is Where You Go',
      'Windows Yield Sharp Interactive Web Graphics',
      'Write Your Story In Word Graphics',
    ],
    sourceLabel: 'Buku Teks Asal',
    explanation: 'Daripada Pelajaran 1-1: WYSIWYG ("What You See Is What You Get") bermaksud paparan skrin menyerupai helaian kertas supaya anda dapat melihat rupa dokumen sebelum dicetak.',
  },
  'ch1-q2': {
    question: 'Apakah kawasan kelabu di luar sempadan halaman penerbitan yang digunakan untuk memegang grafik atau teks sebelum diletakkan?',
    options: ['Layout guide', 'Pasteboard', 'Title bar', 'Scroll bar'],
    sourceLabel: 'Buku Teks Asal',
    explanation: 'Daripada Pelajaran 1-1: Pasteboard ialah ruang kelabu sementara di luar jidar halaman tempat bahan diletakkan tanpa dicetak.',
  },
  'ch1-q3': {
    question: 'Kekunci manakah menukar paparan antara halaman penuh dan zum 100%, serta apakah berlaku apabila kekunci Shift ditahan semasa melukis oval?',
    options: [
      'F5 menukar zum; Shift menghasilkan oval putus-putus',
      'F9 menukar zum; Shift menghasilkan bulatan sempurna',
      'F1 menukar zum; Shift menukar warna isian',
      'F9 menukar zum; Shift memadam pemegang oval',
    ],
    sourceLabel: 'Buku Teks Asal',
    explanation: 'Daripada Pelajaran 1-2: Menekan F9 bertukar antara halaman penuh dan zum 100%, manakala menahan Shift semasa melukis dengan alat Oval menghasilkan bulatan sempurna.',
  },
  'ch1-q4': {
    question: 'Bilakah anda patut memilih "Save As" berbanding "Save"?',
    options: [
      'Hanya apabila mencetak penerbitan di atas kad tebal',
      'Apabila mahu menukar nama fail atau lokasi sambil mengekalkan fail asal tanpa berubah',
      'Setiap kali anda menambah satu perkataan dalam kotak teks',
      'Apabila anda ingin memadam semua pemegang bentuk',
    ],
    sourceLabel: 'Buku Teks Asal',
    explanation: 'Daripada Pelajaran 1-2: Save menimpa fail sedia ada dengan nama sama, manakala Save As menyimpan salinan baharu dengan nama atau folder lain sambil memelihara fail asal.',
  },
  'ch1-q5': {
    question: 'Aplikasi moden manakah sesuai dipadankan dengan konsep Pelajaran 1-2 untuk membina risalah, kotak teks dan bentuk vektor terus di pelayar web?',
    options: ['Audacity', 'Canva', 'Windows Media Player', 'Notepad'],
    sourceLabel: 'Nota Tambahan',
    explanation: 'Daripada Nota Tambahan: Canva membawa alat penerbitan meja seperti kotak teks, templat, panduan jajaran dan bentuk grafik ke dalam studio moden.',
  },
  'ch2-q1': {
    question: 'Apakah perbezaan antara orientasi halaman Portrait dan Landscape?',
    options: [
      'Portrait lebih lebar daripada tinggi; Landscape lebih tinggi daripada lebar',
      'Portrait lebih tinggi daripada lebar (menegak); Landscape lebih lebar daripada tinggi (mendatar)',
      'Portrait hanya dicetak hitam putih; Landscape dicetak berwarna',
      'Portrait untuk video; Landscape hanya untuk jadual',
    ],
    sourceLabel: 'Buku Teks Asal',
    explanation: 'Daripada Pelajaran 2-1: Orientasi Portrait bermaksud kertas menegak dan lebih tinggi daripada lebarnya; Landscape bermaksud kertas diletakkan mengiring dan lebih lebar.',
  },
  'ch2-q2': {
    question: 'Apabila anda menyalin objek atau teks menggunakan Ctrl+C, di manakah ia disimpan sementara di dalam komputer dan berapa kali ia boleh ditampal?',
    options: [
      'Dalam Recycle Bin; sekali sahaja',
      'Di atas Pasteboard; dua kali',
      'Dalam Clipboard; tidak terhad bilangannya',
      'Pada Title Bar; lima kali',
    ],
    sourceLabel: 'Buku Teks Asal',
    explanation: 'Daripada Pelajaran 2-1: Item yang disalin disimpan sementara dalam memori Clipboard dan boleh ditampal berulang kali tanpa had menggunakan Ctrl+V.',
  },
  'ch2-q3': {
    question: 'Apabila anda menekan butang Free Rotate pada kotak teks yang dipilih, apakah berlaku kepada lapan pemegang bulatan putihnya?',
    options: [
      'Ia hilang sepenuhnya',
      'Ia bertukar menjadi bulatan hijau yang membolehkan putaran 360 darjah',
      'Ia bertukar menjadi garisan hitam pemotong yang tebal',
      'Ia mengunci saiz fon kepada 12 pt',
    ],
    sourceLabel: 'Buku Teks Asal',
    explanation: 'Daripada Pelajaran 2-1: Mengklik Free Rotate menukar pemegang putih kepada bulatan hijau supaya anda dapat memutar objek 360 darjah secara bebas.',
  },
  'ch2-q4': {
    question: 'Dalam Pelajaran 2-2, apakah perbezaan antara memotong foto (Crop) dan menukar warnanya kepada "Washout"?',
    options: [
      'Crop memotong tepi foto yang tidak dikehendaki; Washout mencerahkan foto',
      'Crop menukar foto kepada hitam putih; Washout memutar 90 darjah',
      'Crop membesarkan fon; Washout menghantar teks ke belakang gambar',
      'Kedua-dua alat melakukan fungsi yang sama',
    ],
    sourceLabel: 'Buku Teks Asal',
    explanation: 'Daripada Pelajaran 2-2: Crop membuang bahagian tepi luar foto menggunakan pemegang hitam, manakala Washout mencerahkan foto supaya teks di atasnya mudah dibaca.',
  },
  'ch2-q5': {
    question: 'Mengapakah pereka menggunakan Lapisan ("Send to Back" / "Bring to Front") dalam alat seperti Microsoft Publisher, Canva atau Adobe Photoshop?',
    options: [
      'Untuk memadam gambar tersembunyi secara kekal dari cakera keras',
      'Untuk mengawal kotak teks, bentuk dan foto latar mana berada di atas agar teks kekal jelas dibaca',
      'Untuk menukar halaman Landscape kepada hamparan data Portrait',
      'Untuk memampatkan bentuk gelombang audio kepada fail MP3',
    ],
    sourceLabel: 'Buku Teks + Nota Aplikasi',
    explanation: 'Daripada Pelajaran 2-2 & Nota Aplikasi: Susunan lapisan memastikan foto latar berada di belakang kotak teks dan bukannya menutup perkataan.',
  },
  'ch3-q1': {
    question: 'Bagaimanakah kad ucapan lalai dilipat dalam Microsoft Publisher, dan berapakah ikon panel muncul di bahagian bawah skrin?',
    options: [
      'Dilipat tiga; 3 panel',
      'Dilipat empat di atas sehelai kertas saiz surat; 4 panel (front, inside left, inside right, back)',
      'Dilipat dua pada kertas legal; 2 panel',
      'Susun atur poster tanpa lipatan; 1 panel',
    ],
    sourceLabel: 'Buku Teks Asal',
    explanation: 'Daripada Pelajaran 3-1: Kad ucapan lalai menggunakan satu helaian kertas surat yang dilipat empat, diwakili oleh empat ikon panel di bahagian bawah skrin.',
  },
  'ch3-q2': {
    question: 'Apakah berlaku apabila anda memilih Color Scheme berbanding Font Scheme dalam penerbitan prareka bentuk?',
    options: [
      'Color Scheme menukar semua warna isian dan fon di seluruh rekaan; Font Scheme menetapkan pasangan fon major dan minor yang sepadan',
      'Color Scheme hanya menukar foto kepada kelabu; Font Scheme memadam kotak teks',
      'Kedua-duanya hanya berfungsi pada Halaman 1 sahaja',
      'Color Scheme melaras aras audio; Font Scheme mengubah saiz jadual',
    ],
    sourceLabel: 'Buku Teks Asal',
    explanation: 'Daripada Pelajaran 3-1 & 3-2: Color Scheme mengemas kini warna bersepadu di seluruh penerbitan, manakala Font Scheme menetapkan pasangan fon Major dan Minor.',
  },
  'ch3-q3': {
    question: 'Dalam Pelajaran 3-2 (Kalendar), pintasan papan kekunci manakah memadam keseluruhan kotak teks yang dipilih berserta isinya sekali gus?',
    options: ['Ctrl + S', 'Ctrl + Shift + X', 'Alt + F4', 'Ctrl + A'],
    sourceLabel: 'Buku Teks Asal',
    explanation: 'Daripada Pelajaran 3-2: Menahan Ctrl dan Shift lalu menekan X memadam kotak teks yang tidak diperlukan berserta kandungannya.',
  },
  'ch3-q4': {
    question: 'Dalam Pelajaran 3-3 (Laman Web), apakah itu "navigation bar" dan apakah berlaku apabila logo dikemas kini pada laman web berbilang halaman?',
    options: [
      'Bar skrol untuk zum; logo hanya berubah di halaman terakhir',
      'Sekumpulan hiperpautan untuk bergerak antara halaman web; mengemas kini logo mengemas kininya secara automatik di semua halaman',
      'Alat memotong foto; logo bertukar menjadi tajuk WordArt',
      'Jadual tarikh kalendar; logo dipadam daripada laman',
    ],
    sourceLabel: 'Buku Teks Asal',
    explanation: 'Daripada Pelajaran 3-3: Navigation bar ialah kumpulan hiperpautan untuk menavigasi halaman, dan mengemas kini logo akan menyelaraskannya di setiap halaman.',
  },
  'ch3-q5': {
    question: 'Platform reka bentuk moden manakah membolehkan pelajar membina susun atur web berbilang halaman dengan komponen berkongsi seperti bar navigasi dan logo?',
    options: ['Figma', 'Audacity', 'Windows XP Calculator', 'WinZip'],
    sourceLabel: 'Nota Tambahan',
    explanation: 'Daripada Nota Tambahan: Figma menggunakan komponen boleh guna semula supaya perubahan pada logo induk atau bar navigasi tersebar ke semua halaman.',
  },
  'ch4-q1': {
    question: 'Dalam Windows Movie Maker, apakah perbezaan antara Storyboard dengan Timeline?',
    options: [
      'Storyboard memaparkan kotak urutan adegan sebagai draf kasar; Timeline memaparkan tempoh tepat dan trek untuk video, audio/muzik serta tajuk',
      'Storyboard hanya menyimpan audio; Timeline hanya mencetak kad ucapan',
      'Storyboard untuk simpan ke CD; Timeline untuk memadam fail',
      'Tiada perbezaan antara kedua-duanya',
    ],
    sourceLabel: 'Buku Teks Asal',
    explanation: 'Daripada Pelajaran 4-1: Storyboard merangka urutan adegan dan peralihan, manakala Timeline memaparkan masa tepat merentasi trek Video, Transition, Audio, Audio/Music dan Title Overlay.',
  },
  'ch4-q2': {
    question: 'Dalam penyuntingan video, apakah maksud "klip" (clip)?',
    options: [
      'Penanda buku bercetak bertali',
      'Bahagian kecil video yang terhasil setiap kali kamera mula dan berhenti merakam',
      'Sekumpulan hiperpautan laman web',
      'Sempadan kelabu di luar halaman',
    ],
    sourceLabel: 'Buku Teks Asal',
    explanation: 'Daripada Pelajaran 4-2: Setiap kali kamera video mula dan berhenti merakam—atau apabila video dipecahkan—bahagian kecil itu dipanggil klip.',
  },
  'ch4-q3': {
    question: 'Mengikut petunjuk undang-undang hak cipta dalam Pelajaran 4-2, berapakah banyak lagu berhak cipta boleh digunakan dalam projek multimedia tanpa keizinan?',
    options: [
      'Sehingga 3 minit atau 50% lagu',
      'Hanya 30 saat atau 10% daripada lagu—mana yang lebih pendek',
      'Mana-mana lagu penuh asalkan muzik klasik',
      'Sehingga 2 minit tanpa mengira panjang lagu',
    ],
    sourceLabel: 'Buku Teks Asal',
    explanation: 'Daripada Pelajaran 4-2: Garis panduan hak cipta membenarkan hanya 30 saat atau 10% lagu—mana yang lebih pendek—tanpa memohon kebenaran.',
  },
  'ch4-q4': {
    question: 'Mengapakah Pelajaran 4-2 menyuruh anda membina folder Collections berasingan (seperti Pictures dan Audio) sebelum mengimport media?',
    options: [
      'Untuk memastikan foto, fail audio dan klip video teratur agar tidak bercampur aduk semasa menyunting',
      'Kerana Movie Maker tidak dapat mengimport foto kecuali ditukar kepada WordArt',
      'Untuk menggandakan kelantangan semua runut bunyi secara automatik',
      'Untuk mengunci storyboard supaya klip tidak boleh disusun semula',
    ],
    sourceLabel: 'Buku Teks + Nota Aplikasi',
    explanation: 'Daripada Pelajaran 4-2 & Nota Aplikasi: Menyusun media dalam folder berasingan mengelakkan kekeliruan semasa menyunting banyak klip.',
  },
  'ch4-q5': {
    question: 'Butang manakah pada panel Storyboard mengembalikan penunjuk pratonton terus ke permulaan filem?',
    options: ['Split Clip', 'Rewind Storyboard', 'Show Timeline', 'Set Audio Levels'],
    sourceLabel: 'Buku Teks Asal',
    explanation: 'Daripada Pelajaran 4-3: Mengklik Rewind Storyboard melompat kembali ke permulaan projek sebelum menekan Play Storyboard.',
  },
  'ch5-q1': {
    question: 'Apakah itu "splitting" klip video dan bagaimanakah anda memeriksa bingkai tepat sebelum membuat potongan?',
    options: [
      'Menyalin klip ke clipboard; guna F9',
      'Memotong video menjadi dua atau lebih klip berasingan; langkah bingkai demi bingkai dengan Next Frame dan klik Split',
      'Menukar klip kepada kelabu; guna Format Picture',
      'Memperlahankan audio; guna Set Audio Levels',
    ],
    sourceLabel: 'Buku Teks Asal',
    explanation: 'Daripada Pelajaran 5-1: Splitting membahagikan satu klip kepada klip berasingan pada bingkai semasa menggunakan Next Frame sebelum menekan Split.',
  },
  'ch5-q2': {
    question: 'Bagaimanakah Windows Movie Maker menandakan bahawa Kesan Video (seperti Slow Down, Half atau Fade In) telah ditambah pada klip di storyboard?',
    options: [
      'Klip bertukar merah terang',
      'Bintang kecil di penjuru kiri bawah klip bertukar menjadi warna biru',
      'Lapan bulatan hijau muncul di sekeliling skrin pratonton',
      'Ikon kalendar muncul pada bar menu',
    ],
    sourceLabel: 'Buku Teks Asal',
    explanation: 'Daripada Pelajaran 5-1: Klip bermula dengan bintang garis luar; apabila kesan video ditambah, bintang itu bertukar biru (dua bintang biru muncul jika dua kesan ditambah).',
  },
  'ch5-q3': {
    question: 'Apakah tujuan Peralihan Video (Video Transition seperti Circle atau Fan In)?',
    options: [
      'Mengawal cara filem dimainkan dari satu klip video atau gambar ke klip seterusnya',
      'Menukar kad ucapan menjadi bar navigasi laman web',
      'Memadam trek audio yang tidak diingini secara kekal',
      'Mencetak storyboard di atas kad tebal',
    ],
    sourceLabel: 'Buku Teks Asal',
    explanation: 'Daripada Pelajaran 5-1: Peralihan mengawal bagaimana satu klip atau gambar bertukar lancar ke klip seterusnya.',
  },
  'ch5-q4': {
    question: 'Semasa memotong klip audio pada Timeline dalam Pelajaran 5-2, penunjuk tetikus bertukar menjadi bentuk apa di hujung muzik, dan apakah paparan "Credits"?',
    options: [
      'Anak panah putih; Credits memaparkan harga filem',
      'Anak panah merah dua hala; Credits ialah barisan teks di penghujung filem yang menamakan pembuat produksi',
      'Bulatan putar hijau; Credits ialah gelombang bunyi muzik latar',
      'Anak panah empat arah; Credits ialah tajuk pembukaan sahaja',
    ],
    sourceLabel: 'Buku Teks Asal',
    explanation: 'Daripada Pelajaran 5-2: Mengarahkan tetikus ke hujung audio menunjukkan anak panah merah dua hala untuk memotong tempohnya, dan Credits menyenaraikan pencipta di akhir filem.',
  },
  'ch5-q5': {
    question: 'Aplikasi penyuntingan video moden manakah sesuai melaksanakan tugasan Pelajaran 5-1 & 5-2 seperti pemotongan tepat, peralihan, adunan audio dan tajuk beranimasi?',
    options: [
      'CapCut, Adobe Premiere Pro dan DaVinci Resolve',
      'Microsoft Excel dan Notepad',
      'Adobe Illustrator dan WinZip',
      'Microsoft Publisher dan Paint sahaja',
    ],
    sourceLabel: 'Nota Tambahan',
    explanation: 'Daripada Nota Tambahan: CapCut, Adobe Premiere Pro dan DaVinci Resolve ialah penyunting video moden bagi pemotongan bingkai tepat, kesan, peralihan, adunan audio dan kredit.',
  },
};

export const SOFTWARE_APPS_MS: Record<
  string,
  { category: string; usedFor: string; features: string[]; relatedTopic: string; practicalExample: string }
> = {
  publisher: {
    category: 'Penerbitan Meja (Desktop Publishing)',
    usedFor: 'Membina susun atur cetakan dan digital berasaskan halaman seperti risalah, kad ucapan, kalendar, penanda buku dan laman web ringkas.',
    features: ['Kanvas halaman WYSIWYG & panduan susun atur biru', 'Ruang simpanan Pasteboard & bar alat Objects', 'Templat Kad Ucapan, Kalendar & Web prareka bentuk'],
    relatedTopic: 'Bab 1, 2 & 3 — Bar Alat Objects, Persediaan Halaman & Templat Prareka Bentuk',
    practicalExample: 'Menyusun kad terima kasih 4 panel di atas sehelai kertas surat menggunakan Skema Warna dan Skema Fon.',
  },
  word: {
    category: 'Reka Bentuk Dokumen & Penerbitan',
    usedFor: 'Memformat dokumen teks berstruktur, nota ucapan, surat berita, jadual dan risalah ringkas menggunakan WordArt dan bentuk.',
    features: ['Kotak teks, jadual & tajuk WordArt', 'Tema Warna & Fon terbina dalam', 'Kawalan orientasi halaman (Portrait & Landscape)'],
    relatedTopic: 'Bab 1 & 3 — Pemformatan Teks, WordArt & Kad/Surat Prareka Bentuk',
    practicalExample: 'Mereka bentuk jemputan acara sekolah menggunakan tajuk WordArt, pasangan fon dan foto berbingkai.',
  },
  canva: {
    category: 'Reka Bentuk Grafik Awan',
    usedFor: 'Mereka bentuk poster moden, grafik media sosial, kalendar, kad ucapan, pembentangan dan laman web pantas dengan templat seret-dan-lepas.',
    features: ['Ribuan templat penerbitan prareka bentuk', 'Kotak teks, bentuk & panduan jajaran seret-dan-lepas', 'Kawalan pemotongan foto, grayscale & ketelusan'],
    relatedTopic: 'Bab 1, 2 & 3 — Susun Atur, Kotak Teks, Pemotongan Foto & Templat',
    practicalExample: 'Memilih templat poster acara sekolah, menukar palet warna dan memotong foto pelajar agar muat bingkai.',
  },
  photoshop: {
    category: 'Penyuntingan Imej Raster',
    usedFor: 'Menyunting foto, memotong imej, mengenakan kesan grayscale/washout/warna serta mengurus komposisi berbilang lapisan.',
    features: ['Alat Crop & Frame tidak merosakkan foto asal', 'Panel Lapisan (Bring to Front / Send to Back)', 'Pelarasan Grayscale, Washout, Kecerahan & Warna'],
    relatedTopic: 'Bab 1 & 2 — Grafik Digital, Pemotongan Foto, Susunan Lapisan & Pewarnaan Semula',
    practicalExample: 'Menukar foto latar bercontras tinggi kepada kesan washout lembut supaya teks gelap kekal jelas dibaca.',
  },
  illustrator: {
    category: 'Grafik Vektor & Tipografi',
    usedFor: 'Melukis bentuk vektor tajam, logo, gelembung dialog, tipografi tersuai dan ilustrasi boleh skala yang tidak pecah apabila dibesarkan.',
    features: ['Bentuk geometri tepat dengan kekunci Shift', 'Putaran bebas 360° & transformasi saiz tepat', 'Tipografi melengkung & logo vektor tersuai'],
    relatedTopic: 'Bab 1 & 2 — Bentuk Vektor, Geometri Shift & Putaran Teks',
    practicalExample: 'Mereka bentuk logo kelab sekolah dengan bulatan sempurna, garisan lurus dan tipografi melengkung.',
  },
  powerpoint: {
    category: 'Pembentangan Multimedia',
    usedFor: 'Menggabungkan teks, gambar, bentuk, animasi, audio dan klip video ke dalam slaid pembentangan multimedia berstruktur.',
    features: ['Objek slaid, WordArt & bentuk AutoShape', 'Susunan lapisan (Bring Forward / Send Backward)', 'Audio terbenam, klip video & peralihan slaid'],
    relatedTopic: 'Bab 1 — Menggabungkan Teks, Grafik, Bunyi & Animasi',
    practicalExample: 'Membina pembentangan pameran sains dengan tajuk WordArt, rajah berlabel dan klip video demonstrasi.',
  },
  figma: {
    category: 'Reka Bentuk UI & Susun Atur Web',
    usedFor: 'Mereka bentuk rangka dawai laman web interaktif, komponen logo bersama, bar navigasi dan sistem tipografi skrin.',
    features: ['Komponen logo induk & navigasi boleh guna semula', 'Prototaip laman web berbilang halaman interaktif', 'Token gaya Warna & Fon yang konsisten'],
    relatedTopic: 'Bab 3 (Pelajaran 3-3) — Susun Atur Laman Web & Bar Navigasi',
    practicalExample: 'Membina komponen logo pengepala dan bar navigasi sekolah yang dikemas kini automatik di setiap halaman.',
  },
  moviemaker: {
    category: 'Penyuntingan Video Permulaan',
    usedFor: 'Mengimport klip video, menyusun adegan di storyboard atau timeline, menambah peralihan, kesan, muzik dan tajuk/kredit.',
    features: ['Storyboard & Timeline berbilang trek', '60 peralihan & kesan visual terbina dalam', 'Eksport Finish Movie ke Komputer, Web atau CD'],
    relatedTopic: 'Bab 4 & 5 — Storyboard, Timeline, Pemotongan Klip, Kesan & Eksport',
    practicalExample: 'Menyusun klip keluarga dan foto di storyboard, menambah peralihan Fan In dan mengeksport video siap.',
  },
  premiere: {
    category: 'Penyuntingan Video Profesional',
    usedFor: 'Penyuntingan timeline berbilang trek yang tepat, pemotongan bingkai, penggredan warna, adunan audio, tajuk gerakan dan eksport 4K.',
    features: ['Pemotongan tepat bingkai demi bingkai', 'Adunan Video, Audio & Tajuk berbilang trek', 'Kesan, peralihan profesional & eksport 4K'],
    relatedTopic: 'Bab 4 & 5 — Timeline Berbilang Trek, Pemotongan Bingkai & Aras Audio',
    practicalExample: 'Memotong temu bual dokumentari pada bingkai tepat, mengimbangi suara latar dengan muzik dan menambah kredit penutup.',
  },
  capcut: {
    category: 'Video Pendek & Web Moden',
    usedFor: 'Pemotongan pantas, kesan video terbina dalam, peralihan lancar, kapsyen automatik dan pemotongan muzik untuk projek sekolah.',
    features: ['Pemotongan klip satu klik & kawalan kelajuan', 'Pelbagai kesan visual & peralihan adegan', 'Pemotongan muzik & tajuk teks beranimasi'],
    relatedTopic: 'Bab 4 & 5 — Membelah Klip, Kesan Video, Peralihan & Lapisan Teks',
    practicalExample: 'Membuang kesilapan rakaman daripada treler buku 60 saat, mengenakan kesan gerak perlahan dan tajuk beranimasi.',
  },
  davinci: {
    category: 'Suntingan Filem & Warna/Audio',
    usedFor: 'Penyuntingan timeline gred studio, peralihan optik, pengadun audio Fairlight dan kemasan warna sinematik.',
    features: ['Halaman suntingan Cut & Edit', 'Pengadun audio berbilang trek Fairlight', 'Penggredan warna berkualiti tinggi & eksport filem'],
    relatedTopic: 'Bab 4 & 5 — Trek Video/Audio, Peralihan & Kemasan Akhir',
    practicalExample: 'Menambah pudar masuk dari hitam pada filem pendek pelajar, mengadun dialog dengan muzik dan mengeksport MP4.',
  },
  audacity: {
    category: 'Rakaman & Pemotongan Audio',
    usedFor: 'Merakam suara penceritaan, memotong lagu latar kepada tempoh tepat dan mengimbangi aras bunyi sebelum dimasukkan ke penyunting video.',
    features: ['Pemotongan bentuk gelombang & had klip 30s/10%', 'Penormalan kelantangan & kesan pudar keluar', 'Eksport WAV & MP3 untuk timeline video'],
    relatedTopic: 'Bab 4 & 5 — Mengimport Audio, Had Hak Cipta 30s/10% & Aras Bunyi',
    practicalExample: 'Memotong muzik latar kepada 1 minit dengan kesan pudar keluar lembut agar muat di bawah kredit penutup.',
  },
};

export function getLocalizedFlipCard(card: FlipCardTerm, lang: 'en' | 'ms'): FlipCardTerm {
  if (lang === 'en') return card;
  const tr = FLIP_CARDS_MS[card.id];
  if (!tr) return card;
  return { ...card, ...tr };
}

export function getLocalizedQuizQuestion(q: QuizQuestion, lang: 'en' | 'ms'): QuizQuestion {
  if (lang === 'en') return q;
  const tr = QUIZZES_MS[q.id];
  if (!tr) return q;
  return { ...q, ...tr };
}

export function getLocalizedSoftwareApp(app: SoftwareRecommendation, lang: 'en' | 'ms'): SoftwareRecommendation {
  if (lang === 'en') return app;
  const tr = SOFTWARE_APPS_MS[app.id];
  if (!tr) return app;
  return { ...app, ...tr };
}
