class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary:', error, errorInfo.componentStack);
  }
  render() {
    if (this.state.hasError) {
      return <div className="min-h-screen flex items-center justify-center"><div className="text-center"><h1 className="text-2xl font-bold mb-4">Terjadi Kesalahan</h1><button onClick={() => window.location.reload()} className="px-6 py-2 bg-[var(--primary-color)] text-black rounded-lg">Muat Ulang</button></div></div>;
    }
    return this.props.children;
  }
}

function NewsDetailApp() {
  try {
    const [news, setNews] = React.useState(null);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
      const params = new URLSearchParams(window.location.search);
      const id = params.get('id');
      if (id) loadNews(id);
      else window.location.href = 'news.html';
    }, []);

    const loadNews = async (id) => {
      try {
        const result = await trickleGetObject('news', id);
        setNews(result);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };

    if (loading) return <div className="min-h-screen flex items-center justify-center">Memuat...</div>;
    if (!news) return <div className="min-h-screen flex items-center justify-center">Berita tidak ditemukan</div>;

    const { objectData } = news;

    return (
      <div className="min-h-screen">
        <Header />
        <article className="pt-32 pb-20 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <span className="px-4 py-2 bg-[var(--primary-color)] bg-opacity-20 text-[var(--primary-color)] rounded-full text-sm">
                {objectData.category || 'Umum'}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 glow-text">{objectData.title}</h1>
            <div className="flex items-center gap-4 text-[var(--text-secondary)] mb-8">
              <span>{objectData.author || 'Admin'}</span>
              <span>•</span>
              <span>{new Date(news.createdAt).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
            {objectData.imageUrl && (
              <div className="mb-8 rounded-lg overflow-hidden">
                <img src={objectData.imageUrl} alt={objectData.title} className="w-full h-96 object-cover" />
              </div>
            )}
            <div className="prose prose-invert max-w-none">
              <p className="text-lg text-[var(--text-secondary)] leading-relaxed whitespace-pre-line">{objectData.description}</p>
            </div>
            <div className="mt-12 pt-8 border-t border-[var(--primary-color)] border-opacity-30">
              <a href="news.html" className="inline-flex items-center gap-2 text-[var(--primary-color)] hover:opacity-80">
                <div className="icon-arrow-left text-lg"></div>
                <span>Kembali ke Berita</span>
              </a>
            </div>
          </div>
        </article>
        <Footer />
      </div>
    );
  } catch (error) {
    console.error('NewsDetailApp error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><NewsDetailApp /></ErrorBoundary>);