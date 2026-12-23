import type { ChapterId, ChapterTheme, LessonData } from '../types/curriculum';

interface LessonTranslationMs {
  title: string;
  subtitle: string;
  objectives: string[];
  keyTerms: Array<{ definition: string }>;
  originalTextbook: {
    summary: string;
    sections: Array<{ heading: string; bullets: string[] }>;
    callouts: Array<{ type: string; text: string }>;
  };
  simpleExplanation: string;
  additionalNotes: {
    whatItMeans: string;
    whyItMatters: string;
    howItWorks: string;
    purpose: string;
    whereItIsUsed: string;
    practicalApplications: string[];
  };
  realLifeExamples: Array<{ title: string; context: string; description: string }>;
  bungaIntro: string;
}

interface ChapterTranslationMs {
  title: string;
  tagline: string;
  openingStory: string;
  lessons: Record<string, LessonTranslationMs>;
}

export const CHAPTERS_MS: Record<ChapterId, ChapterTranslationMs> = {
  ch1: {
    title: 'Pengenalan kepada Multimedia',
    tagline: 'Studio kreativiti digital meneroka susun atur WYSIWYG, bar alat dan objek digital.',
    openingStory:
      'Bayangkan kemeriahan sarkas tiga gelanggang: akrobat melayang di udara, lampu berwarna-warni bersilih ganti, muzik dimainkan dan kain rentang menghiasi pentas. Multimedia berfungsi dengan cara yang sama—menggabungkan teks, grafik, video, animasi dan bunyi melalui komputer untuk menghidupkan idea.',
    lessons: {
      '1-1': {
        title: 'Asas Multimedia',
        subtitle: 'Penerbitan meja, pratonton WYSIWYG, pasteboard, panduan susun atur dan bahagian tetingkap',
        objectives: [
          'Mentakrifkan multimedia, perisian penerbitan meja dan perisian penyuntingan video',
          'Memahami WYSIWYG serta mengenal pasti pasteboard dan garis panduan susun atur biru',
          'Meneroka bahagian tetingkap penerbitan: bar tajuk, bar menu, bar alat, pembaris, bar skrol dan koordinat',
        ],
        keyTerms: [
          { definition: 'Mempersembahkan teks, grafik, video, animasi dan bunyi melalui komputer.' },
          { definition: 'Singkatan bagi "What You See Is What You Get"—paparan di skrin sama seperti hasil cetakan akhir.' },
          { definition: 'Kawasan kelabu di luar sempadan halaman untuk meletakkan grafik atau teks buat sementara waktu sebelum disusun.' },
          { definition: 'Garisan biru yang menandakan jidar halaman (lazimnya satu inci dari tepi halaman).' },
          { definition: 'Label kecil yang muncul apabila tetikus menunjuk pada butang bar alat untuk menunjukkan namanya.' },
        ],
        originalTextbook: {
          summary:
            'Dalam Spotlight On Multimedia and Publications (Pelajaran 1-1), Jennifer Gipp memperkenalkan Microsoft Publisher sebagai alat penerbitan meja di mana ruang kerjanya menyerupai helaian kertas sebenar yang dikelilingi pasteboard dan bar navigasi.',
          sections: [
            {
              heading: 'Memulakan Penerbitan Kosong & WYSIWYG',
              bullets: [
                'Pilih Blank Publications -> Full Page (atau Postcard, Business Card, Banner, Poster, Web Page) daripada panel tugas.',
                'Skrin memaparkan helaian kertas dalam mod WYSIWYG ("What You See Is What You Get")—paparan di skrin sepadan dengan hasil cetakan sebenar.',
                'Segi empat biru di bahagian dalam menandakan layout guides (jidar halaman). Meletakkan elemen di luarnya berisiko terpotong semasa mencetak.',
                'Ruang kerja kelabu di sekeliling kertas ialah pasteboard, sesuai untuk menyimpan teks atau gambar sementara anda menyusun reka bentuk.',
              ],
            },
            {
              heading: 'Bahagian Tetingkap Penerbitan',
              bullets: [
                'Title Bar: Bar biru di bahagian atas yang menunjukkan nama dokumen, nama program serta butang Minimize, Maximize/Restore Down dan Close.',
                'Menu Bar: Barisan menu (File, Edit, View, Insert, Format, Tools dan lain-lain) yang membuka senarai arahan.',
                'Standard Toolbar: Pintasan untuk New, Open, Save, Print dan Print Preview.',
                'Formatting Toolbar: Pintasan untuk Styles, Font, Size, Bold/Italic, Alignment dan Color.',
                'Pembaris (atas & kiri dalam unit inci), Bar Skrol (kanan & bawah), serta penunjuk status di bawah: Bilangan Halaman, Koordinat Kedudukan Objek dan Saiz Objek.',
              ],
            },
          ],
          callouts: [
            { type: 'Tip & Trik', text: 'Klik kanan kawasan bar alat biru muda di bahagian atas skrin atau pilih View -> Toolbars untuk memaparkan bar alat yang hilang.' },
            { type: 'Maklumat Penting', text: 'Arahkan penunjuk tetikus ke mana-mana butang bar alat tanpa menekan klik untuk melihat ScreenTip yang menunjukkan nama tepatnya.' },
          ],
        },
        simpleExplanation:
          'Bayangkan anda menyusun keratan gambar di atas meja seni sebelum melekatkannya. Kertas putih di tengah ialah halaman akhir anda, garisan biru ialah sempadan selamat supaya pencetak tidak memotong perkataan, dan kawasan kelabu di sekeliling kertas ialah ruang meja anda untuk menyimpan bahan tambahan buat sementara.',
        additionalNotes: {
          whatItMeans:
            'Multimedia menggabungkan lima jenis media utama—teks, grafik, audio, video dan animasi—menjadi satu pengalaman interaktif. Perisian penerbitan meja (DTP) memberi kawalan tepat di mana setiap elemen visual diletakkan.',
          whyItMatters:
            'Memahami bahagian tetingkap (pembaris, panduan jidar, pasteboard dan bar alat) menjimatkan masa dan mengelakkan tajuk senget atau teks terpotong semasa mencetak.',
          howItWorks:
            'Program DTP memaparkan halaman menggunakan ukuran geometri sebenar (inci/piksel). Koordinat pada bar status menjejak kedudukan X/Y serta lebar dan tinggi tepat objek aktif.',
          purpose:
            'Memberi pelajar gambaran jelas bagaimana pratonton skrin, jidar selamat dan ruang simpanan sementara berfungsi bersama sebelum mencetak atau mengeksport.',
          whereItIsUsed:
            'Akhbar sekolah, risalah acara, poster sains, susun atur majalah, templat media sosial dan portfolio digital.',
          practicalApplications: [
            'Meletakkan 3–4 pilihan logo di kawasan pasteboard sambil menguji logo mana paling sesuai untuk pengepala.',
            'Menggunakan pembaris atas dan kiri untuk menjajarkan lajur secara sekata dalam surat berita dua lajur.',
            'Menyemak ScreenTip dan koordinat sebelum menghantar poster ke pencetak berwarna.',
          ],
        },
        realLifeExamples: [
          {
            title: 'Poster Pesta Buku Sekolah',
            context: 'Reka Bentuk Cetakan & Susun Atur',
            description: 'Seorang pelajar meletakkan tiga gambar kulit buku di atas pasteboard kelabu, mengaktifkan panduan biru supaya teks kekal 1 inci dari tepi, lalu menyemak pratonton WYSIWYG sebelum mencetak 50 salinan.',
          },
          {
            title: 'Kad Pameran Muzium',
            context: 'Tipografi Editorial',
            description: 'Kurator menggunakan pembaris dan bacaan saiz objek bagi memastikan setiap kad pameran mempunyai jidar 0.5 inci serta saiz fon yang seragam.',
          },
        ],
        bungaIntro: 'Hai! Saya BUNGA! Selamat datang ke Bab 1—terokai ruang kerja komputer interaktif di bawah untuk melihat bar alat, panduan dan ikon multimedia!',
      },
      '1-2': {
        title: 'Mencipta Objek',
        subtitle: 'Bar alat Objects, kotak teks, jadual, WordArt, Save vs Save As, clip art, foto dan bentuk',
        objectives: [
          'Membina dan mengubah saiz kotak teks, jadual serta tajuk WordArt menggunakan bar alat Objects',
          'Membezakan Save dengan Save As semasa mengurus versi dokumen',
          'Memasukkan clip art, foto dari fail, garisan, anak panah, bulatan/segi empat tepat (Shift) dan petak dialog AutoShapes',
        ],
        keyTerms: [
          { definition: 'Lapan bulatan putih kecil di sisi dan penjuru objek yang dipilih untuk membesarkan atau mengecilkan saiznya.' },
          { definition: 'Satu petak individu dalam jadual tempat pertemuan antara lajur dan baris.' },
          { definition: 'Teks yang boleh dilengkungkan menjadi bentuk khas dan reka bentuk hiasan.' },
          { definition: 'Arahan untuk menamakan semula fail atau menyimpannya di lokasi baharu sambil mengekalkan fail asal.' },
        ],
        originalTextbook: {
          summary:
            'Pelajaran 1-2 membimbing cara membina halaman berbilang objek menggunakan bar alat Objects menegak di sebelah kiri ruang kerja—menggabungkan kotak teks, jadual, WordArt, gambar, bentuk dan gelembung dialog.',
          sections: [
            {
              heading: 'Kotak Teks, Jadual & WordArt',
              bullets: [
                'Select Objects (anak panah putih) aktif setiap kali anda tidak melukis bentuk baharu.',
                'Klik Text Box, seret di atas halaman dan tekan F9 untuk bertukar antara paparan Halaman Penuh dan zum 100%.',
                'Klik Insert Table, pilih bilangan baris dan lajur (contohnya 2x2), dan tekan Tab untuk bergerak dari satu sel ke sel lain.',
                'Klik Insert WordArt, pilih reka bentuk melengkung mendatar, taip teks dan seret ke kedudukan di dalam panduan susun atur.',
              ],
            },
            {
              heading: 'Menyimpan Fail, Gambar & Bentuk Tepat',
              bullets: [
                'Gunakan Save untuk mengemas kini fail semasa; gunakan Save As apabila mahu nama fail atau lokasi baharu tanpa menimpa fail asal.',
                'Picture Frame menawarkan Clip Art, Picture from File, Empty Picture Frame atau Scanner/Camera.',
                'Menahan kekunci Shift sambil melukis menghasilkan Garisan lurus sempurna, Oval menjadi bulatan sempurna dan Rectangle menjadi segi empat sama sempurna.',
                'AutoShapes -> Callouts (gelembung percakapan/fikiran) mempunyai pemegang berlian kuning di hujung ekor untuk diarahkan kepada watak.',
              ],
            },
          ],
          callouts: [
            { type: 'Tip & Trik', text: 'Semasa melukis Anak Panah (Arrow), mata anak panah muncul di tempat anda melepaskan tetikus—jadi seret ke arah objek yang ingin ditunjukkan!' },
            { type: 'Petunjuk', text: 'Klik dua kali mana-mana bentuk atau garisan (atau gunakan butang Fill Color pada bar alat Formatting) untuk menukar warnanya dengan cepat.' },
          ],
        },
        simpleExplanation:
          'Setiap poster atau risalah dibina daripada blok binaan berasingan yang dipanggil "objek"—kotak teks, jadual, gambar dan bentuk. Oleh sebab setiap objek bebas bergerak dengan 8 pemegang saiz, anda boleh memindahkan, meregangkan, mewarna dan mengarahkan gelembung dialog tanpa merosakkan bahagian lain!',
        additionalNotes: {
          whatItMeans:
            'Reka bentuk berasaskan objek melayan setiap teks, foto dan bentuk geometri sebagai bekas bebas dan bukannya satu helaian teks rata.',
          whyItMatters:
            'Mengetahui perbezaan Save dan Save As melindungi draf awal anda, manakala melukis sambil menekan Shift memastikan lencana, garisan pembahagi dan ikon kelihatan kemas.',
          howItWorks:
            'Bentuk vektor (garisan, bulatan, AutoShapes) menyimpan koordinat matematik supaya kekal tajam pada sebarang tahap zum, manakala foto raster bergantung pada grid piksel.',
          purpose:
            'Mengajar cara menggunakan blok binaan individu—kotak teks, jadual, WordArt, foto dan gelembung dialog—untuk digerakkan, diubah saiz dan disimpan dengan selamat.',
          whereItIsUsed:
            'Infografik, komik dengan gelembung dialog, jadual perbandingan produk, jadual acara dan risalah kelab sekolah.',
          practicalApplications: [
            'Menekan F9 untuk menyemak kapsyen kecil pada zum 100%, kemudian menekan F9 semula untuk melihat imbangan keseluruhan halaman.',
            'Menggunakan Save As ("Poster_v2") sebelum mencuba susun atur warna baharu.',
            'Menahan Shift untuk membina bingkai profil segi empat sama dan anak panah penyambung yang lurus.',
          ],
        },
        realLifeExamples: [
          {
            title: 'Infografik Kitaran Air Sains',
            context: 'Rajah Pendidikan',
            description: 'Pelajar menggabungkan tajuk WordArt melengkung, anak panah penunjuk Shift, kotak teks berlabel dan clip art awan bagi menerangkan penyejatan serta pemeluwapan.',
          },
          {
            title: 'Risalah Pengambilan Haiwan Peliharaan',
            context: 'Reka Bentuk Komuniti',
            description: 'Risalah menggabungkan foto daripada fail, gelembung fikiran AutoShape yang menunjuk ke arah kucing, serta jadual 2x2 untuk umur, baka dan maklumat hubungan.',
          },
        ],
        bungaIntro: 'Sedia mencipta objek? Tukar gaya WordArt, ubah saiz bentuk dan terokai studio multimedia interaktif kami di bawah!',
      },
    },
  },
  ch2: {
    title: 'Bekerja dengan Objek',
    tagline: 'Studio reka bentuk grafik untuk memutar teks, menyusun lapisan grafik, memotong gambar dan mewarna semula.',
    openingStory:
      'Bayangkan bagaimana seorang arkitek mereka bentuk rumah idaman di komputer—menambah bilik, mengubah saiz dinding dan menguji susun atur sebelum pembinaan bermula. Pereka grafik bekerja dengan cara yang sama, menetapkan ukuran inci tepat, memutar teks 360 darjah, menyusun lapisan dan memotong gambar.',
    lessons: {
      '2-1': {
        title: 'Menyunting Teks & Persediaan Halaman',
        subtitle: 'Orientasi Portrait vs Landscape, ukuran tepat, salin/tampal Clipboard dan putaran bebas 360°',
        objectives: [
          'Menukar orientasi halaman antara Portrait dan Landscape dalam Page Setup',
          'Mengubah saiz segi empat kepada ukuran tepat melalui Format AutoShape -> Size',
          'Menggunakan Clipboard (Ctrl+C / Ctrl+V) untuk menampal berkali-kali dan memutar kotak teks 360°',
        ],
        keyTerms: [
          { definition: 'Orientasi halaman menegak di mana kertas lebih tinggi daripada lebarnya.' },
          { definition: 'Orientasi halaman melintang di mana kertas dipusing mengiring dan lebih lebar daripada tingginya.' },
          { definition: 'Ruang simpanan sementara yang tidak kelihatan dalam memori komputer untuk menyimpan teks atau grafik yang disalin.' },
          { definition: 'Mod bar alat yang menukar 8 pemegang putih menjadi bulatan hijau untuk putaran 360°.' },
        ],
        originalTextbook: {
          summary:
            'Pelajaran 2-1 membimbing anda menghasilkan tiga penanda buku bersebelahan di atas helaian Landscape—mempraktikkan ukuran objek tepat, salinan Clipboard dan tipografi condong.',
          sections: [
            {
              heading: 'Orientasi Halaman & Ukuran Segi Empat Tepat',
              bullets: [
                'Dalam File -> Page Setup, pilih Landscape supaya tiga penanda buku menegak berukuran 2" x 6" muat bersebelahan dengan selesa.',
                'Klik dua kali segi empat (atau Format -> AutoShape -> tab Size) dan taip ukuran tepat: Height 6", Width 2".',
                'Apabila penunjuk berubah menjadi anak panah empat arah, seret objek dengan lancar di dalam panduan susun atur.',
              ],
            },
            {
              heading: 'Clipboard, Skala Fon & Putaran Bebas 360°',
              bullets: [
                'Salin sekali dengan Ctrl+C (disimpan dalam Clipboard) dan Tampal (Ctrl+V) seberapa banyak kali yang diperlukan tanpa perlu menyalin semula setiap kali.',
                'Saiz fon Publisher menerima sebarang nombor dari 0.5 hingga 999.9 (taip terus atau pilih daripada senarai).',
                'Klik Free Rotate pada bar alat Standard: 8 pemegang putih bertukar menjadi bulatan hijau supaya anda boleh mencondongkan kotak teks pada sudut kreatif, dan gunakan kekunci Anak Panah papan kekunci untuk anjakan halus.',
              ],
            },
          ],
          callouts: [
            { type: 'Tip & Trik', text: 'Klik tiga kali mana-mana baris teks di dalam kotak teks untuk memilih keseluruhan baris tersebut dengan pantas.' },
            { type: 'Petunjuk', text: 'Perlukan ketepatan? Tekan kekunci Anak Panah pada papan kekunci semasa objek dipilih untuk menganjakkannya sedikit demi sedikit.' },
          ],
        },
        simpleExplanation:
          'Daripada mengagak saiz dengan tetikus, pereka profesional menaip ukuran tepat (seperti 2 inci lebar kali 6 inci tinggi), menyalin sekali ke memori Clipboard tersembunyi untuk menggandakan kad serupa, dan mencondongkan kotak teks dengan pemegang hijau untuk sudut yang menarik.',
        additionalNotes: {
          whatItMeans:
            'Susun atur tepat menggabungkan ukuran matematik (orientasi halaman, dimensi inci/piksel) dengan tipografi ekspresif (saiz poin tersuai dan putaran bebas).',
          whyItMatters:
            'Bahan bercetak seperti penanda buku, tiket dan kad nama mestilah mempunyai saiz yang sama supaya mudah dipotong selepas dicetak. Clipboard menjimatkan kerja melukis semula.',
          howItWorks:
            'Sistem operasi menempah ruang memori (Clipboard) untuk menyimpan data terakhir yang disalin. Putaran pula mengenakan transformasi 2D mengelilingi titik tengah objek.',
          purpose:
            'Melengkapkan pelajar dengan kemahiran persediaan halaman tepat, kecekapan salinan berganda dan putaran teks 360° untuk projek sedia cetak.',
          whereItIsUsed:
            'Pas acara, kad perniagaan berbilang, teks serong majalah, tanda nama loker dan kad imbas bilik darjah.',
          practicalApplications: [
            'Menukar kepada orientasi Landscape apabila susun atur memerlukan lajur bersebelahan atau garis masa lebar.',
            'Menaip 144 pt atau 18.5 pt terus pada ruangan saiz fon untuk hierarki tajuk yang tepat.',
            'Menganjakkan label berputar dengan kekunci anak panah sehingga jarak kelihatan seimbang.',
          ],
        },
        realLifeExamples: [
          {
            title: 'Set 3 Penanda Buku & Tanda Nama',
            context: 'Pengeluaran Cetakan',
            description: 'Tiga penanda buku 2" x 6" berkongsi satu halaman Landscape, memaparkan perkataan hobi yang diputar pada sudut 15° dan -12° agar kelihatan dinamik.',
          },
          {
            title: 'Sijil Anugerah Pameran Sains',
            context: 'Reka Bentuk Acara Sekolah',
            description: 'Orientasi Landscape menyediakan ruang mendatar yang luas untuk sempadan hiasan, meterai berputar dan garisan tandatangan.',
          },
        ],
        bungaIntro: 'Selamat datang ke Studio Reka Bentuk Grafik! Seret, ubah saiz, putar dan susun objek di kanvas Bab 2 di bawah.',
      },
      '2-2': {
        title: 'Menyunting Grafik & Foto',
        subtitle: 'Susunan lapisan (Bring to Front / Send to Back), pemegang pemotongan (Crop), grayscale & washout',
        objectives: [
          'Menyusun semula objek bertindih menggunakan Bring to Front dan Send to Back',
          'Memotong bahagian tepi foto yang tidak dikehendaki menggunakan alat Crop',
          'Mengaplikasikan kesan Grayscale, Washout dan warna semula melalui Format Picture',
        ],
        keyTerms: [
          { definition: 'Memotong bahagian luar gambar foto yang tidak dikehendaki tanpa mengecilkan subjek utama.' },
          { definition: 'Mod warna imej yang memaparkan pelbagai ton kelabu (hitam dan putih).' },
          { definition: 'Versi foto asal yang dicerahkan dan dikurangkan kontrasnya, sesuai diletakkan di belakang teks.' },
          { definition: 'Susunan tindanan objek bertindih yang dikawal dengan Bring to Front dan Send to Back.' },
        ],
        originalTextbook: {
          summary:
            'Pelajaran 2-2 menukar bentuk penanda buku biasa menjadi rekaan berlapis dengan meletakkan clip art di belakang teks, memotong foto penuh agar muat bingkai tepat, serta melembutkan latar belakang dengan kesan washout.',
          sections: [
            {
              heading: 'Menyusun Lapisan Grafik Bertindih',
              bullets: [
                'Masukkan gambar clip art berkaitan teks anda, kemudian gunakan menu Layering bersebelahan Bring to Front pada bar alat Standard.',
                'Pilih Send to Back (Alt+Shift+F6) atau Bring to Front (Alt+F6), serta Bring Forward / Send Backward supaya ilustrasi tidak menutup teks yang ingin dibaca.',
                'Tapis carian Clip Art dengan menandakan Photographs sahaja apabila mencari foto sebenar.',
              ],
            },
            {
              heading: 'Memotong (Crop) & Mewarna Semula Foto',
              bullets: [
                'Hantar foto besar ke lapisan belakang supaya anda dapat melihat garisan penanda buku di bawahnya.',
                'Klik butang Crop pada bar alat Picture: pemegang bulatan putih bertukar menjadi garisan hitam tebal. Seret pemegang hitam ke dalam untuk memotong bahagian tepi yang tidak dikehendaki.',
                'Klik Format Picture -> tab Picture -> Image control -> Color: tukar antara Automatic, Grayscale, Washout (dicerahkan) atau ton warna Recolor.',
              ],
            },
          ],
          callouts: [
            { type: 'Maklumat Penting', text: 'Jika anda mahukan ton satu warna tertentu (seperti biru lembut atau sepia), klik butang Recolor di dalam kotak dialog Format Picture.' },
            { type: 'Petunjuk', text: 'Cetak penanda buku di atas kertas kad tebal, potong mengikut sempadan, lapiskan dengan laminasi jika boleh dan tebuk lubang di bahagian atas untuk tali.' },
          ],
        },
        simpleExplanation:
          'Bayangkan menindankan kepingan plastik lutsinar: jika foto menutup perkataan anda, "Send to Back" menggelongsorkan foto ke lapisan bawah! Alat Crop bertindak seperti gunting digital yang memotong latar berlebihan, manakala "Washout" melembutkan foto supaya teks gelap kekal jelas dibaca.',
        additionalNotes: {
          whatItMeans:
            'Penyuntingan imej dalam penerbitan mengimbangi komposisi (memotong gangguan), kedalaman lapisan (susunan z-index) dan kontras (washout atau grayscale).',
          whyItMatters:
            'Meletakkan teks terus di atas foto berwarna yang terlalu sibuk menyebabkan perkataan sukar dibaca. Kesan Washout menyelesaikan masalah kebolehbacaan dengan segera.',
          howItWorks:
            'Pemotongan tidak memusnahkan piksel asal tetapi menyembunyikan kawasan di luar bingkai, manakala susunan lapisan menetapkan urutan tindanan dari belakang ke hadapan.',
          purpose:
            'Mengajar cara mengawal lapisan hadapan-belakang, memotong tepi foto yang mengganggu dan melembutkan latar belakang agar teks kekal jelas.',
          whereItIsUsed:
            'Kulit buku, halaman majalah, grafik petikan media sosial, latar poster dan risalah acara.',
          practicalApplications: [
            'Memotong foto berkumpulan mendatar menjadi potret penanda buku menegak.',
            'Menggunakan kesan Washout pada foto perpustakaan sebelum meletakkan puisi di atasnya.',
            'Menggunakan Grayscale untuk menghasilkan gaya akhbar klasik atau buku tahunan.',
          ],
        },
        realLifeExamples: [
          {
            title: 'Penanda Buku Puisi dengan Latar Washout',
            context: 'Cetakan & Tipografi',
            description: 'Foto alam semula jadi dipotong kepada 2" x 6", dihantar ke lapisan belakang, dicerahkan dengan Washout, dan ditambah puisi di tengah halaman.',
          },
          {
            title: 'Latar Risalah Pesta Buku',
            context: 'Reka Bentuk Pemasaran',
            description: 'Penganjur meletakkan foto rak buku kesan Washout di belakang tarikh acara yang tebal supaya setiap maklumat mudah dibaca.',
          },
        ],
        bungaIntro: 'Cuba Studio Pemotong Foto & Pewarnaan Semula Interaktif di bawah—seret tepi potongan dan tukar antara Original, Grayscale dan Washout!',
      },
    },
  },
  ch3: {
    title: 'Menyunting Penerbitan Prareka Bentuk',
    tagline: 'Studio penerbitan kreatif untuk kad ucapan, kalendar, skema warna/fon dan laman web berbilang halaman.',
    openingStory:
      'Pada tahun 1994, Pizza Hut menerima pesanan piza dalam talian yang pertama—mencetuskan era Web interaktif hari ini. Sama ada mereka bentuk kad terima kasih berlipat, kalendar bulanan atau laman web sekolah berbilang halaman, templat prareka bentuk mempercepatkan suntingan warna, fon dan susun atur.',
    lessons: {
      '3-1': {
        title: 'Reka Bentuk Kad Ucapan',
        subtitle: 'Panel lipat empat (quarter-fold), rangkap cadangan, Skema Warna & Skema Fon Major/Minor',
        objectives: [
          'Menavigasi empat panel kad ucapan lipat empat (hadapan, dalam kiri, dalam kanan, belakang)',
          'Mengubah suai susun atur kad dan menyunting ayat ucapan cadangan',
          'Mengaplikasikan Skema Warna dan Skema Fon bersepadu (fon major & minor)',
        ],
        keyTerms: [
          { definition: 'Palet bersepadu yang mengemas kini semua warna isian dan warna fon di seluruh penerbitan sekali gus.' },
          { definition: 'Pasangan fon terpilih—satu fon major (tajuk) dan satu fon minor (teks isi)—yang sepadan bersama.' },
          { definition: 'Susun atur kad ucapan lalai yang dicetak pada sehelai kertas bersaiz surat lalu dilipat empat panel.' },
        ],
        originalTextbook: {
          summary:
            'Pelajaran 3-1 memperkenalkan templat Publications for Print, menunjukkan cara menukar templat kad terima kasih menjadi kad 4 panel peribadi menggunakan skema bersepadu.',
          sections: [
            {
              heading: 'Struktur Kad 4 Panel & Ayat Ucapan',
              bullets: [
                'Buka Publications for Print -> Greeting Cards (perayaan, hari lahir, terima kasih, simpati, cepat sembuh, lipat atas atau lipat sisi).',
                'Empat ikon kertas kecil di bahagian bawah skrin mewakili empat panel: Front, Inside Left, Inside Right dan Back.',
                'Di bawah Greeting Card Options, pilih Full verse dan klik Select a suggested verse—atau klik terus kotak teks untuk menulis mesej anda sendiri.',
              ],
            },
            {
              heading: 'Skema Warna & Skema Fon',
              bullets: [
                'Memilih Color Scheme menukar setiap jalur hiasan, isian bentuk dan warna teks di seluruh kad secara serentak.',
                'Memilih Font Scheme menukar dua fon yang serasi: fon Major untuk tajuk dan fon Minor untuk isi ucapan.',
              ],
            },
          ],
          callouts: [
            { type: 'Maklumat Penting', text: 'Anda tidak terikat kepada ayat cadangan—klik mana-mana kotak teks ucapan untuk menulis ayat khas buat rakan, ibu bapa atau guru.' },
          ],
        },
        simpleExplanation:
          'Templat prareka bentuk memberi permulaan pantas supaya anda tidak bermula dari kertas kosong. Bayangkan Skema Warna seperti menukar cat seluruh bilik dengan satu klik, manakala Skema Fon ialah padanan dua jenis tulisan—satu untuk tajuk menonjol dan satu lagi mudah dibaca.',
        additionalNotes: {
          whatItMeans:
            'Sistem reka bentuk menggunakan token boleh guna semula (palet warna dan pasangan fon) supaya setiap panel kelihatan sekata.',
          whyItMatters:
            'Memilih lima warna dan empat fon secara rawak membuatkan kad kelihatan berserabut. Padanan Major + Minor mencipta keharmonian visual serta-merta.',
          howItWorks:
            'Templat memautkan warna tema dan peranan fon pada pemboleh ubah. Memilih skema baharu mengemas kini semua panel secara serentak.',
          purpose:
            'Menunjukkan bagaimana Skema Warna dan Skema Fon mengubah templat menjadi penerbitan peribadi yang kemas dan seragam.',
          whereItIsUsed:
            'Kad ucapan, kad terima kasih, jemputan majlis, panduan gaya jenama dan tema slaid pembentangan.',
          practicalApplications: [
            'Menyemak keempat-empat panel lipat empat bagi memastikan teks bahagian dalam sejajar sebelum mencetak dua muka.',
            'Menguji skema warna hangat berbanding sejuk untuk menyesuaikan suasana ucapan.',
          ],
        },
        realLifeExamples: [
          {
            title: 'Kad Tahniah Pameran Sains',
            context: 'Projek Cetakan Sekolah',
            description: 'Pelajar menyesuaikan kad tahniah 4 panel dengan warna sekolah serta menyunting ucapan di panel dalam kanan buat wakil pameran sains.',
          },
        ],
        bungaIntro: 'Klik keempat-empat panel Studio Kad Ucapan interaktif dan uji Skema Warna serta Skema Fon secara langsung!',
      },
      '3-2': {
        title: 'Penerbitan Kalendar',
        subtitle: 'Julat tarikh bulanan/tahunan, Schedule of Events, memadam kotak teks dengan Ctrl+Shift+X dan memotong foto',
        objectives: [
          'Menetapkan kalendar Bulanan atau Tahunan serta melaras tarikh mula/tamat melalui Change Date Range',
          'Membuang kotak teks contoh yang tidak diperlukan menggunakan Ctrl+Shift+X dan mengubah saiz jadual tarikh',
          'Membesarkan saiz fon tarikh dan memasukkan foto peribadi yang dipotong kemas',
        ],
        keyTerms: [
          { definition: 'Bahagian sisi kalendar yang menyenaraikan tarikh penting, matlamat atau peringatan.' },
          { definition: 'Pintasan papan kekunci yang memadam kotak teks dipilih berserta keseluruhan kandungannya sekali gus.' },
          { definition: 'Pintasan papan kekunci untuk memilih semua teks di dalam kotak teks atau sel jadual.' },
        ],
        originalTextbook: {
          summary:
            'Pelajaran 3-2 menunjukkan bagaimana kalendar prareka bentuk mengira nombor hari secara tepat bagi mana-mana bulan atau tahun sambil membenarkan anda menyunting acara, saiz fon dan gambar.',
          sections: [
            {
              heading: 'Pilihan Kalendar & Julat Tarikh',
              bullets: [
                'Pilih daripada 46 rekaan kalendar halaman penuh dan 3 saiz dompet—dengan tarikh siap diisi tepat.',
                'Pada panel Calendar Options, tetapkan orientasi Landscape, paparan Monthly atau Yearly, dan klik Change Date Range untuk memilih bulan sasaran.',
                'Aktifkan Schedule of Events -> Include untuk menambah lajur acara, kemudian sesuaikan rekaan, Skema Warna dan Skema Fon.',
              ],
            },
            {
              heading: 'Membersihkan Kotak, Fon & Foto Peribadi',
              bullets: [
                'Pilih kotak teks maklumat syarikat contoh yang tidak perlu dan tekan Ctrl+Shift+X (atau Edit -> Delete Object) untuk memadamnya agar jadual bulanan boleh dibesarkan.',
                'Pilih tarikh dan klik Increase Font Size pada bar alat Formatting sehingga mudah dibaca.',
                'Gunakan Picture Frame -> Picture from File untuk memasukkan foto peribadi dan potong kemas dengan alat Crop.',
              ],
            },
          ],
          callouts: [
            { type: 'Tip & Trik', text: 'Anda juga boleh memadam kotak teks yang tidak diperlukan dengan mengklik Edit -> Delete Object pada bar menu.' },
            { type: 'Petunjuk', text: 'Cara pantas memilih semua teks di dalam kotak ialah menahan kekunci Ctrl dan menekan A.' },
          ],
        },
        simpleExplanation:
          'Membina kalendar dari kosong bermakna anda perlu menaip 30 nombor satu per satu! Kalendar prareka bentuk mengisi tarikh dengan tepat secara automatik supaya anda boleh terus menambah hari lahir, sasaran membaca, nombor tarikh yang besar dan foto kegemaran anda.',
        additionalNotes: {
          whatItMeans:
            'Templat berpandukan data mengautomasikan struktur berulang (hari minggu dan tahun lompat) sementara gaya visual kekal boleh disunting.',
          whyItMatters:
            'Membuang teks contoh templat (seperti nombor telefon perniagaan palsu) sangat penting agar projek kelihatan kemas dan profesional.',
          howItWorks:
            'Penjana julat tarikh memetakan bulan ke jadual grid 7 lajur, di mana saiz sel dan teks berskala mengikut pemegang jadual.',
          purpose:
            'Mengautomasikan susun atur tarikh kalendar yang tepat sambil menyesuaikan acara, tipografi jelas dan foto peribadi.',
          whereItIsUsed:
            'Penjejak bacaan kelas, jadual pasukan sukan, kalendar foto keluarga dan perancang kandungan editorial.',
          practicalApplications: [
            'Menambah sasaran minit bacaan mingguan di dalam panel Schedule of Events.',
            'Membesarkan angka hari dengan Increase Font Size supaya kalendar mudah dibaca dari jauh.',
          ],
        },
        realLifeExamples: [
          {
            title: 'Kalendar Penjejak Bacaan Bulanan',
            context: 'Perancang Pelajar',
            description: 'Kalendar bulanan Landscape menjejak minit bacaan harian, membuang kotak alamat contoh dan meletakkan foto perpustakaan di atas jadual.',
          },
        ],
        bungaIntro: 'Cuba Kalendar Bulanan Interaktif di bawah—aktifkan senarai acara, ubah saiz fon dan tukar foto!',
      },
      '3-3': {
        title: 'Pembina Laman Web',
        subtitle: 'Easy Web Site Builder, bar navigasi menegak & bawah, logo bersepadu dan Web Page Preview',
        objectives: [
          'Merancang matlamat laman web berbilang halaman menggunakan Easy Web Site Builder',
          'Menerangkan bagaimana bar navigasi menegak dan bawah menghimpunkan hiperpautan antara halaman',
          'Mengemas kini logo bersama merentasi semua halaman dan menguji laman melalui Web Page Preview',
        ],
        keyTerms: [
          { definition: 'Sekumpulan hiperpautan yang membolehkan pelawat bergerak antara halaman di laman web atau ke pautan luar.' },
          { definition: 'Butang bar alat yang membuka penerbitan anda dalam pelayar web untuk melihat rupanya di Internet.' },
          { definition: 'Lambang laman web yang dikemas kini secara automatik di setiap halaman berkaitan apabila disunting.' },
        ],
        originalTextbook: {
          summary:
            'Pelajaran 3-3 meletakkan anda sebagai pengurus web bagi Jabatan Perniagaan/Komputer sekolah—membina halaman berpaut, menambah bar navigasi, menyelaraskan logo maskot dan membuat pratonton langsung.',
          sections: [
            {
              heading: 'Membina & Memautkan Halaman Web',
              bullets: [
                'Buka Web Sites and E-mail -> Easy Web Site Builder dan semak matlamat: senarai Projek/Aktiviti, maklumat Kakitangan dan Pautan laman lain.',
                'Empat ikon halaman muncul di bahagian bawah—sama seperti 4 panel kad ucapan—mewakili halaman web yang saling berpaut.',
                'Di bawah Web Site Options, paparkan kedua-dua bar navigasi Vertical dan Bottom supaya pelawat mudah menavigasi.',
              ],
            },
            {
              heading: 'Logo Bersepadu & Pratonton Pelayar',
              bullets: [
                'Sunting Business Name, Tag Line, Projects List, Employee List dan Related Links dengan laman pengkomputeran yang berguna.',
                'Klik butang tongkat logo -> Logo Options -> Inserted picture -> Choose picture untuk memasukkan maskot sekolah. Klik setiap tab halaman dan lihat logo berubah pada SEMUA halaman secara automatik!',
                'Klik Web Page Preview pada bar alat Web Tools untuk melihat rupa laman web di Internet.',
              ],
            },
          ],
          callouts: [
            { type: 'Petunjuk', text: 'Ingin mencari GIF beranimasi dalam Clip Art? Nyahpilih semua jenis media kecuali Movies dalam penapis carian.' },
          ],
        },
        simpleExplanation:
          'Laman web ibarat risalah digital di mana setiap halaman disambungkan melalui butang boleh klik yang dipanggil bar navigasi. Daripada menyalin logo ke 5 halaman satu demi satu, mengubah logo induk mengemas kini semuanya secara automatik!',
        additionalNotes: {
          whatItMeans:
            'Reka bentuk web bergantung pada struktur navigasi yang konsisten dan elemen global boleh guna semula (pengepala, logo, pengaki) supaya pelawat tidak sesat.',
          whyItMatters:
            'Bar navigasi yang jelas membezakan laman web yang mudah digunakan daripada laman yang mengelirukan apabila berpindah antara halaman Utama, Projek, Staf dan Pautan.',
          howItWorks:
            'Komponen induk berkongsi memautkan berbilang halaman HTML kepada satu aset pengepala/logo pusat dan hiperpautan relatif.',
          purpose:
            'Memperkenalkan struktur laman web berbilang halaman, bar navigasi jelas, penjenamaan logo bersepadu dan ujian pelayar langsung.',
          whereItIsUsed:
            'Portal jabatan sekolah, portfolio projek pelajar, laman web kelab dan halaman pendaratan perniagaan kecil.',
          practicalApplications: [
            'Menguji setiap hiperpautan dalam Web Page Preview sebelum menerbitkan laman.',
            'Menggunakan kedua-dua bar navigasi sisi/atas dan bawah pada halaman yang sarat maklumat.',
          ],
        },
        realLifeExamples: [
          {
            title: 'Laman Web Sejarah Tamadun Purba',
            context: 'Projek Web Merentas Kurikulum',
            description: 'Pelajar memautkan halaman utama ke halaman seni bina, kehidupan harian dan peta menggunakan bar navigasi seragam serta lambang sekolah.',
          },
        ],
        bungaIntro: 'Cuba Pembina Laman Web Interaktif di bawah—tukar susun atur, kemas kini logo bersepadu dan klik pautan navigasi!',
      },
    },
  },
  ch4: {
    title: 'Pengenalan kepada Perisian Penyuntingan Video',
    tagline: 'Studio penyuntingan video untuk panel Movie Maker, Collections, Storyboard, Timeline dan peraturan hak cipta.',
    openingStory:
      'Pernahkah anda terfikir apa yang berlaku di sebalik iklan 30 saat di televisyen? Selain kos siaran yang tinggi, kru merakam klip video, mengambil gambar foto, merakam bunyi dan menyusun segalanya di dalam perisian penyuntingan video.',
    lessons: {
      '4-1': {
        title: 'Bahagian Tetingkap Penyuntingan Video',
        subtitle: 'Panel Movie Tasks, Collections, Monitor Pratonton serta trek Storyboard vs Timeline',
        objectives: [
          'Mengenal pasti panel berasingan Windows Movie Maker (Tasks/Collections, Center Contents, Preview Monitor, Storyboard/Timeline)',
          'Membezakan tiga peringkat Movie Tasks: Capture Video, Edit Movie dan Finish Movie',
          'Membandingkan paparan Storyboard dengan Timeline berbilang trek yang dikembangkan',
        ],
        keyTerms: [
          { definition: 'Draf visual kasar yang menunjukkan urutan adegan klip/foto dalam kotak besar dan peralihan (transitions) dalam kotak kecil.' },
          { definition: 'Paparan berasaskan trek masa tepat untuk Video, Transition, Audio, Audio/Music dan Title Overlay.' },
          { definition: 'Panel panduan langkah demi langkah yang dibahagikan kepada 1. Capture Video, 2. Edit Movie dan 3. Finish Movie.' },
          { definition: 'Paparan pustaka yang menyimpan klip video, foto, fail audio, kesan video dan peralihan yang diimport.' },
        ],
        originalTextbook: {
          summary:
            'Pelajaran 4-1 memperkenalkan antara muka studio berbilang panel Windows Movie Maker yang direka untuk menyemak media, menonton pratonton dan menyusun adegan dalam satu skrin.',
          sections: [
            {
              heading: 'Panel Tetingkap & Bar Alat Tunggal',
              bullets: [
                'Berbeza dengan Microsoft Publisher, Windows Movie Maker hanya mempunyai SATU bar alat (New Project, Open, Save, Undo, Redo, Tasks, Collections dan kawalan folder), selain Bar Tajuk dan Bar Menu.',
                'Klik Tasks untuk melihat panel 3 langkah Movie Tasks (1. Capture Video, 2. Edit Movie, 3. Finish Movie). Klik Collections untuk melihat folder klip, kesan dan peralihan.',
                'Bahagian kanan menampilkan Preview Monitor untuk memainkan semula klip dan urutan video.',
              ],
            },
            {
              heading: 'Storyboard vs. Timeline',
              bullets: [
                'Storyboard memaparkan kotak besar untuk klip video atau foto dan kotak kecil di antaranya untuk peralihan—sesuai untuk merancang urutan cerita.',
                'Klik Show Timeline untuk bertukar ke paparan pembaris masa. Klik tanda "+" bersebelahan Video untuk mengembangkan kesemua lima trek: Video, Transition, Audio, Audio/Music dan Title Overlay.',
              ],
            },
          ],
          callouts: [
            { type: 'Maklumat Penting', text: 'Arahkan tetikus ke mana-mana butang bar alat Movie Maker untuk melihat ScreenTip yang memberitahu nama alat tersebut.' },
          ],
        },
        simpleExplanation:
          'Bayangkan penyunting video seperti meja pengarah filem: di sebelah kiri ialah almari bekalan anda (Collections) atau senarai semak (Movie Tasks), di sebelah kanan ialah skrin TV mini (Preview Monitor), dan di bahagian bawah sama ada Storyboard gaya komik atau Timeline bermasa tepat!',
        additionalNotes: {
          whatItMeans:
            'Penyuntingan video tidak linear (NLE) membahagikan skrin kepada pengurusan media, pratonton main balik dan susunan garis masa supaya anda boleh menyusun semula adegan tanpa merakam semula.',
          whyItMatters:
            'Mengetahui bila hendak guna Storyboard (menyusun urutan adegan) berbanding Timeline (memotong tempoh masa dan melapis muzik) sangat mempercepat kerja penyuntingan.',
          howItWorks:
            'Timeline memetakan jarak mendatar kepada masa (JJ:MM:SS.FF), menyusun trek Video, Audio dan Title Overlay secara menegak agar bermain serentak.',
          purpose:
            'Membiasakan pelajar dengan susun atur penyunting video supaya tahu di mana media disimpan, di mana pratonton dimainkan dan bagaimana trek bertindih mengikut masa.',
          whereItIsUsed:
            'Dokumentari sekolah, tutorial video, treler buku, rakaman acara keluarga dan montaj filem pendek.',
          practicalApplications: [
            'Menggunakan Storyboard dahulu untuk menyusun urutan klip, kemudian klik "+" pada Timeline untuk menyelaraskan muzik latar.',
            'Mengikut panduan Movie Tasks 1 -> 2 -> 3 sebagai senarai semak produksi dari klip mentah hingga eksport akhir.',
          ],
        },
        realLifeExamples: [
          {
            title: 'Produksi Iklan 30 Saat',
            context: 'Pengiklanan Penyiaran',
            description: 'Penyunting menghimpun klip kamera di Collections, menyusun tarikan visual di Storyboard, lalu menyelaraskan muzik dan suara latar di trek Timeline.',
          },
        ],
        bungaIntro: 'Selamat datang ke Makmal Penyuntingan Video! Tukar antara Storyboard dan Timeline serta klik setiap trek di editor Bab 4 di bawah.',
      },
      '4-2': {
        title: 'Menambah Elemen & Hak Cipta',
        subtitle: 'Mengimport klip video, menyusun folder Pictures & Audio dan peraturan hak cipta 30s / 10%',
        objectives: [
          'Mentakrifkan klip video dan mengimport fail video ke dalam Movie Maker',
          'Membina folder Collections berasingan untuk Gambar (Pictures) dan Audio',
          'Mengaplikasikan peraturan penggunaan saksama hak cipta muzik 30 saat atau 10%',
        ],
        keyTerms: [
          { definition: 'Bahagian kecil video yang terhasil setiap kali kamera memulakan dan memberhentikan rakaman (atau apabila fail dipecahkan).' },
          { definition: 'Folder khusus dalam panel Collections untuk menyimpan foto, audio dan video secara terasing dan kemas.' },
          { definition: 'Garis panduan hak cipta yang membenarkan hanya 30 saat atau 10% daripada lagu berhak cipta (mana yang lebih pendek) tanpa kebenaran.' },
        ],
        originalTextbook: {
          summary:
            'Pelajaran 4-2 menerangkan cara menghimpunkan semua bahan binaan—klip video, gambar pegun dan muzik—ke dalam folder Collections yang teratur sebelum menyusun filem.',
          sections: [
            {
              heading: 'Mengimport Klip Video & Menyusun Folder',
              bullets: [
                'Dalam Capture Video, klik Import video untuk memuat naik fail dari komputer (atau Capture from video device untuk kamera langsung). Movie Maker memecahkan video kepada klip berasingan.',
                'Klik dua kali mana-mana klip untuk pratonton, dan tekan Ctrl+S dengan kerap untuk menyimpan projek anda.',
                'Klik kanan Collections -> New Collection untuk membina folder berasingan bernama Pictures dan Audio agar bahan tidak bercampur aduk.',
              ],
            },
            {
              heading: 'Mengimport Gambar, Audio & Etika Hak Cipta',
              bullets: [
                'Pilih koleksi Pictures sebelum mengklik Import pictures; pilih koleksi Audio sebelum mengklik Import audio or music.',
                'Sentiasa nyatakan kredit laman web bagi foto yang diambil dari Internet.',
                'Petunjuk Undang-Undang Hak Cipta: Hanya 30 saat atau 10% daripada lagu berhak cipta—mana yang lebih pendek—boleh digunakan dalam projek multimedia tanpa keizinan pengarang.',
              ],
            },
          ],
          callouts: [
            { type: 'Petunjuk', text: 'Undang-undang hak cipta membenarkan hanya 30 saat atau 10% lagu—mana yang lebih pendek—dimasukkan tanpa memohon kebenaran.' },
            { type: 'Tip & Trik', text: 'Tekan Ctrl+S selalu untuk menyimpan fail projek anda semasa mengimport bahan baharu.' },
          ],
        },
        simpleExplanation:
          'Sebelum memasak, tukang masak menyusun bahan ke dalam mangkuk berasingan. Dalam penyuntingan video, anda menyusun Video, Foto dan Audio dalam folder Collections berasingan—dan ingat peraturan hak cipta: bagi lagu 3 minit (180s), 10% ialah 18 saat iaitu lebih pendek daripada 30 saat, maka had anda ialah 18 saat!',
        additionalNotes: {
          whatItMeans:
            'Pengurusan media (folder/"bins") dan pematuhan hak cipta ialah tabiat asas setiap pencipta kandungan digital.',
          whyItMatters:
            'Mencampurkan 40 foto dan 20 klip video dalam satu folder melambatkan kerja penyuntingan, manakala pelanggaran hak cipta boleh menyebabkan video disenyapkan dalam talian.',
          howItWorks:
            'Projek video merujuk laluan fail asal dan bukannya menggandakan fail video besar dalam fail simpanan projek, jadi folder yang teratur mengelakkan pautan fail rosak.',
          purpose:
            'Membina tabiat pengurusan media yang kemas serta mendidik pencipta mematuhi had tempoh muzik hak cipta secara beretika.',
          whereItIsUsed:
            'Penyuntingan dokumentari, tayangan slaid keluarga hari terbuka sekolah, intro video audio siar dan paparan muzium.',
          practicalApplications: [
            'Mengira min(30s, 10% panjang lagu) sebelum memotong muzik latar.',
            'Membina folder khusus "Video", "Foto" dan "Muzik" di dalam CapCut atau Premiere Pro.',
          ],
        },
        realLifeExamples: [
          {
            title: 'Projek Hari Terbuka Keluarga Saya',
            context: 'Pameran Bilik Darjah',
            description: 'Seorang pelajar mencipta koleksi "Keluarga Saya", mengasingkan foto zaman kanak-kanak daripada klip temu bual dan memberi kredit lagu bebas royalti.',
          },
        ],
        bungaIntro: 'Cuba Kalkulator Peraturan Hak Cipta 30s / 10% di dalam studio Bab 4 untuk mengira had tepat sebarang lagu!',
      },
      '4-3': {
        title: 'Meletakkan Klip Video & Gambar',
        subtitle: 'Susunan seret-dan-lepas pada Storyboard, pintasan bintang kesan, Rewind Storyboard & Play',
        objectives: [
          'Menyusun klip video di atas Storyboard mengikut urutan cerita',
          'Memasukkan foto pegun di antara klip video pada Storyboard',
          'Menggunakan Rewind Storyboard dan Play Storyboard untuk menyemak rentak filem',
        ],
        keyTerms: [
          { definition: 'Ikon bintang kecil di penjuru kiri bawah klip storyboard yang menjadi pintasan ke kesan video.' },
          { definition: 'Butang pada panel storyboard yang mengundurkan main balik terus ke permulaan filem.' },
          { definition: 'Butang yang memainkan pratonton keseluruhan urutan yang telah disusun di dalam Preview monitor.' },
        ],
        originalTextbook: {
          summary:
            'Pelajaran 4-3 membawa bahan dari Collections ke atas Storyboard, menyusun klip video berselang-seli dengan foto pegun untuk membina jalan cerita yang lancar dan memainkannya dari awal.',
          sections: [
            {
              heading: 'Menyusun Urutan Klip Video',
              bullets: [
                'Tukar ke paparan Storyboard dan seret klip video dari Collections ke dalam kotak besar storyboard mengikut urutan cerita anda (contohnya Klip 5, 2, 3, 4, 1).',
                'Setiap klip yang diletakkan memaparkan bintang garis luar kecil di penjuru kiri bawah sebagai pintasan menambah kesan video kelak.',
                'Klik Rewind Storyboard untuk kembali ke bingkai sifar, kemudian klik Play Storyboard untuk menonton potongan kasar.',
              ],
            },
            {
              heading: 'Menyelitkan Gambar Pegun',
              bullets: [
                'Buka koleksi Pictures dan seret foto terus di antara klip video di atas storyboard.',
                'Movie Maker mengganjakkan klip berikutnya ke kanan secara automatik untuk memberi ruang—tidak perlu memadam secara manual.',
                'Anda masih akan mendengar audio asal klip semasa potongan kasar ini; imbangan aras bunyi dilaraskan dalam Bab 5.',
              ],
            },
          ],
          callouts: [
            { type: 'Tip & Trik', text: 'Anda boleh memainkan filem sama ada melalui butang Play Storyboard atau butang Play di bawah panel Preview.' },
            { type: 'Petunjuk', text: 'Gunakan bar skrol mendatar di bawah storyboard untuk melihat slot klip yang seterusnya.' },
          ],
        },
        simpleExplanation:
          'Menyeret klip dan foto ke Storyboard ibarat menyambungkan gerabak kereta api! Jika anda melepaskan foto di antara dua klip video, gerabak lain berganjak secara automatik untuk memberi ruang, dan Rewind membolehkan anda menonton semula dari saat pertama.',
        additionalNotes: {
          whatItMeans:
            'Susunan potongan kasar (rough-cut) menumpukan pada urutan penceritaan dan rentak—menentukan syot pembukaan, kedudukan foto reaksi dan aliran adegan.',
          whyItMatters:
            'Menonton semula dari awal dengan Rewind Storyboard mendedahkan lompatan adegan yang janggal sebelum anda menghabiskan masa menghias peralihan dan tajuk.',
          howItWorks:
            'Sisipan riak (ripple insertion) mengganjakkan semua klip selepasnya ke hadapan mengikut tempoh foto atau klip video yang disisipkan.',
          purpose:
            'Menyusun urutan naratif yang menarik dengan menggabungkan klip video langsung dan foto pegun serta menyemak potongan kasar.',
          whereItIsUsed:
            'Treler buku Bahasa, laporan video lawatan sambil belajar Sains, garis masa Sejarah dan sorotan sukan.',
          practicalApplications: [
            'Menyelang-nyelikan klip aksi langsung dengan foto berlabel bagi menerangkan fakta penting.',
            'Menyusun semula kad storyboard untuk menguji pembukaan video yang lebih menarik.',
          ],
        },
        realLifeExamples: [
          {
            title: 'Dokumentari Sains Lawatan Lapangan',
            context: 'Projek Video Sekolah',
            description: 'Pelajar menyelitkan foto mikroskop air kolam di antara klip temu bual pelajar supaya penonton melihat penerangan serta bukti dekat.',
          },
        ],
        bungaIntro: 'Susun dan tonton pratonton klip di Studio Video Bab 4 di bawah—lihat bagaimana gambar diselitkan di antara klip video!',
      },
    },
  },
  ch5: {
    title: 'Melengkapkan Video',
    tagline: 'Studio pascaproduksi untuk memotong klip (Split), kesan video, peralihan, imbangan audio & kredit.',
    openingStory:
      'Apabila MTV, VH-1 dan CMT melancarkan video muzik pada era 1980-an, kesan suntingan, peralihan kemas, runut bunyi segerak dan tajuk bergaya mengubah lagu biasa menjadi kisah visual yang sukar dilupakan. Kini tiba masanya menyiapkan filem anda!',
    lessons: {
      '5-1': {
        title: 'Menyunting Video: Potongan, Kesan & Peralihan',
        subtitle: 'Pemotongan bingkai demi bingkai (Split), bintang biru kesan, Slow Down Half, Fade In/Out dan 60 peralihan',
        objectives: [
          'Menggunakan Next Frame dan Split untuk membuang rakaman yang tidak dikehendaki daripada klip',
          'Mengaplikasikan Kesan Video (Slow Down Half, Ease In, Fade In/Out) dan mengecam penunjuk bintang biru',
          'Menyeret Peralihan Video (Circle, Fan In) di antara klip bersebelahan dan pratonton hasilnya',
        ],
        keyTerms: [
          { definition: 'Memotong satu klip video menjadi dua atau lebih klip berasingan pada bingkai pilihan.' },
          { definition: 'Menentukan cara satu klip video, gambar atau teks dipaparkan (cth. Slow Down Half, Fade In, Ease In).' },
          { definition: 'Mengawal cara filem bertukar dari satu klip video atau gambar ke klip seterusnya.' },
          { definition: 'Lencana visual di penjuru kiri bawah klip yang menunjukkan kesan video telah digunakan.' },
        ],
        originalTextbook: {
          summary:
            'Pelajaran 5-1 menggilap potongan kasar—membuang kesilapan bingkai demi bingkai, memperlahankan aksi pantas dengan kesan video dan menyambung adegan dengan peralihan lancar.',
          sections: [
            {
              heading: 'Memotong (Split) & Memadam Rakaman Tidak Diperlukan',
              bullets: [
                'Klik klip untuk memuatkannya dalam panel Preview, kemudian klik Next Frame untuk melangkah satu bingkai demi satu bingkai sehingga titik potong tepat (cth. 0:00:26.73).',
                'Klik butang Split pada panel pratonton untuk membelah klip kepada dua, kemudian pilih bahagian yang tidak diingini dan tekan Delete (atau klik kanan -> Delete).',
              ],
            },
            {
              heading: 'Kesan Video & Peralihan (Transitions)',
              bullets: [
                'Di bawah Edit Movie -> View video effects, seret kesan seperti Ease In, Slow Down, Half, Fade In, From Black dan Fade Out, To Black ke atas klip storyboard.',
                'Apabila kesan ditambah, bintang di penjuru kiri bawah klip bertukar biru (dua bintang biru muncul jika dua kesan digabungkan!).',
                'Di bawah Edit Movie -> View video transitions, pilih daripada 60 peralihan (seperti Circle atau Fan In) dan seret ke kotak kecil peralihan antara klip.',
              ],
            },
          ],
          callouts: [
            { type: 'Maklumat Penting', text: 'Jika dua kesan ditambah pada klip yang sama (seperti Slow Down, Half + Fade Out, To Black), dua bintang biru kecil muncul di penjuru!' },
            { type: 'Tip & Trik', text: 'Anda juga boleh mengklik kanan mana-mana klip yang tidak dikehendaki pada storyboard dan memilih Delete.' },
          ],
        },
        simpleExplanation:
          'Split ibarat gunting ketepatan pada satu bingkai video tunggal untuk membuang bahagian yang tersilap. Kesan (Effect) mengubah cara SATU klip dimainkan (gerak perlahan atau pudar dari hitam), manakala Peralihan (Transition) ialah gaya pintu yang menyambungkan DUA klip bersama (seperti sapuan Circle atau Fan In)!',
        additionalNotes: {
          whatItMeans:
            'Rentak pascaproduksi bergantung pada potongan bersih (splitting), gaya dalaman klip (kesan) dan kesinambungan antara klip (peralihan).',
          whyItMatters:
            'Penyunting profesional tidak membiarkan gegaran kamera atau ruang kosong di awal klip, dan mereka menggunakan Fade In / Fade Out untuk pembukaan serta penutupan yang kemas.',
          howItWorks:
            'Kesan mengubah kelajuan bingkai atau kecerahan setiap klip, manakala peralihan mengadun hujung Klip A bersama permulaan Klip B.',
          purpose:
            'Mengubah rakaman mentah menjadi filem berkualiti dengan membuang kesilapan bingkai demi bingkai, melaras gerak dan menyambung adegan secara lancar.',
          whereItIsUsed:
            'Video muzik, filem pendek, video sorotan, demo produk dan penceritaan YouTube.',
          practicalApplications: [
            'Melangkah bingkai demi bingkai untuk memotong tepat sebelum pengacara mula bercakap.',
            'Menggunakan Slow Down, Half pada aksi pantas supaya penonton dapat melihat butiran dengan jelas.',
          ],
        },
        realLifeExamples: [
          {
            title: 'Filem Pendek Pengembaraan Taman',
            context: 'Pascaproduksi Pelajar',
            description: 'Penyunting memotong 26 saat rakaman bergegar, memperlahankan klip terowong kepada separuh kelajuan, menambah Fade In di awal dan menyambung adegan dengan peralihan Circle serta Fan In.',
          },
        ],
        bungaIntro: 'Selamat datang ke Studio Filem Digital! Langkah bingkai demi bingkai, belah klip, uji peralihan langsung dan lihat bintang biru menyala!',
      },
      '5-2': {
        title: 'Menambah Bunyi, Teks & Mengeksport',
        subtitle: 'Memotong muzik dengan anak panah merah dua hala, Set Audio Levels, Tajuk & Kredit dan Finish Movie',
        objectives: [
          'Meletakkan muzik pada trek Audio/Music di Timeline dan memotong penghujungnya menggunakan anak panah merah dua hala',
          'Mengimbangi audio kamera berbanding muzik latar menggunakan Set Audio Levels',
          'Menambah Tajuk pembukaan beranimasi, Kredit penutup dan mengeksport filem yang siap',
        ],
        keyTerms: [
          { definition: 'Barisan teks di penghujung filem yang menyenaraikan individu yang bertanggungjawab menghasilkan produksi.' },
          { definition: 'Kawalan pelaras yang mengimbangi kelantangan antara Audio asal video dengan trek Audio/Music yang diimport.' },
          { definition: 'Peringkat eksport akhir yang menyimpan filem ke Komputer, CD, E-mel, Web atau kamera DV.' },
        ],
        originalTextbook: {
          summary:
            'Pelajaran 5-2 melengkapkan produksi dengan menambah muzik pada Timeline, memotong lagu mengikut tempoh, membisukan bunyi kamera yang bising, menggayakan tajuk serta kredit dan mengeksport filem akhir.',
          sections: [
            {
              heading: 'Menambah & Memotong Audio + Aras Audio',
              bullets: [
                'Tukar ke Timeline, kembangkan Video (+) dan seret fail audio anda ke trek Audio/Music berhampiran 0:00:00.',
                'Skrol ke penghujung klip muzik sehingga penunjuk bertukar menjadi anak panah merah dua hala, kemudian seret ke kiri untuk memotongnya (cth. ke 0:01:00.00 sambil meninggalkan sedikit ruang untuk kredit).',
                'Klik Set Audio Levels dan seret pelaras ke kanan ke arah Audio/Music jika anda ingin membisukan bunyi latar bising daripada klip video.',
              ],
            },
            {
              heading: 'Tajuk, Kredit & Menyimpan Filem Lengkap',
              bullets: [
                'Klik Make titles or credits -> Add title at the beginning of the movie. Ubah suai animasi (Moving Titles, Layered), fon, saiz dan warna.',
                'Pilih Add credits at the end of the movie untuk menyenaraikan pengarah, penyunting dan kredit muzik.',
                'Di bawah 3. Finish Movie, pilih Save to my computer (atau Save to CD, Send in e-mail, Send to the Web, Send to DV camera) dengan kualiti terbaik untuk main balik.',
              ],
            },
          ],
          callouts: [
            { type: 'Tip & Trik', text: 'Tinggalkan beberapa saat tambahan di penghujung trek muzik supaya muzik tamat dengan lembut di bawah kredit penutup.' },
            { type: 'Maklumat Penting', text: 'Menyimpan filem lengkap menghasilkan fail video yang boleh dimainkan oleh sesiapa sahaja (berbeza dengan fail projek suntingan).' },
          ],
        },
        simpleExplanation:
          'Sentuhan akhir ini menjadikan suntingan seperti filem sebenar: anda memotong hujung lagu supaya tamat serentak dengan video, melaras pelaras audio supaya muzik jelas tanpa gangguan bunyi angin, meletakkan tajuk beranimasi di awal serta kredit di akhir, lalu mengeksport satu fail video untuk dikongsi!',
        additionalNotes: {
          whatItMeans:
            'Adunan audio, tajuk gerakan tipografi dan pengekodan/eksport akhir menggabungkan semua trek Timeline menjadi satu fail filem kendiri.',
          whyItMatters:
            'Fail projek suntingan hanya menyimpan sejarah suntingan pada komputer anda; mengeksport ("Finish Movie") menghasilkan video universal yang semua orang boleh tonton.',
          howItWorks:
            'Pengadun audio melaraskan nisbah bunyi antara trek Audio dan Muzik, manakala pemapar (renderer) menggabungkan bingkai video, peralihan, tajuk dan audio menjadi satu strim.',
          purpose:
            'Mengimbangi trek penceritaan dan muzik, menghargai penyumbang dengan kredit beranimasi serta mengeksport video universal.',
          whereItIsUsed:
            'Penyertaan festival filem, video graduasi sekolah, video muzik, kursus dalam talian dan video media sosial.',
          practicalApplications: [
            'Mengimbangi suara pencerita pada 80% dan muzik latar pada 20% menggunakan kawalan aras audio.',
            'Mengeksport dalam format MP4/WMV berkualiti tinggi untuk tayangan di bilik darjah.',
          ],
        },
        realLifeExamples: [
          {
            title: 'Video Persembahan Kebudayaan Sekolah',
            context: 'Eksport Akhir',
            description: 'Pelajar memotong lagu rasmi kepada 60 saat, menyenyapkan bunyi angin kamera, menambah tajuk pembukaan beranimasi serta kredit kru pelajar untuk tayangan malam keluarga.',
          },
        ],
        bungaIntro: 'Uji Pengadun Aras Audio, potong klip muzik, ubah suai tajuk & kredit pembukaan serta eksport filem anda di bawah!',
      },
    },
  },
};

export function getLocalizedChapter(chapter: ChapterTheme, lang: 'en' | 'ms'): ChapterTheme {
  if (lang === 'en') return chapter;
  const tr = CHAPTERS_MS[chapter.id];
  if (!tr) return chapter;

  const localizedLessons: LessonData[] = chapter.lessons.map((lesson) => {
    const lTr = tr.lessons[lesson.id];
    if (!lTr) return lesson;
    return {
      ...lesson,
      title: lTr.title,
      subtitle: lTr.subtitle,
      objectives: lTr.objectives,
      keyTerms: lesson.keyTerms.map((kt, idx) => ({
        ...kt,
        definition: lTr.keyTerms[idx]?.definition || kt.definition,
      })),
      originalTextbook: lTr.originalTextbook,
      simpleExplanation: lTr.simpleExplanation,
      additionalNotes: lTr.additionalNotes,
      realLifeExamples: lTr.realLifeExamples,
      bungaIntro: lTr.bungaIntro,
    };
  });

  return {
    ...chapter,
    title: tr.title,
    tagline: tr.tagline,
    openingStory: tr.openingStory,
    lessons: localizedLessons,
  };
}
