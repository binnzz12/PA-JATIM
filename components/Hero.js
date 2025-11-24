function Hero() {
  try {
    return (
      <section className="pt-32 pb-20 px-4" data-name="hero" data-file="components/Hero.js">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 glow-text">
            Project Akhirat
          </h1>
          <p className="text-xl md:text-2xl text-[var(--text-secondary)] mb-8 max-w-3xl mx-auto">
            Platform berita dan portofolio dengan tema futuristik yang menghadirkan informasi terkini
          </p>
          <div className="flex justify-center gap-4">
            <a 
              href="news.html"
              className="px-8 py-3 bg-[var(--primary-color)] text-black rounded-lg font-semibold hover:opacity-80 transition flex items-center gap-2"
            >
              <span>Lihat Berita</span>
              <div className="icon-arrow-right text-xl"></div>
            </a>
            <a 
              href="admin.html"
              className="px-8 py-3 border-2 border-[var(--primary-color)] text-[var(--primary-color)] rounded-lg font-semibold hover:bg-[var(--primary-color)] hover:text-black transition"
            >
              Admin Panel
            </a>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Hero component error:', error);
    return null;
  }
}