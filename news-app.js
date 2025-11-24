class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Terjadi Kesalahan</h1>
            <button onClick={() => window.location.reload()} className="px-6 py-2 bg-[var(--primary-color)] text-black rounded-lg">
              Muat Ulang
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function NewsApp() {
  try {
    const [news, setNews] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [filter, setFilter] = React.useState('all');

    React.useEffect(() => {
      loadNews();
    }, []);

    const loadNews = async () => {
      try {
        const result = await trickleListObjects('news', 100, true);
        setNews(result.items || []);
      } catch (error) {
        console.error('Error loading news:', error);
      } finally {
        setLoading(false);
      }
    };

    const categories = ['all', ...new Set(news.map(n => n.objectData.category).filter(Boolean))];
    const filteredNews = filter === 'all' ? news : news.filter(n => n.objectData.category === filter);

    return (
      <div className="min-h-screen">
        <Header />
        <div className="pt-32 pb-20 px-4">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-5xl font-bold mb-8 glow-text">Semua Berita</h1>
            
            <div className="flex gap-2 mb-8 flex-wrap">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 rounded-lg transition ${
                    filter === cat 
                      ? 'bg-[var(--primary-color)] text-black' 
                      : 'bg-[var(--primary-color)] bg-opacity-20 text-[var(--primary-color)]'
                  }`}
                >
                  {cat === 'all' ? 'Semua' : cat}
                </button>
              ))}
            </div>

            {loading ? (
              <div className="text-center">Memuat berita...</div>
            ) : filteredNews.length === 0 ? (
              <div className="text-center text-[var(--text-secondary)]">Belum ada berita</div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredNews.map(item => <NewsCard key={item.objectId} news={item} />)}
              </div>
            )}
          </div>
        </div>
        <Footer />
      </div>
    );
  } catch (error) {
    console.error('NewsApp error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><NewsApp /></ErrorBoundary>);