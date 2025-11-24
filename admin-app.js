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

function AdminApp() {
  try {
    const [activeTab, setActiveTab] = React.useState('news');
    const [refreshTrigger, setRefreshTrigger] = React.useState(0);

    const handleUpdate = () => {
      setRefreshTrigger(prev => prev + 1);
    };

    return (
      <div className="min-h-screen">
        <Header />
        <div className="pt-32 pb-20 px-4">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-5xl font-bold mb-8 glow-text">Admin Panel</h1>
            
            <div className="flex gap-4 mb-8">
              <button
                onClick={() => setActiveTab('news')}
                className={`px-6 py-3 rounded-lg font-semibold transition ${
                  activeTab === 'news'
                    ? 'bg-[var(--primary-color)] text-black'
                    : 'bg-[var(--primary-color)] bg-opacity-20 text-[var(--primary-color)]'
                }`}
              >
                Kelola Berita
              </button>
              <button
                onClick={() => setActiveTab('schedule')}
                className={`px-6 py-3 rounded-lg font-semibold transition ${
                  activeTab === 'schedule'
                    ? 'bg-[var(--primary-color)] text-black'
                    : 'bg-[var(--primary-color)] bg-opacity-20 text-[var(--primary-color)]'
                }`}
              >
                Kelola Jadwal
              </button>
            </div>

            {activeTab === 'news' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1">
                  <AdminNewsForm onNewsCreated={handleUpdate} />
                </div>
                <div className="lg:col-span-2">
                  <AdminNewsList refreshTrigger={refreshTrigger} onNewsUpdated={handleUpdate} />
                </div>
              </div>
            )}

            {activeTab === 'schedule' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1">
                  <AdminScheduleForm onScheduleCreated={handleUpdate} />
                </div>
                <div className="lg:col-span-2">
                  <AdminScheduleList refreshTrigger={refreshTrigger} onScheduleUpdated={handleUpdate} />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('AdminApp error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><AdminApp /></ErrorBoundary>);
