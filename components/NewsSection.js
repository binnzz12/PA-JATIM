function NewsSection() {
  try {
    const [news, setNews] = React.useState([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
      loadNews();
    }, []);

    const loadNews = async () => {
      try {
        const result = await trickleListObjects('news', 6, true);
        setNews(result.items || []);
      } catch (error) {
        console.error('Error loading news:', error);
      } finally {
        setLoading(false);
      }
    };

    return (
      <section className="py-20 px-4" data-name="news-section" data-file="components/NewsSection.js">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center glow-text">Berita Terbaru</h2>
          
          {loading ? (
            <div className="text-center text-[var(--text-secondary)]">Memuat berita...</div>
          ) : news.length === 0 ? (
            <div className="text-center text-[var(--text-secondary)]">Belum ada berita tersedia</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {news.map((item) => (
                <NewsCard key={item.objectId} news={item} />
              ))}
            </div>
          )}
        </div>
      </section>
    );
  } catch (error) {
    console.error('NewsSection component error:', error);
    return null;
  }
}