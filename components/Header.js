function Header() {
  try {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);

    return (
      <header className="fixed top-0 left-0 right-0 z-50 bg-[var(--secondary-color)] bg-opacity-95 border-b border-[var(--primary-color)] border-opacity-30" data-name="header" data-file="components/Header.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="icon-zap text-2xl text-[var(--primary-color)] glow-text"></div>
              <span className="text-xl font-bold glow-text">Project Akhirat</span>
            </div>

            <nav className="hidden md:flex space-x-8">
              <a href="index.html" className="text-[var(--text-primary)] hover:text-[var(--primary-color)] transition">Beranda</a>
              <a href="news.html" className="text-[var(--text-primary)] hover:text-[var(--primary-color)] transition">Berita</a>
              <a href="schedule.html" className="text-[var(--text-primary)] hover:text-[var(--primary-color)] transition">Jadwal</a>
              <a href="admin.html" className="text-[var(--text-primary)] hover:text-[var(--primary-color)] transition">Admin</a>
            </nav>

            <button 
              className="md:hidden text-[var(--primary-color)]"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <div className={`icon-${isMenuOpen ? 'x' : 'menu'} text-2xl`}></div>
            </button>
          </div>

          {isMenuOpen && (
            <div className="md:hidden pb-4">
              <a href="index.html" className="block py-2 text-[var(--text-primary)] hover:text-[var(--primary-color)]">Beranda</a>
              <a href="news.html" className="block py-2 text-[var(--text-primary)] hover:text-[var(--primary-color)]">Berita</a>
              <a href="schedule.html" className="block py-2 text-[var(--text-primary)] hover:text-[var(--primary-color)]">Jadwal</a>
              <a href="admin.html" className="block py-2 text-[var(--text-primary)] hover:text-[var(--primary-color)]">Admin</a>
            </div>
          )}
        </div>
      </header>
    );
  } catch (error) {
    console.error('Header component error:', error);
    return null;
  }
}