function AdminScheduleList({ refreshTrigger, onScheduleUpdated }) {
  try {
    const [schedules, setSchedules] = React.useState([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
      loadSchedules();
    }, [refreshTrigger]);

    const loadSchedules = async () => {
      try {
        const result = await trickleListObjects('schedule', 100, true);
        setSchedules(result.items || []);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };

    const handleDelete = async (id) => {
      if (!confirm('Yakin ingin menghapus jadwal ini?')) return;
      try {
        await trickleDeleteObject('schedule', id);
        if (onScheduleUpdated) onScheduleUpdated();
      } catch (error) {
        console.error('Error:', error);
      }
    };

    const formatDate = (dateStr) => {
      const date = new Date(dateStr);
      return date.toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' });
    };

    return (
      <div className="bg-black bg-opacity-30 border border-[var(--primary-color)] border-opacity-30 rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-6 text-[var(--primary-color)]">Daftar Jadwal</h2>
        {loading ? (
          <div className="text-center">Memuat...</div>
        ) : schedules.length === 0 ? (
          <div className="text-center text-[var(--text-secondary)]">Belum ada jadwal</div>
        ) : (
          <div className="space-y-4">
            {schedules.map((item) => (
              <div key={item.objectId} className="bg-[var(--secondary-color)] border border-[var(--primary-color)] border-opacity-20 rounded-lg p-4">
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold mb-2">{item.objectData.title}</h3>
                    <div className="space-y-1 text-sm text-[var(--text-secondary)]">
                      <div className="flex items-center gap-2">
                        <div className="icon-calendar text-base text-[var(--primary-color)]"></div>
                        <span>{formatDate(item.objectData.date)}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="icon-clock text-base text-[var(--primary-color)]"></div>
                        <span>{item.objectData.startTime} {item.objectData.endTime && `- ${item.objectData.endTime}`}</span>
                      </div>
                      {item.objectData.location && (
                        <div className="flex items-center gap-2">
                          <div className="icon-map-pin text-base text-[var(--primary-color)]"></div>
                          <span>{item.objectData.location}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={`schedule-detail.html?id=${item.objectId}`}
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
    console.error('AdminScheduleList error:', error);
    return null;
  }
}