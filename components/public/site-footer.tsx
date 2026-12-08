/* eslint-disable @next/next/no-img-element, @next/next/no-html-link-for-pages */
export default function SiteFooter() {
  return (
    <div className="gm font-body-md text-body-md">
      <footer className="gm-keep w-full bg-inverse-surface text-inverse-on-surface pt-16 pb-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12">
            <div className="lg:col-span-4 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <img alt="logo-galerimagang.jpeg" className="h-8 w-auto object-contain brightness-110" src="https://lh3.googleusercontent.com/aida/ALJJyrD1qLo0_NVFjoMTmAsuN8_aWKO2ZzeHruUILzC87J8ouociFiTOp9rrlplKXE2aT19FzvnwjppR7pDB-sPDDrNbC7HY4ySDAKAQpPzWbzsSbD9P-Kc7Af8ERKjvkwUCKln4pLoTKAJZhWmdLKKRi7oP1-Vg9nZqW_A_UoZPFhfpE-UV9oJ63E4BLxxUsOnuIEqBffOzk6tQSHXXAhYuoQEnJgg_Ert9LUubCwmnJlQHLxtjiBuspsbb53j2" />
                <div className="flex flex-col">
                  <span className="font-headline-sm text-title-md font-bold tracking-tight text-inverse-on-surface leading-tight">
                    {"GALERI MAGANG"}
                  </span>
                  <span className="font-label-sm text-label-sm uppercase tracking-widest text-outline-variant font-semibold">
                    {"PT Equityworld Futures"}
                  </span>
                </div>
              </div>
              <p className="font-label-md text-label-md tracking-widest text-primary-fixed uppercase font-bold mt-2">
                {"GROW YOUR POTENTIAL. DISCOVER YOUR FUTURE."}
              </p>
              <p className="font-body-sm text-body-sm text-surface-container-highest max-w-sm leading-relaxed">
                {"Platform eksklusif pengembangan talenta, magang terstruktur, dan akselerasi karir profesional industri keuangan berjangka komoditi."}
              </p>
            </div>
            <div className="lg:col-span-3 flex flex-col gap-3">
              <span className="font-label-md text-label-md uppercase tracking-wider text-surface-bright font-bold">
                {"Program & Karir"}
              </span>
              <ul className="flex flex-col gap-2.5 font-body-sm text-body-sm text-surface-container-highest">
                <li className="hover:text-primary-fixed transition-colors">
                  <a data-path="program-magang" href="/program">
                    {"Magang mandiri"}
                  </a>
                </li>
                <li className="hover:text-primary-fixed transition-colors">
                  <a data-path="lowongan-kerja" href="/lowongan">
                    {"Lowongan kerja"}
                  </a>
                </li>
                <li className="hover:text-primary-fixed transition-colors">
                  <a data-path="keunggulan" href="/tentang">
                    {"Keunggulan"}
                  </a>
                </li>
                <li className="hover:text-primary-fixed transition-colors">
                  <a data-path="testimoni" href="/event">
                    {"Testimoni"}
                  </a>
                </li>
                <li className="hover:text-primary-fixed transition-colors">
                  <a data-path="alumni" href="/event">
                    {"Alumni"}
                  </a>
                </li>
              </ul>
            </div>
            <div className="lg:col-span-2 flex flex-col gap-3">
              <span className="font-label-md text-label-md uppercase tracking-wider text-surface-bright font-bold">
                {"Eksplorasi"}
              </span>
              <ul className="flex flex-col gap-2.5 font-body-sm text-body-sm text-surface-container-highest">
                <li className="hover:text-primary-fixed transition-colors">
                  <a data-path="beranda" href="/">
                    {"Beranda"}
                  </a>
                </li>
                <li className="hover:text-primary-fixed transition-colors">
                  <a data-path="tentang-kami" href="/tentang">
                    {"Tentang"}
                  </a>
                </li>
                <li className="hover:text-primary-fixed transition-colors">
                  <a data-path="program-magang" href="/program">
                    {"Program"}
                  </a>
                </li>
                <li className="hover:text-primary-fixed transition-colors">
                  <a data-path="event" href="/event">
                    {"Event"}
                  </a>
                </li>
                <li className="hover:text-primary-fixed transition-colors">
                  <a data-path="faq" href="/faq">
                    {"FAQ"}
                  </a>
                </li>
              </ul>
            </div>
            <div className="lg:col-span-3 flex flex-col gap-3">
              <span className="font-label-md text-label-md uppercase tracking-wider text-surface-bright font-bold">
                {"Kontak Resmi"}
              </span>
              <div className="flex flex-col gap-3 font-body-sm text-body-sm text-surface-container-highest">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px] text-primary-fixed">
                    {"call"}
                  </span>
                  <span>
                    {"WhatsApp: 089673014646"}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px] text-primary-fixed">
                    {"mail"}
                  </span>
                  <span>
                    {"ptewfsurabaya317@gmail.com"}
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-[18px] text-primary-fixed shrink-0">
                    {"location_on"}
                  </span>
                  <span>
                    {"Trillium Office & Residence, Lantai 2, Jl. Pemuda No. 108–116, Kecamatan Genteng, Surabaya, Jawa Timur 60271"}
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 font-body-sm text-body-sm text-surface-container-highest border-t border-white/10">
            <p>
              {"© 2026 GALERI MAGANG – PT Equityworld Futures. All Rights Reserved."}
            </p>
            <div className="flex items-center gap-6">
              <a className="hover:text-primary-fixed transition-colors" href="#">
                {"Syarat & Ketentuan"}
              </a>
              <a className="hover:text-primary-fixed transition-colors" href="#">
                {"Kebijakan Privasi"}
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
