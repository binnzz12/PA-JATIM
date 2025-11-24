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

function ScheduleDetailApp() {
  try {
    const [schedule, setSchedule] = React.useState(null);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
      const params = new URLSearchParams(window.location.search);
      const id = params.get('id');
      if (id) loadSchedule(id);
      else window.location.href = 'schedule.html';
    }, []);

    const loadSchedule = async (id) => {
      try {
        const result = await trickleGetObject('schedule', id);
        setSchedule(result);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };

    if (loading) return <div className="min-h-screen flex items-center justify-center">Memuat...</div>;
    if (!schedule) return <div className="min-h-screen flex items-center justify-center">Jadwal tidak ditemukan</div>;

    const { objectData } = schedule;
    const formatDate = (dateStr) => {
      const date = new Date(dateStr);
      return date.toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' });
    };

    return (
      <div className="min-h-screen">
        <Header />
        <article className="pt-32 pb-20 px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-8 glow-text">{objectData.title}</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="bg-black bg-opacity-30 border border-[var(--primary-color)] border-opacity-30 rounded-lg p-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-[var(--accent-color)] flex items-center justify-center">
                    <div className="icon-calendar text-xl text-white"></div>
                  </div>
                  <div>
                    <div className="text-xs text-[var(--text-secondary)]">Tanggal</div>
                    <div className="font-semibold">{formatDate(objectData.date)}</div>
                  </div>
                </div>
              </div>
              
              <div className="bg-black bg-opacity-30 border border-[var(--primary-color)] border-opacity-30 rounded-lg p-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-[var(--accent-color)] flex items-center justify-center">
                    <div className="icon-clock text-xl text-white"></div>
                  </div>
                  <div>
                    <div className="text-xs text-[var(--text-secondary)]">Waktu</div>
                    <div className="font-semibold">{objectData.startTime} {objectData.endTime && `- ${objectData.endTime}`}</div>
                  </div>
                </div>
              </div>
              
              {objectData.location && (
                <div className="bg-black bg-opacity-30 border border-[var(--primary-color)] border-opacity-30 rounded-lg p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-[var(--accent-color)] flex items-center justify-center">
                      <div className="icon-map-pin text-xl text-white"></div>
                    </div>
                    <div>
                      <div className="text-xs text-[var(--text-secondary)]">Lokasi</div>
                      <div className="font-semibold">{objectData.location}</div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {objectData.imageUrl && (
              <div className="mb-8 rounded-lg overflow-hidden">
                <img src={objectData.imageUrl} alt={objectData.title} className="w-full h-96 object-cover" />
              </div>
            )}

            {objectData.description && (
              <div className="prose prose-invert max-w-none mb-8">
                <p className="text-lg text-[var(--text-secondary)] leading-relaxed whitespace-pre-line">{objectData.description}</p>
              </div>
            )}

            <div className="mt-12 pt-8 border-t border-[var(--primary-color)] border-opacity-30">
              <a href="schedule.html" className="inline-flex items-center gap-2 text-[var(--primary-color)] hover:opacity-80">
                <div className="icon-arrow-left text-lg"></div>
                <span>Kembali ke Jadwal</span>
              </a>
            </div>
          </div>
        </article>
        <Footer />
      </div>
    );
  } catch (error) {
    console.error('ScheduleDetailApp error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><ScheduleDetailApp /></ErrorBoundary>);
