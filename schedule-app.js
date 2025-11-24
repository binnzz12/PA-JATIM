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

function ScheduleApp() {
  try {
    const [schedules, setSchedules] = React.useState([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
      loadSchedules();
    }, []);

    const loadSchedules = async () => {
      try {
        const result = await trickleListObjects('schedule', 100, true);
        const sortedSchedules = (result.items || []).sort((a, b) => {
          return new Date(a.objectData.date) - new Date(b.objectData.date);
        });
        setSchedules(sortedSchedules);
      } catch (error) {
        console.error('Error loading schedules:', error);
      } finally {
        setLoading(false);
      }
    };

    return (
      <div className="min-h-screen">
        <Header />
        <div className="pt-32 pb-20 px-4">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-5xl font-bold mb-8 glow-text">Jadwal Kegiatan</h1>
            
            {loading ? (
              <div className="text-center">Memuat jadwal...</div>
            ) : schedules.length === 0 ? (
              <div className="text-center text-[var(--text-secondary)]">Belum ada jadwal tersedia</div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {schedules.map(item => <ScheduleCard key={item.objectId} schedule={item} />)}
              </div>
            )}
          </div>
        </div>
        <Footer />
      </div>
    );
  } catch (error) {
    console.error('ScheduleApp error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><ScheduleApp /></ErrorBoundary>);