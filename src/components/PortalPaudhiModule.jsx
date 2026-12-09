import React, { useMemo, useState } from "react";
import {
  Activity, ArrowLeft, ArrowRight, Baby, BookOpen, CalendarDays, Check, ChevronDown,
  Database, Download, FileText, Heart, HeartPulse, Image, Landmark, Newspaper, Play,
  Search, ShieldCheck, Sparkles, Users, Video,
} from "lucide-react";
import "./PortalPaudhiModule.css";

const SOURCE = "Peraturan Presiden Nomor 60 Tahun 2013 tentang Pengembangan Anak Usia Dini Holistik-Integratif";
const SOURCE_URL = "https://peraturan.bpk.go.id/Details/41430/perpres-no-60-tahun-2013";
const UPDATED = "1 Desember 2026";

const portalMenus = [
  { title: "Informasi PAUDHI", icon: BookOpen },
  { title: "Layanan PAUDHI", icon: HeartPulse },
  { title: "Satu Data PAUDHI", icon: Database },
  { title: "SISMONEV CERIA", icon: Activity },
];
const portalIntros = {
  "Informasi PAUDHI": "Pusat informasi dan edukasi PAUDHI, mulai dari pengenalan hingga kebijakan resmi. Pilih kategori untuk menjelajahi materi, berita, dan media seputar anak usia dini.",
  "Layanan PAUDHI": "[Contoh narasi, sesuaikan dengan rekan] Informasi layanan PAUDHI yang tersedia bagi anak usia dini, keluarga, dan pemangku kepentingan. Rincian layanan akan disesuaikan oleh tim pengembang terkait.",
  "Satu Data PAUDHI": "[Contoh narasi, sesuaikan dengan rekan] Data terpadu PAUDHI sebagai rujukan bersama untuk perencanaan dan pengambilan keputusan. Sumber dan cakupan data akan dilengkapi oleh tim pengembang terkait.",
  "SISMONEV CERIA": "[Contoh narasi, sesuaikan dengan rekan] Sistem monitoring dan evaluasi untuk memantau pelaksanaan PAUDHI. Informasi fitur akan disesuaikan oleh tim pengembang terkait.",
};
const infoSections = [
  { id: "tentang", title: "Tentang PAUDHI", text: "Pengenalan, pengertian, latar belakang, tujuan, manfaat, prinsip, dan ruang lingkup PAUDHI.", icon: Baby },
  { id: "dunia-anak", title: "Dunia Anak Usia Dini", text: "Materi tumbuh kembang, kesehatan, pendidikan, pengasuhan, dan perlindungan anak.", icon: Heart },
  { id: "artikel", title: "Artikel dan Berita", text: "Artikel, kegiatan, cerita inspiratif, dan praktik baik seputar anak usia dini.", icon: Newspaper },
  { id: "media", title: "Media Edukasi", text: "Infografis, video, poster, buku saku, e-book, dan media pembelajaran.", icon: Video },
  { id: "kebijakan", title: "Kebijakan dan Publikasi", text: "Regulasi, pedoman, RAN PAUDHI, dan publikasi resmi terkait PAUDHI.", icon: Landmark },
];

const topics = ["Tumbuh Kembang Anak", "Kesehatan dan Gizi", "Pendidikan Anak Usia Dini", "Pengasuhan dan Keluarga", "Perlindungan dan Hak Anak"];
const articleTypes = ["Berita Kegiatan", "Artikel", "Cerita Inspiratif", "Praktik Baik"];
const mediaTypes = ["Infografis", "Video", "Poster", "Buku saku", "E-book"];
const policyGroups = ["UU dan Perpres", "Permen dan Permenko", "Regulasi daerah", "Pedoman dan panduan", "RAN PAUDHI", "Publikasi"];
const perpresRecord = {
  group: "UU dan Perpres",
  title: "Peraturan Presiden Nomor 60 Tahun 2013 tentang Pengembangan Anak Usia Dini Holistik-Integratif",
  year: "2013",
  status: "Berlaku",
  source: "JDIH BPK",
  sourceUrl: "https://peraturan.bpk.go.id/Details/41430/perpres-no-60-tahun-2013",
  downloadUrl: "https://peraturan.bpk.go.id/Download/68649/Perpres%2060%202013.pdf",
};

function SourceNote({ source = "[Contoh konten]" }) {
  return <div className="portal-source"><span>Sumber: {source === SOURCE ? <a href={SOURCE_URL} target="_blank" rel="noreferrer">{source}</a> : source}</span><span>Diperbarui: {UPDATED}</span></div>;
}

function Chip({ children, active, onClick }) {
  return <button type="button" className={`portal-chip${active ? " is-active" : ""}`} aria-pressed={Boolean(active)} onClick={onClick}>{children}</button>;
}

function SectionHeading({ icon: Icon, eyebrow, title, description }) {
  return <div className="portal-heading"><span className="portal-heading-icon"><Icon size={22} aria-hidden="true" /></span><div><p className="portal-eyebrow">{eyebrow}</p><h2>{title}</h2>{description && <p className="portal-description">{description}</p>}</div></div>;
}

function TentangPage() {
  const items = [
    { title: "Pengertian", icon: Baby, text: "Pengembangan Anak Usia Dini Holistik-Integratif adalah upaya pengembangan anak usia dini yang dilakukan untuk memenuhi kebutuhan esensial anak yang beragam dan saling terkait secara simultan, sistematis, dan terintegrasi.", source: SOURCE },
    { title: "Latar belakang", icon: HeartPulse, text: "[Contoh konten] Latar belakang dan konteks kebijakan PAUDHI akan dilengkapi dari dokumen resmi terkait.", source: "[Contoh konten; dokumen sumber perlu ditambahkan]" },
    { title: "Tujuan", icon: Sparkles, text: "Tujuan umumnya adalah terselenggaranya layanan PAUDHI menuju terwujudnya anak Indonesia yang sehat, cerdas, ceria, dan berakhlak mulia.", source: SOURCE },
    { title: "Manfaat", icon: Heart, text: "[Contoh konten] Uraian manfaat untuk anak, keluarga, penyelenggara layanan, dan pemangku kepentingan akan dilengkapi berdasarkan sumber resmi.", source: "[Contoh konten; dokumen sumber perlu ditambahkan]" },
    { title: "Prinsip", icon: ShieldCheck, text: "Pelayanan yang menyeluruh dan terintegrasi; pelayanan yang berkesinambungan; pelayanan yang non diskriminasi; pelayanan yang tersedia, dapat dijangkau dan terjangkau, serta diterima oleh kelompok masyarakat; partisipasi masyarakat; berbasis budaya yang konstruktif; dan tata kelola pemerintahan yang baik.", source: SOURCE },
    { title: "Ruang lingkup", icon: BookOpen, text: "Pasal 2 ayat (2): a. terpenuhinya kebutuhan esensial anak usia dini secara utuh meliputi kesehatan dan gizi, rangsangan pendidikan, pembinaan moral-emosional dan pengasuhan sehingga anak dapat tumbuh dan berkembang secara optimal sesuai kelompok umur; b. terlindunginya anak dari segala bentuk kekerasan, penelantaran, perlakuan yang salah, dan eksploitasi di manapun anak berada.", source: SOURCE },
  ];
  return <>
    <SectionHeading icon={Baby} eyebrow="Mengenal PAUDHI" title="Tentang PAUDHI" description="Pengembangan anak usia dini membutuhkan dukungan yang utuh dan terhubung." />
    <div className="portal-fact"><strong>Pengertian menurut Perpres 60/2013</strong><p>“{items[0].text}”</p><SourceNote source={SOURCE} /></div>
    <div className="portal-grid portal-grid-3">{items.slice(1).map(({ title, text, icon: Icon, source }) => <article className="portal-card portal-text-card" key={title}><span className="portal-card-icon"><Icon size={21} /></span><h3>{title}</h3><p>{text}</p><SourceNote source={source} /></article>)}</div>
  </>;
}

function DuniaAnakPage() {
  const [topic, setTopic] = useState(topics[0]);
  const [age, setAge] = useState("Semua rentang usia");
  const [audience, setAudience] = useState("Semua target pembaca");
  return <>
    <SectionHeading icon={Heart} eyebrow="Belajar dan bertumbuh" title="Dunia Anak Usia Dini" description="Pilih topik dan sesuaikan materi dengan rentang usia serta peran Anda." />
    <div className="portal-topic-row" aria-label="Kategori materi">{topics.map((item) => <Chip key={item} active={topic === item} onClick={() => setTopic(item)}>{item}</Chip>)}</div>
    <div className="portal-filters"><label>Rentang usia<select value={age} onChange={(event) => setAge(event.target.value)}><option>Semua rentang usia</option><option>0–2 tahun</option><option>2–6 tahun</option></select></label><label>Target pembaca<select value={audience} onChange={(event) => setAudience(event.target.value)}><option>Semua target pembaca</option><option>Orang tua</option><option>Kader</option><option>Pendidik</option></select></label></div>
    <article className="portal-card portal-material"><span className="portal-card-icon"><BookOpen size={21} /></span><div><p className="portal-eyebrow">{topic}</p><h3>[Contoh konten] Materi edukasi untuk {age === "Semua rentang usia" ? "anak usia dini" : age.toLowerCase()}</h3><p>Konten contoh untuk target pembaca: {audience.toLowerCase()}. Materi kesehatan dan gizi perlu direviu atau bersumber dari lembaga berwenang sebelum dipublikasikan.</p><SourceNote /></div></article>
  </>;
}

function ArtikelPage() {
  const [type, setType] = useState("Semua jenis");
  const [query, setQuery] = useState("");
  const [order, setOrder] = useState("Terbaru");
  const filtered = useMemo(() => articleTypes.filter((item) => (type === "Semua jenis" || item === type) && (!query || item.toLowerCase().includes(query.toLowerCase()))), [type, query]);
  return <>
    <SectionHeading icon={Newspaper} eyebrow="Kabar dan wawasan" title="Artikel dan Berita" description="Temukan kabar, tulisan, cerita, dan praktik baik seputar anak usia dini." />
    <div className="portal-toolbar"><div className="portal-topic-row">{["Semua jenis", ...articleTypes].map((item) => <Chip key={item} active={type === item} onClick={() => setType(item)}>{item}</Chip>)}</div><label className="portal-search"><Search size={17} /><span className="portal-sr-only">Cari artikel dan berita</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cari artikel dan berita" /></label><label className="portal-sort">Urutkan<select value={order} onChange={(event) => setOrder(event.target.value)}><option>Terbaru</option><option>Terlama</option></select></label></div>
    <div className="portal-grid portal-grid-2">{filtered.map((item) => <article key={item} className="portal-card portal-article-card"><span className="portal-card-icon"><FileText size={21} /></span><p className="portal-eyebrow">{item}</p><h3>[Contoh konten] {item} PAUDHI</h3><p>Ringkasan contoh akan diganti dengan materi terverifikasi seputar anak usia dini.</p><p className="portal-date"><CalendarDays size={15} />Tanggal: [Contoh konten] · Urutan: {order.toLowerCase()}</p><SourceNote /></article>)}</div>
    {!filtered.length && <p className="portal-empty">Tidak ada contoh konten yang sesuai dengan pencarian.</p>}
  </>;
}

function MediaPage() {
  const [type, setType] = useState("Semua jenis");
  const [theme, setTheme] = useState("Semua tema");
  const [notice, setNotice] = useState("");
  const media = mediaTypes.filter((item) => type === "Semua jenis" || item === type);
  return <>
    <SectionHeading icon={Video} eyebrow="Belajar melalui media" title="Media Edukasi" description="Galeri materi edukasi yang dapat ditelusuri berdasarkan jenis dan tema." />
    <div className="portal-toolbar"><div className="portal-topic-row">{["Semua jenis", ...mediaTypes].map((item) => <Chip key={item} active={type === item} onClick={() => setType(item)}>{item}</Chip>)}</div><label className="portal-sort">Tema<select value={theme} onChange={(event) => setTheme(event.target.value)}><option>Semua tema</option>{topics.map((item) => <option key={item}>{item}</option>)}</select></label></div>
    <div className="portal-grid portal-grid-3">{media.map((item) => <article key={item} className="portal-card portal-media-card"><span className="portal-media-icon">{item === "Video" ? <Video size={28} /> : item === "Infografis" ? <Image size={28} /> : <FileText size={28} />}</span><p className="portal-eyebrow">{item} · {theme}</p><h3>[Contoh konten] Materi edukasi PAUDHI</h3><p>Deskripsi materi dan tema akan diisi setelah aset resmi tersedia.</p><SourceNote /><div className="portal-actions"><button type="button" onClick={() => setNotice(`Berkas ${item.toLowerCase()} contoh belum tersedia.`)}>{item === "Video" ? <><Play size={16} /> Putar</> : <><Download size={16} /> Unduh</>}</button></div></article>)}</div>
    {notice && <p className="portal-notice" role="status"><Check size={16} />{notice}</p>}
  </>;
}

function KebijakanPage() {
  return <>
    <SectionHeading icon={Landmark} eyebrow="Rujukan resmi" title="Kebijakan dan Publikasi" description="Dokumen kebijakan dan publikasi resmi. Pastikan status dokumen diverifikasi sebelum digunakan." />
    <div className="portal-policy-list">{policyGroups.map((group) => {
      const document = group === perpresRecord.group ? perpresRecord : null;
      const title = document?.title || (group === "RAN PAUDHI" ? "RAN PAUDHI 2026–2029 — nomor regulasi belum tersedia" : `[Contoh konten] dokumen ${group.toLowerCase()} PAUDHI`);
      return <section className="portal-policy-group" key={group}><h3>{group}</h3><article className="portal-policy-item"><div>{!document && <p className="portal-eyebrow">[Contoh konten]</p>}<h4>{title}</h4><p className="portal-policy-meta">Tahun: {document?.year || "[Contoh konten]"} <span>Status: {document?.status || "belum diverifikasi"}</span></p><div className="portal-source"><span>Sumber: {document ? <a href={document.sourceUrl} target="_blank" rel="noreferrer">{document.source}</a> : "[Contoh konten; dokumen sumber perlu ditambahkan]"}</span><span>Diperbarui: {UPDATED}</span></div></div>{document ? <a className="portal-download" href={document.downloadUrl} target="_blank" rel="noreferrer"><Download size={17} /> Unduh</a> : <button type="button" className="portal-download" disabled aria-label="Unduhan belum tersedia"><Download size={17} /> Unduh</button>}</article></section>;
    })}</div>
  </>;
}

const detailPages = { tentang: TentangPage, "dunia-anak": DuniaAnakPage, artikel: ArtikelPage, media: MediaPage, kebijakan: KebijakanPage };

function InformasiContent({ onBackIntro }) {
  const [section, setSection] = useState(null);
  const Page = section ? detailPages[section] : null;
  return <div className="portal-info-content">
    <div className="portal-breadcrumb" aria-label="Breadcrumb"><span>Portal PAUDHI</span><span aria-hidden="true">/</span><span>Informasi PAUDHI</span>{section && <><span aria-hidden="true">/</span><span aria-current="page">{infoSections.find((item) => item.id === section)?.title}</span></>}</div>
    {Page ? <><div className="portal-return-row"><button type="button" className="portal-back" onClick={() => setSection(null)}><ArrowLeft size={16} /> Kembali ke kategori</button><button type="button" className="portal-back" onClick={onBackIntro}><ArrowLeft size={16} /> Kembali ke pengantar</button></div><Page /></> : <>
      <button type="button" className="portal-back" onClick={onBackIntro}><ArrowLeft size={16} /> Kembali ke pengantar Informasi PAUDHI</button>
      <SectionHeading icon={BookOpen} eyebrow="Pusat informasi dan edukasi" title="Informasi PAUDHI" description="Pilih bagian untuk mengenal PAUDHI dan menemukan materi yang Anda perlukan." />
      <div className="portal-grid portal-grid-3">{infoSections.map(({ id, title, text, icon: Icon }) => <button type="button" key={id} className="portal-card portal-section-card" onClick={() => { setSection(id); window.scrollTo({ top: document.querySelector(".portal-module")?.offsetTop || 0, behavior: "smooth" }); }}><span className="portal-card-icon"><Icon size={22} /></span><h3>{title}</h3><p>{text}</p><span className="portal-card-link">Buka bagian <ArrowRight size={16} /></span></button>)}</div>
    </>}
  </div>;
}

export default function PortalPaudhiModule() {
  const [portalOpen, setPortalOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [showContents, setShowContents] = useState(false);
  const handlePortalToggle = () => {
    setPortalOpen((open) => !open);
    setActiveMenu(null);
    setShowContents(false);
  };
  const handleMenuSelect = (menu) => {
    setActiveMenu(menu);
    setShowContents(false);
  };
  return <section className="portal-module" aria-label="Portal PAUDHI">
    <div className="portal-launcher">
      <div className="portal-launcher-copy">
        <button type="button" className={`portal-trigger${portalOpen ? " is-open" : ""}`} aria-expanded={portalOpen} aria-controls="portal-navigation" onClick={handlePortalToggle}>
          <span className="portal-trigger-icon"><Users size={20} aria-hidden="true" /></span>
          <span>Portal PAUDHI</span>
          <ChevronDown size={19} className="portal-trigger-chevron" aria-hidden="true" />
        </button>
        <p>Akses terpadu untuk informasi, layanan, data, dan pemantauan PAUDHI.</p>
      </div>
    </div>
    {portalOpen && <>
      <nav id="portal-navigation" className="portal-tabs" aria-label="Menu Portal PAUDHI">{portalMenus.map(({ title, icon: Icon }) => <button type="button" key={title} className={`portal-tab${activeMenu === title ? " is-active" : ""}`} aria-current={activeMenu === title ? "page" : undefined} onClick={() => handleMenuSelect(title)}><Icon size={19} aria-hidden="true" /><span>{title}</span></button>)}</nav>
      {activeMenu && <div className={`portal-panel${!showContents ? " portal-panel-compact" : ""}`} aria-live="polite">{!showContents ? <div className="portal-intro"><span className="portal-intro-icon"><Landmark size={21} aria-hidden="true" /></span><div className="portal-intro-text"><p className="portal-eyebrow">Pengantar menu</p><h2>{activeMenu}</h2><p className="portal-intro-copy">{portalIntros[activeMenu]}</p></div><button type="button" className="portal-pick-button" onClick={() => setShowContents(true)}>Pilih kategori <ArrowRight size={16} /></button></div> : activeMenu === "Informasi PAUDHI" ? <InformasiContent onBackIntro={() => setShowContents(false)} /> : <div className="portal-placeholder"><button type="button" className="portal-back" onClick={() => setShowContents(false)}><ArrowLeft size={16} /> Kembali ke pengantar</button><span className="portal-heading-icon"><Landmark size={22} /></span><h2>{activeMenu}</h2><p>Placeholder isi {activeMenu}. Konten dan fitur disiapkan oleh tim pengembang terkait.</p><span className="portal-example-badge">Placeholder modul</span><SourceNote source="Belum ada konten yang dipublikasikan" /></div>}</div>}
    </>}
  </section>;
}
