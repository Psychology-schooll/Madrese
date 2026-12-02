const areas = [
  { title: 'خودشناسی و ارزیابی', description: 'شناخت الگوها، نیازها و شیوه‌های مواجهه با دشواری‌ها' },
  { title: 'تمرین و رشد فردی', description: 'تمرین‌های هدفمند، تکالیف روزانه و پیگیری مسیر تغییر' },
  { title: 'ارتباط با متخصص', description: 'فضایی امن برای ارتباط آگاهانه میان مراجع و درمانگر' },
  { title: 'یادگیری و آگاهی', description: 'محتوای آموزشی، کارگاه‌ها و برنامه‌های رشد روان‌شناختی' },
];

export default function Home() {
  return (
    <main className="page-shell">
      <nav className="nav">
        <a className="brand" href="/">روانلاین</a>
        <span className="nav-note">خودشناسی، آگاهی، تغییر</span>
      </nav>
      <section className="hero">
        <p className="eyebrow">زیست‌بوم دیجیتال سلامت روان و رشد انسان</p>
        <h1>شناخت عمیق‌تر خود،<br /><span>انتخاب آگاهانه‌تر زندگی</span></h1>
        <p className="intro">روانلاین در حال ساخت فضایی یکپارچه برای خودشناسی، یادگیری، تمرین و دسترسی به خدمات تخصصی روان‌شناسی است.</p>
        <a className="primary-link" href="#areas">آشنایی با بخش‌های روانلاین <span aria-hidden="true">←</span></a>
      </section>
      <section id="areas" className="areas">
        <div className="section-heading">
          <p className="eyebrow">مسیرهای روانلاین</p>
          <h2>از شناخت تا تغییر</h2>
        </div>
        <div className="area-grid">
          {areas.map((area, index) => (
            <article className="area-card" key={area.title}>
              <span className="area-index">۰{index + 1}</span>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
            </article>
          ))}
        </div>
      </section>
      <footer>روانلاین · نسخه در حال توسعه</footer>
    </main>
  );
}
