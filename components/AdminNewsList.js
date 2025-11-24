function AdminNewsList({ refreshTrigger, onNewsUpdated }) {
  try {
    const [news, setNews] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [editingId, setEditingId] = React.useState(null);

    React.useEffect(() => {
      loadNews();
    }, [refreshTrigger]);

    const loadNews = async () => {
      try {
        const result = await trickleListObjects('news', 100, true);
        setNews(result.items || []);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };

    const handleDelete = async (id) => {
      if (!confirm('Yakin ingin menghapus berita ini?')) return;
      try {
        await trickleDeleteObject('news', id);
        if (onNewsUpdated) onNewsUpdated();
      } catch (error) {
        console.error('Error:', error);
      }
    };

    return (
      <div className="bg-black bg-opacity-30 border border-[var(--primary-color)] border-opacity-30 rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-6 text-[var(--primary-color)]">Daftar Berita</h2>
        {loading ? (
          <div className="text-center">Memuat...</div>
        ) : news.length === 0 ? (
          <div className="text-center text-[var(--text-secondary)]">Belum ada berita</div>
        ) : (
          <div className="space-y-4">
            {news.map((item) => (
              <div key={item.objectId} className="bg-[var(--secondary-color)] border border-[var(--primary-color)] border-opacity-20 rounded-lg p-4">
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold mb-2">{item.objectData.title}</h3>
                    <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)] mb-2">
                      <span className="px-2 py-1 bg-[var(--primary-color)] bg-opacity-20 text-[var(--primary-color)] rounded">
                        {item.objectData.category}
                      </span>
                      <span>{new Date(item.createdAt).toLocaleDateString('id-ID')}</span>
                    </div>
                    <p className="text-sm text-[var(--text-secondary)] line-clamp-2">
                      {item.objectData.description}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={`news-detail.html?id=${item.objectId}`}
                      target="_blank"
                      className="p-2 bg-blue-600 bg-opacity-20 text-blue-400 rounded hover:bg-opacity-30"
                      title="Lihat"
                    >
                      <div className="icon-eye text-lg"></div>
                    </a>
                    <button
                      onClick={() => handleDelete(item.objectId)}
                      className="p-2 bg-red-600 bg-opacity-20 text-red-400 rounded hover:bg-opacity-30"
                      title="Hapus"
                    >
                      <div className="icon-trash-2 text-lg"></div>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  } catch (error) {
    console.error('AdminNewsList error:', error);
    return null;
  }
}