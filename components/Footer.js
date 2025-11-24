function Footer() {
  try {
    return (
      <footer className="bg-black bg-opacity-50 border-t border-[var(--primary-color)] border-opacity-30 py-8 mt-20" data-name="footer" data-file="components/Footer.js">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="icon-zap text-2xl text-[var(--primary-color)]"></div>
            <span className="text-xl font-bold">Project Akhirat</span>
          </div>
          <p className="text-[var(--text-secondary)] mb-4">
            Platform berita dan portofolio futuristik
          </p>
          <p className="text-sm text-[var(--text-secondary)]">
            © 2025 Project Akhirat. All rights reserved.
          </p>
        </div>
      </footer>
    );
  } catch (error) {
    console.error('Footer component error:', error);
    return null;
  }
}