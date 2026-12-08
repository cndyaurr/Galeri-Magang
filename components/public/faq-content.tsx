/* eslint-disable @next/next/no-img-element, @next/next/no-html-link-for-pages */
export default function FaqContent() {
  return (
    <div className="gm bg-surface font-body-md text-on-surface antialiased relative overflow-x-clip">
      <main className="w-full pt-20 bg-surface min-h-[calc(100vh-20rem)]">
        <div className="flex flex-col w-full relative overflow-hidden">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none select-none overflow-hidden z-0">
            <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-primary-fixed/30 blur-3xl" />
            <div className="absolute top-1/3 -left-48 w-80 h-80 rounded-full bg-tertiary-fixed/30 blur-3xl" />
            <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] rounded-full bg-secondary-fixed/20 blur-3xl" />
            <svg className="trading-wave-1 absolute -top-12 left-0 w-[140%] max-w-none h-auto pointer-events-none opacity-40" fill="none" viewBox="0 0 1600 700" xmlns="http://www.w3.org/2000/svg">
              <path d="M-100,180 C260,60 520,310 880,140 C1140,20 1380,240 1700,120" stroke="rgba(168, 95, 70, 0.22)" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M-80,280 C220,150 480,420 840,230 C1100,80 1320,360 1720,200" stroke="rgba(217, 123, 94, 0.18)" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <svg className="trading-wave-2 absolute top-1/4 -right-16 w-[150%] max-w-none h-auto pointer-events-none opacity-35" fill="none" viewBox="0 0 1600 600" xmlns="http://www.w3.org/2000/svg">
              <path d="M-50,320 C320,180 580,460 920,280 C1180,140 1360,390 1680,260" stroke="rgba(139, 111, 37, 0.16)" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M-120,440 C280,290 640,540 980,380 C1220,260 1440,480 1750,370" stroke="rgba(168, 95, 70, 0.18)" strokeWidth="2.8" strokeLinecap="round" />
            </svg>
            <svg className="trading-wave-3 absolute top-2/3 -left-20 w-[140%] max-w-none h-auto pointer-events-none opacity-30" fill="none" viewBox="0 0 1600 550" xmlns="http://www.w3.org/2000/svg">
              <path d="M-60,220 C340,360 620,140 960,290 C1240,410 1420,210 1720,320" stroke="rgba(87, 99, 61, 0.15)" strokeWidth="2" strokeLinecap="round" />
              <path d="M-100,110 C290,260 580,70 910,210 C1190,320 1380,150 1680,240" stroke="rgba(168, 95, 70, 0.2)" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
          </div>
          <div className="relative z-10 w-full max-w-7xl mx-auto px-margin-mobile md:px-margin space-y-space-xl py-space-xl">
            <section className="flex flex-col items-center text-center max-w-3xl mx-auto space-y-space-md">
              <div className="space-y-space-xs">
                <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
                  {" Frequently Asked Questions "}
                  <span className="text-primary">
                    {"(FAQ)"}
                  </span>
                </h1>
                <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
                  {" Temukan jawaban lengkap seputar program magang bersertifikat, kualifikasi lowongan kerja profesional, konversi SKS, hingga proses seleksi di PT Equityworld Futures Surabaya. "}
                </p>
              </div>
              <div className="w-full pt-space-sm">
                <div className="relative flex items-center w-full bg-surface-container-lowest rounded-xl shadow-md p-2 pl-space-md transition-all focus-within:ring-2 focus-within:ring-primary/40">
                  <span className="material-symbols-outlined text-primary text-[24px]">
                    {"search"}
                  </span>
                  <input aria-label="Cari pertanyaan FAQ" className="w-full bg-transparent border-0 px-space-sm font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-hidden" id="faq-search-input" placeholder="Cari pertanyaan, syarat pendaftaran, jurusan, atau info konversi SKS..." type="text" />
                  <button aria-label="Hapus pencarian" className="hidden w-8 h-8 rounded-full items-center justify-center text-outline hover:text-on-surface transition-colors" id="faq-search-clear" type="button">
                    <span className="material-symbols-outlined text-[18px]">
                      {"close"}
                    </span>
                  </button>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-space-xs mt-space-sm">
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    {"Pencarian Populer:"}
                  </span>
                  <button className="quick-tag px-space-sm py-0.5 rounded-full bg-surface-container-high hover:bg-primary-fixed text-on-surface font-label-sm text-label-sm transition-all" data-keyword="Konversi SKS" type="button">
                    {" Konversi SKS "}
                  </button>
                  <button className="quick-tag px-space-sm py-0.5 rounded-full bg-surface-container-high hover:bg-primary-fixed text-on-surface font-label-sm text-label-sm transition-all" data-keyword={"Uang Saku & Benefit"} type="button">
                    {" Uang Saku & Benefit "}
                  </button>
                  <button className="quick-tag px-space-sm py-0.5 rounded-full bg-surface-container-high hover:bg-primary-fixed text-on-surface font-label-sm text-label-sm transition-all" data-keyword="BAPPEBTI" type="button">
                    {" Sertifikasi Bappebti "}
                  </button>
                  <button className="quick-tag px-space-sm py-0.5 rounded-full bg-surface-container-high hover:bg-primary-fixed text-on-surface font-label-sm text-label-sm transition-all" data-keyword="SMK" type="button">
                    {" Jurusan SMK "}
                  </button>
                  <button className="quick-tag px-space-sm py-0.5 rounded-full bg-surface-container-high hover:bg-primary-fixed text-on-surface font-label-sm text-label-sm transition-all" data-keyword="WPB" type="button">
                    {" WPB License "}
                  </button>
                </div>
              </div>
            </section>
            <section className="flex flex-col items-center">
              <div aria-label="Kategori FAQ" className="w-full flex items-center justify-start md:justify-center overflow-x-auto py-2 gap-space-xs scrollbar-none" role="tablist">
                <button aria-selected="true" className="category-tab active px-space-md py-2.5 rounded-full font-label-md text-label-md flex items-center gap-space-xs whitespace-nowrap transition-all bg-primary-container text-on-primary-container shadow-xs" data-category="all" role="tab" type="button">
                  <span>
                    {"Semua Pertanyaan"}
                  </span>
                  <span className="category-count inline-flex items-center justify-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-surface/20 text-inherit">
                    {"8"}
                  </span>
                </button>
                <button aria-selected="false" className="category-tab px-space-md py-2.5 rounded-full font-label-md text-label-md flex items-center gap-space-xs whitespace-nowrap transition-all bg-surface-container hover:bg-surface-container-high text-on-surface" data-category="magang" role="tab" type="button">
                  <span>
                    {"Program Magang & MBKM"}
                  </span>
                  <span className="category-count inline-flex items-center justify-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-surface-container-highest text-on-surface-variant">
                    {"3"}
                  </span>
                </button>
                <button aria-selected="false" className="category-tab px-space-md py-2.5 rounded-full font-label-md text-label-md flex items-center gap-space-xs whitespace-nowrap transition-all bg-surface-container hover:bg-surface-container-high text-on-surface" data-category="karir" role="tab" type="button">
                  <span>
                    {"Lowongan Kerja & Seleksi"}
                  </span>
                  <span className="category-count inline-flex items-center justify-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-surface-container-highest text-on-surface-variant">
                    {"2"}
                  </span>
                </button>
                <button aria-selected="false" className="category-tab px-space-md py-2.5 rounded-full font-label-md text-label-md flex items-center gap-space-xs whitespace-nowrap transition-all bg-surface-container hover:bg-surface-container-high text-on-surface" data-category="sertifikasi" role="tab" type="button">
                  <span>
                    {"Sertifikasi & Kurikulum"}
                  </span>
                  <span className="category-count inline-flex items-center justify-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-surface-container-highest text-on-surface-variant">
                    {"1"}
                  </span>
                </button>
                <button aria-selected="false" className="category-tab px-space-md py-2.5 rounded-full font-label-md text-label-md flex items-center gap-space-xs whitespace-nowrap transition-all bg-surface-container hover:bg-surface-container-high text-on-surface" data-category="fasilitas" role="tab" type="button">
                  <span>
                    {"Fasilitas & Jam Kerja"}
                  </span>
                  <span className="category-count inline-flex items-center justify-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-surface-container-highest text-on-surface-variant">
                    {"2"}
                  </span>
                </button>
              </div>
            </section>
            <section className="max-w-4xl mx-auto w-full space-y-space-md" id="faq-accordion-container">
              <article className="faq-card bg-surface-container-lowest rounded-xl shadow-xs hover:shadow-md transition-all overflow-hidden" data-categories="magang" data-keywords="konversi sks kampus merdeka mandiri kurikulum laporan logbook mentor 20 sks bimbingan">
                <button aria-expanded="true" className="faq-toggle w-full px-space-lg py-space-md flex items-center justify-between gap-space-md text-left transition-colors focus:outline-hidden" type="button">
                  <div className="flex items-start md:items-center gap-space-sm min-w-0">
                    <span className="px-space-sm py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm shrink-0">
                      {" Magang & MBKM "}
                    </span>
                    <span className="font-title-md text-title-md text-on-surface">
                      {" Apakah program magang ini diakui untuk konversi SKS kampus (Kampus Merdeka / Magang Mandiri)? "}
                    </span>
                  </div>
                  <span className="material-symbols-outlined text-outline transition-transform duration-300 transform shrink-0 rotate-180">
                    {" expand_more "}
                  </span>
                </button>
                <div className="faq-content px-space-lg pb-space-md pt-0 text-on-surface-variant font-body-md text-body-md">
                  <div className="p-space-md rounded-lg bg-surface-container-low text-on-surface space-y-space-xs">
                    <p>
                      <strong>
                        {"Ya, 100% kompatibel."}
                      </strong>
                      {" Program magang di PT Equityworld Futures dapat dikonversikan hingga "}
                      <strong>
                        {"20 SKS"}
                      </strong>
                      {" sesuai ketentuan kurikulum perguruan tinggi Anda. Kami menyediakan lembar persetujuan resmi, evaluasi mingguan (logbook terverifikasi), penilaian berkala dari mentor berlisensi WPB, serta laporan akhir komprehensif yang siap diajukan ke Dosen Pembimbing Lapangan (DPL) maupun Kaprodi. "}
                    </p>
                    <div className="flex items-center gap-space-xs text-primary pt-space-xs font-label-md text-label-md">
                      <span className="material-symbols-outlined text-[18px]">
                        {"verified_user"}
                      </span>
                      <span>
                        {"Dokumen resmi ditandatangani Branch Manager berstempel resmi perusahaan."}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
              <article className="faq-card bg-surface-container-lowest rounded-xl shadow-xs hover:shadow-md transition-all overflow-hidden" data-categories="magang" data-keywords="luar surabaya smk mahasiswa universitas kos trillium residence akomodasi administrasi">
                <button aria-expanded="false" className="faq-toggle w-full px-space-lg py-space-md flex items-center justify-between gap-space-md text-left transition-colors focus:outline-hidden" type="button">
                  <div className="flex items-start md:items-center gap-space-sm min-w-0">
                    <span className="px-space-sm py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm shrink-0">
                      {" Magang & MBKM "}
                    </span>
                    <span className="font-title-md text-title-md text-on-surface">
                      {" Apakah siswa SMK atau mahasiswa dari luar kota Surabaya bisa mendaftar? "}
                    </span>
                  </div>
                  <span className="material-symbols-outlined text-outline transition-transform duration-300 transform shrink-0">
                    {" expand_more "}
                  </span>
                </button>
                <div className="faq-content hidden px-space-lg pb-space-md pt-0 text-on-surface-variant font-body-md text-body-md">
                  <div className="p-space-md rounded-lg bg-surface-container-low text-on-surface space-y-space-xs">
                    <p>
                      <strong>
                        {"Sangat bisa."}
                      </strong>
                      {" Kami menyambut siswa SMK sederajat (jurusan Bisnis Manajemen, Akuntansi, Multimedia, Pemasaran, RPL) serta mahasiswa aktif dari berbagai penjuru tanah air. Lokasi Trillium Office & Residence Surabaya berada di pusat kota dengan akses transportasi publik prima dan dikelilingi hunian kost mahasiswa yang nyaman. Tim Human Capital kami dapat memberikan panduan rujukan hunian terdekat. "}
                    </p>
                  </div>
                </div>
              </article>
              <article className="faq-card bg-surface-container-lowest rounded-xl shadow-xs hover:shadow-md transition-all overflow-hidden" data-categories="karir" data-keywords="lowongan kerja fresh graduate analis pasar komoditi public relations management trainee mt karir">
                <button aria-expanded="false" className="faq-toggle w-full px-space-lg py-space-md flex items-center justify-between gap-space-md text-left transition-colors focus:outline-hidden" type="button">
                  <div className="flex items-start md:items-center gap-space-sm min-w-0">
                    <span className="px-space-sm py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm shrink-0">
                      {" Lowongan Kerja "}
                    </span>
                    <span className="font-title-md text-title-md text-on-surface">
                      {" Apa saja jalur lowongan kerja profesional yang tersedia bagi fresh graduate? "}
                    </span>
                  </div>
                  <span className="material-symbols-outlined text-outline transition-transform duration-300 transform shrink-0">
                    {" expand_more "}
                  </span>
                </button>
                <div className="faq-content hidden px-space-lg pb-space-md pt-0 text-on-surface-variant font-body-md text-body-md">
                  <div className="p-space-md rounded-lg bg-surface-container-low text-on-surface space-y-space-xs">
                    <p>
                      {" Kami membuka kesempatan akselerasi untuk beberapa divisi strategis: "}
                    </p>
                    <ul className="list-disc list-inside space-y-1 font-body-sm text-body-sm text-on-surface-variant">
                      <li>
                        <strong>
                          {"Financial Market Analyst:"}
                        </strong>
                        {" Analisis fundamental dan teknikal perdagangan valuta & komoditas dunia."}
                      </li>
                      <li>
                        <strong>
                          {"Derivatives Trading Studio:"}
                        </strong>
                        {" Perumusan strategi eksekusi transaksi pasar bilateral & multilateral."}
                      </li>
                      <li>
                        <strong>
                          {"Public Relations & Brand Partnership:"}
                        </strong>
                        {" Manajemen relasi media, edukasi publik, dan ekspansi kelembagaan."}
                      </li>
                      <li>
                        <strong>
                          {"Management Trainee (Fast-Track Leadership):"}
                        </strong>
                        {" Jalur percepatan menuju jabatan struktural Branch Associate."}
                      </li>
                    </ul>
                  </div>
                </div>
              </article>
              <article className="faq-card bg-surface-container-lowest rounded-xl shadow-xs hover:shadow-md transition-all overflow-hidden" data-categories="sertifikasi" data-keywords="sertifikasi bappebti kurikulum jfx bursa berjangka jakarta kliring kbi lisensi pialang kompetensi">
                <button aria-expanded="false" className="faq-toggle w-full px-space-lg py-space-md flex items-center justify-between gap-space-md text-left transition-colors focus:outline-hidden" type="button">
                  <div className="flex items-start md:items-center gap-space-sm min-w-0">
                    <span className="px-space-sm py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm shrink-0">
                      {" Sertifikasi & Regulasi "}
                    </span>
                    <span className="font-title-md text-title-md text-on-surface">
                      {" Apakah peserta magang mendapatkan sertifikat resmi BAPPEBTI? "}
                    </span>
                  </div>
                  <span className="material-symbols-outlined text-outline transition-transform duration-300 transform shrink-0">
                    {" expand_more "}
                  </span>
                </button>
                <div className="faq-content hidden px-space-lg pb-space-md pt-0 text-on-surface-variant font-body-md text-body-md">
                  <div className="p-space-md rounded-lg bg-surface-container-low text-on-surface space-y-space-xs">
                    <p>
                      {" Seluruh peserta yang menuntaskan fellowship magang menerima "}
                      <strong>
                        {"Sertifikat Industri Resmi"}
                      </strong>
                      {" berkredensial korporasi PT Equityworld Futures yang mengacu pada standar kompetensi profesi industri PBK (Perdagangan Berjangka Komoditi) di bawah naungan BAPPEBTI. Selain itu, peserta dengan performa unggul diprioritaskan mendapat beasiswa sertifikasi profesi Wakil Pialang Berjangka (WPB). "}
                    </p>
                  </div>
                </div>
              </article>
              <article className="faq-card bg-surface-container-lowest rounded-xl shadow-xs hover:shadow-md transition-all overflow-hidden" data-categories="fasilitas" data-keywords="fasilitas dealing room meja monitor bimbingan 1 on 1 wpb trillium wifi pantry benefit uang saku">
                <button aria-expanded="false" className="faq-toggle w-full px-space-lg py-space-md flex items-center justify-between gap-space-md text-left transition-colors focus:outline-hidden" type="button">
                  <div className="flex items-start md:items-center gap-space-sm min-w-0">
                    <span className="px-space-sm py-0.5 rounded-full bg-surface-variant text-on-surface font-label-sm text-label-sm shrink-0">
                      {" Fasilitas & Lingkungan "}
                    </span>
                    <span className="font-title-md text-title-md text-on-surface">
                      {" Fasilitas apa saja yang didapatkan peserta selama menjalani magang? "}
                    </span>
                  </div>
                  <span className="material-symbols-outlined text-outline transition-transform duration-300 transform shrink-0">
                    {" expand_more "}
                  </span>
                </button>
                <div className="faq-content hidden px-space-lg pb-space-md pt-0 text-on-surface-variant font-body-md text-body-md">
                  <div className="p-space-md rounded-lg bg-surface-container-low text-on-surface space-y-space-xs">
                    <p>
                      {" Lingkungan kerja kami didesain setara dealing room bursa global: "}
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-space-sm pt-space-xs">
                      <div className="flex items-start gap-space-xs font-body-sm text-body-sm text-on-surface">
                        <span className="material-symbols-outlined text-secondary text-[18px] shrink-0">
                          {"desktop_windows"}
                        </span>
                        <span>
                          {"Workstation Dealing Room interaktif dengan data chart real-time."}
                        </span>
                      </div>
                      <div className="flex items-start gap-space-xs font-body-sm text-body-sm text-on-surface">
                        <span className="material-symbols-outlined text-secondary text-[18px] shrink-0">
                          {"support_agent"}
                        </span>
                        <span>
                          {"Mentorship 1-on-1 intensif harian dari Senior Market Specialist."}
                        </span>
                      </div>
                      <div className="flex items-start gap-space-xs font-body-sm text-body-sm text-on-surface">
                        <span className="material-symbols-outlined text-secondary text-[18px] shrink-0">
                          {"workspace_premium"}
                        </span>
                        <span>
                          {"Akses gratis materi workshop eksklusif & simulasi portofolio."}
                        </span>
                      </div>
                      <div className="flex items-start gap-space-xs font-body-sm text-body-sm text-on-surface">
                        <span className="material-symbols-outlined text-secondary text-[18px] shrink-0">
                          {"local_cafe"}
                        </span>
                        <span>
                          {"Fasilitas pantry premium, high-speed fiber internet, & lounge kolaboratif."}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
              <article className="faq-card bg-surface-container-lowest rounded-xl shadow-xs hover:shadow-md transition-all overflow-hidden" data-categories="magang" data-keywords="durasi pelaksanaan magang 3 bulan 6 bulan semester reguler periode batch jadwal jam kerja">
                <button aria-expanded="false" className="faq-toggle w-full px-space-lg py-space-md flex items-center justify-between gap-space-md text-left transition-colors focus:outline-hidden" type="button">
                  <div className="flex items-start md:items-center gap-space-sm min-w-0">
                    <span className="px-space-sm py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm shrink-0">
                      {" Magang & MBKM "}
                    </span>
                    <span className="font-title-md text-title-md text-on-surface">
                      {" Berapa lama durasi pelaksanaan program magang? "}
                    </span>
                  </div>
                  <span className="material-symbols-outlined text-outline transition-transform duration-300 transform shrink-0">
                    {" expand_more "}
                  </span>
                </button>
                <div className="faq-content hidden px-space-lg pb-space-md pt-0 text-on-surface-variant font-body-md text-body-md">
                  <div className="p-space-md rounded-lg bg-surface-container-low text-on-surface space-y-space-xs">
                    <p>
                      {" Durasi program bersifat adaptif sesuai kalender institusi: "}
                    </p>
                    <ul className="list-disc list-inside space-y-1 font-body-sm text-body-sm text-on-surface-variant">
                      <li>
                        <strong>
                          {"Batch Standar (3 Bulan):"}
                        </strong>
                        {" Ideal untuk kurikulum Praktik Kerja Lapangan (PKL) SMK dan magang mandiri kampus."}
                      </li>
                      <li>
                        <strong>
                          {"Batch Intensif MBKM (6 Bulan / 1 Semester):"}
                        </strong>
                        {" Dikhususkan bagi mahasiswa program konversi penuh 20 SKS dengan riset pasar mendalam."}
                      </li>
                      <li>
                        <strong>
                          {"Jam Kerja:"}
                        </strong>
                        {" Senin – Jumat pukul 08.30 – 16.30 WIB (Sabtu, Minggu, dan Libur Nasional Bursa libur penuh)."}
                      </li>
                    </ul>
                  </div>
                </div>
              </article>
              <article className="faq-card bg-surface-container-lowest rounded-xl shadow-xs hover:shadow-md transition-all overflow-hidden" data-categories="karir" data-keywords="tahapan seleksi pendaftaran cv wawancara onboarding proses durasi interview lolos">
                <button aria-expanded="false" className="faq-toggle w-full px-space-lg py-space-md flex items-center justify-between gap-space-md text-left transition-colors focus:outline-hidden" type="button">
                  <div className="flex items-start md:items-center gap-space-sm min-w-0">
                    <span className="px-space-sm py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm shrink-0">
                      {" Lowongan Kerja & Seleksi "}
                    </span>
                    <span className="font-title-md text-title-md text-on-surface">
                      {" Bagaimana tahapan seleksi penerimaan magang dan kerja di PT Equityworld Futures? "}
                    </span>
                  </div>
                  <span className="material-symbols-outlined text-outline transition-transform duration-300 transform shrink-0">
                    {" expand_more "}
                  </span>
                </button>
                <div className="faq-content hidden px-space-lg pb-space-md pt-0 text-on-surface-variant font-body-md text-body-md">
                  <div className="p-space-md rounded-lg bg-surface-container-low text-on-surface space-y-space-xs">
                    <p>
                      {" Proses berlangsung cepat, transparan, dan tanpa dipungut biaya apa pun: "}
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-space-sm pt-space-xs">
                      <div className="p-space-xs bg-surface rounded-lg">
                        <span className="font-label-sm text-label-sm text-primary block">
                          {"Tahap 01"}
                        </span>
                        <span className="font-title-md text-label-md text-on-surface font-semibold block">
                          {"Registrasi Online"}
                        </span>
                        <span className="font-body-sm text-[12px] text-on-surface-variant">
                          {"Submit data CV & berkas portal."}
                        </span>
                      </div>
                      <div className="p-space-xs bg-surface rounded-lg">
                        <span className="font-label-sm text-label-sm text-primary block">
                          {"Tahap 02"}
                        </span>
                        <span className="font-title-md text-label-md text-on-surface font-semibold block">
                          {"Screening Berkas"}
                        </span>
                        <span className="font-body-sm text-[12px] text-on-surface-variant">
                          {"Pengecekan berkas (1-2 hari)."}
                        </span>
                      </div>
                      <div className="p-space-xs bg-surface rounded-lg">
                        <span className="font-label-sm text-label-sm text-primary block">
                          {"Tahap 03"}
                        </span>
                        <span className="font-title-md text-label-md text-on-surface font-semibold block">
                          {"Wawancara Ramah"}
                        </span>
                        <span className="font-body-sm text-[12px] text-on-surface-variant">
                          {"Sesi bincang minat & potensi."}
                        </span>
                      </div>
                      <div className="p-space-xs bg-surface rounded-lg">
                        <span className="font-label-sm text-label-sm text-primary block">
                          {"Tahap 04"}
                        </span>
                        <span className="font-title-md text-label-md text-on-surface font-semibold block">
                          {"Onboarding Resmi"}
                        </span>
                        <span className="font-body-sm text-[12px] text-on-surface-variant">
                          {"Pemberian ID card & mentor."}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
              <article className="faq-card bg-surface-container-lowest rounded-xl shadow-xs hover:shadow-md transition-all overflow-hidden" data-categories="fasilitas" data-keywords="karyawan tetap serapan talenta 94% promosi kontrak rekrutmen permanen bonus jenjang karir">
                <button aria-expanded="false" className="faq-toggle w-full px-space-lg py-space-md flex items-center justify-between gap-space-md text-left transition-colors focus:outline-hidden" type="button">
                  <div className="flex items-start md:items-center gap-space-sm min-w-0">
                    <span className="px-space-sm py-0.5 rounded-full bg-surface-variant text-on-surface font-label-sm text-label-sm shrink-0">
                      {" Fasilitas & Karir "}
                    </span>
                    <span className="font-title-md text-title-md text-on-surface">
                      {" Apakah ada peluang diangkat menjadi karyawan tetap setelah lulus magang? "}
                    </span>
                  </div>
                  <span className="material-symbols-outlined text-outline transition-transform duration-300 transform shrink-0">
                    {" expand_more "}
                  </span>
                </button>
                <div className="faq-content hidden px-space-lg pb-space-md pt-0 text-on-surface-variant font-body-md text-body-md">
                  <div className="p-space-md rounded-lg bg-surface-container-low text-on-surface space-y-space-xs">
                    <p>
                      <strong>
                        {"Peluang sangat terbuka lebar."}
                      </strong>
                      {" PT Equityworld Futures memprioritaskan alumni magang kami untuk pengisian formasi staf tetap. Rasio retensi dan penyerapan talenta mencapai lebih dari "}
                      <strong>
                        {"94%"}
                      </strong>
                      {". Rekan-rekan yang menunjukkan integritas, kedisiplinan, dan ketajaman analisis pasar akan langsung ditawarkan kontrak kerja definitif sebelum masa perkuliahan mereka rampung. "}
                    </p>
                  </div>
                </div>
              </article>
              <div className="hidden text-center py-space-xl space-y-space-sm bg-surface-container-low rounded-xl" id="faq-no-results">
                <span className="material-symbols-outlined text-outline text-[48px]">
                  {"search_off"}
                </span>
                <h2 className="font-headline-sm text-headline-sm text-on-surface">
                  {"Pertanyaan Tidak Ditemukan"}
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-md mx-auto">
                  {" Kata kunci yang Anda cari belum memiliki jawaban instan. Silakan hubungi tim rekrutmen kami melalui layanan WhatsApp atau pusat bantuan di bawah. "}
                </p>
                <button className="inline-flex items-center gap-space-xs px-space-md py-space-xs bg-primary text-on-primary font-label-md text-label-md rounded-lg hover:bg-primary-container transition-all" id="faq-reset-btn" type="button">
                  <span className="material-symbols-outlined text-[18px]">
                    {"refresh"}
                  </span>
                  <span>
                    {"Reset Pencarian"}
                  </span>
                </button>
              </div>
            </section>
            <section className="space-y-space-md pt-space-md">
              <div className="text-center max-w-xl mx-auto space-y-1">
                <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest font-bold">
                  {"PUSAT BANTUAN INTERAKTIF"}
                </span>
                <h2 className="font-headline-md text-headline-md text-on-surface">
                  {"Masih Membutuhkan Pendampingan?"}
                </h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {"Pilih saluran konsultasi yang paling relevan dengan status akademik Anda."}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
                <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-space-md">
                  <div className="space-y-space-sm">
                    <div className="w-12 h-12 rounded-lg bg-primary-fixed flex items-center justify-center text-on-primary-fixed">
                      <span className="material-symbols-outlined text-[26px]">
                        {"school"}
                      </span>
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-title-md text-title-md text-on-surface">
                        {"Kemitraan Kampus & MBKM"}
                      </h3>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        {" Layanan khusus dosen, ketua jurusan, dan koordinator PKL SMK untuk penandatanganan MoU & sinkronisasi SKS. "}
                      </p>
                    </div>
                  </div>
                  <a className="inline-flex items-center justify-between w-full px-space-md py-2.5 rounded-lg bg-surface-container hover:bg-primary hover:text-on-primary text-on-surface font-label-md text-label-md transition-all group" href="https://wa.me/6289673014646?text=Halo%20Admin%20PT%20Equityworld%20Futures,%20saya%20ingin%20berkonsultasi%20mengenai%20kemitraan%20kampus/MBKM" rel="noopener noreferrer" target="_blank">
                    <span>
                      {"Hubungi PIC Kemitraan"}
                    </span>
                    <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">
                      {"arrow_forward"}
                    </span>
                  </a>
                </div>
                <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-space-md">
                  <div className="space-y-space-sm">
                    <div className="w-12 h-12 rounded-lg bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed">
                      <span className="material-symbols-outlined text-[26px]">
                        {"support_agent"}
                      </span>
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-title-md text-title-md text-on-surface">
                        {"Helpdesk Rekrutmen Peserta"}
                      </h3>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        {" Bantuan cepat kendala teknis form registrasi, pertanyaan syarat kualifikasi, atau validasi berkas portofolio. "}
                      </p>
                    </div>
                  </div>
                  <a className="inline-flex items-center justify-between w-full px-space-md py-2.5 rounded-lg bg-surface-container hover:bg-secondary hover:text-on-secondary text-on-surface font-label-md text-label-md transition-all group" href="https://wa.me/6289673014646?text=Halo%20Tim%20Rekrutmen%20PT%20Equityworld%20Futures,%20saya%20butuh%20bantuan%20terkait%20pendaftaran" rel="noopener noreferrer" target="_blank">
                    <span>
                      {"Chat Helpdesk Seleksi"}
                    </span>
                    <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">
                      {"chat"}
                    </span>
                  </a>
                </div>
                <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-space-md">
                  <div className="space-y-space-sm">
                    <div className="w-12 h-12 rounded-lg bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed">
                      <span className="material-symbols-outlined text-[26px]">
                        {"download_for_offline"}
                      </span>
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-title-md text-title-md text-on-surface">
                        {"Unduh Panduan Lengkap (PDF)"}
                      </h3>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        {" Silabus kurikulum magang, template surat permohonan universitas, dan handbook kode etik Trillium Office. "}
                      </p>
                    </div>
                  </div>
                  <a className="inline-flex items-center justify-between w-full px-space-md py-2.5 rounded-lg bg-surface-container hover:bg-tertiary hover:text-on-tertiary text-on-surface font-label-md text-label-md transition-all group" href="#" data-alert={"Buku Panduan Magang & Syarat Resmi 2026 sedang diunduh dalam format PDF."}>
                    <span>
                      {"Unduh Buku Panduan"}
                    </span>
                    <span className="material-symbols-outlined text-[18px] group-hover:translate-y-0.5 transition-transform">
                      {"file_download"}
                    </span>
                  </a>
                </div>
              </div>
            </section>
            <section className="relative w-full rounded-2xl overflow-hidden shadow-lg bg-primary-container text-on-primary-container p-space-lg md:p-space-xl">
              <div className="absolute -right-16 -bottom-16 w-80 h-80 rounded-full bg-primary/20 blur-2xl pointer-events-none" />
              <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" fill="none" viewBox="0 0 800 300">
                <path d="M0 250 C300 200 450 350 800 150 L800 300 L0 300 Z" fill="currentColor" />
              </svg>
              <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-space-lg">
                <div className="space-y-space-xs max-w-2xl text-center lg:text-left">
                  <div className="inline-flex items-center gap-space-xs px-space-sm py-1 rounded-full bg-on-primary-container/10 font-label-sm text-label-sm tracking-wide">
                    <span className="material-symbols-outlined text-[15px]">
                      {"headset_mic"}
                    </span>
                    <span>
                      {"RESPON CEPAT KONSULTASI RESMI"}
                    </span>
                  </div>
                  <h2 className="font-headline-md text-headline-md font-bold tracking-tight text-on-primary-container">
                    {" Pertanyaan Anda Belum Terjawab? "}
                  </h2>
                  <p className="font-body-md text-body-md text-on-primary-container/90">
                    {" Hubungi tim rekrutmen dan kemitraan kami secara langsung via WhatsApp atau jadwalkan sesi kunjungan studi ke Trillium Office Lantai 2, Surabaya. "}
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row items-center gap-space-sm w-full lg:w-auto shrink-0">
                  <a className="w-full sm:w-auto inline-flex items-center justify-center gap-space-xs px-space-lg py-3 rounded-lg bg-surface text-primary font-label-md text-label-md hover:bg-surface-bright transition-all shadow-md text-center" href="https://wa.me/6289673014646" rel="noopener noreferrer" target="_blank">
                    <span className="material-symbols-outlined text-[20px]">
                      {"chat"}
                    </span>
                    <span>
                      {"WhatsApp: 089673014646"}
                    </span>
                  </a>
                  <a className="w-full sm:w-auto inline-flex items-center justify-center gap-space-xs px-space-lg py-3 rounded-lg bg-on-primary-container text-primary-container font-label-md text-label-md hover:bg-surface-bright transition-all shadow-md text-center" data-path="register" href="/register">
                    <span>
                      {"Daftar Magang Sekarang"}
                    </span>
                    <span className="material-symbols-outlined text-[18px]">
                      {"arrow_forward"}
                    </span>
                  </a>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
