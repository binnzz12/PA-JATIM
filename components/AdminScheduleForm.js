function AdminScheduleForm({ onScheduleCreated }) {
  try {
    const [formData, setFormData] = React.useState({
      title: '',
      description: '',
      date: '',
      startTime: '',
      endTime: '',
      location: '',
      imageUrl: '',
      author: ''
    });
    const [loading, setLoading] = React.useState(false);
    const [message, setMessage] = React.useState('');

    const handleSubmit = async (e) => {
      e.preventDefault();
      if (!formData.title || !formData.date || !formData.startTime) {
        setMessage('Judul, tanggal, dan jam mulai wajib diisi');
        return;
      }

      setLoading(true);
      setMessage('');

      try {
        await trickleCreateObject('schedule', {
          title: formData.title,
          description: formData.description,
          date: formData.date,
          startTime: formData.startTime,
          endTime: formData.endTime,
          location: formData.location,
          imageUrl: formData.imageUrl,
          author: formData.author || 'Admin'
        });

        setMessage('Jadwal berhasil ditambahkan!');
        setFormData({ title: '', description: '', date: '', startTime: '', endTime: '', location: '', imageUrl: '', author: '' });
        if (onScheduleCreated) onScheduleCreated();
      } catch (error) {
        setMessage('Gagal menambahkan jadwal');
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };

    return (
      <div className="bg-black bg-opacity-30 border border-[var(--primary-color)] border-opacity-30 rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-6 text-[var(--primary-color)]">Tambah Jadwal</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm mb-2">Judul Kegiatan *</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              className="w-full px-4 py-2 bg-[var(--secondary-color)] border border-[var(--primary-color)] border-opacity-30 rounded-lg text-white focus:outline-none focus:border-[var(--primary-color)]"
              required
            />
          </div>
          <div>
            <label className="block text-sm mb-2">Tanggal *</label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({...formData, date: e.target.value})}
              className="w-full px-4 py-2 bg-[var(--secondary-color)] border border-[var(--primary-color)] border-opacity-30 rounded-lg text-white focus:outline-none focus:border-[var(--primary-color)]"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-2">Jam Mulai *</label>
              <input
                type="time"
                value={formData.startTime}
                onChange={(e) => setFormData({...formData, startTime: e.target.value})}
                className="w-full px-4 py-2 bg-[var(--secondary-color)] border border-[var(--primary-color)] border-opacity-30 rounded-lg text-white focus:outline-none focus:border-[var(--primary-color)]"
                required
              />
            </div>
            <div>
              <label className="block text-sm mb-2">Jam Selesai</label>
              <input
                type="time"
                value={formData.endTime}
                onChange={(e) => setFormData({...formData, endTime: e.target.value})}
                className="w-full px-4 py-2 bg-[var(--secondary-color)] border border-[var(--primary-color)] border-opacity-30 rounded-lg text-white focus:outline-none focus:border-[var(--primary-color)]"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm mb-2">Lokasi</label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => setFormData({...formData, location: e.target.value})}
              className="w-full px-4 py-2 bg-[var(--secondary-color)] border border-[var(--primary-color)] border-opacity-30 rounded-lg text-white focus:outline-none focus:border-[var(--primary-color)]"
              placeholder="Kantor Pusat, dll"
            />
          </div>
          <div>
            <label className="block text-sm mb-2">URL Foto Poster</label>
            <input
              type="url"
              value={formData.imageUrl}
              onChange={(e) => setFormData({...formData, imageUrl: e.target.value})}
              className="w-full px-4 py-2 bg-[var(--secondary-color)] border border-[var(--primary-color)] border-opacity-30 rounded-lg text-white focus:outline-none focus:border-[var(--primary-color)]"
              placeholder="https://..."
            />
          </div>
          <div>
            <label className="block text-sm mb-2">Deskripsi</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              rows="4"
              className="w-full px-4 py-2 bg-[var(--secondary-color)] border border-[var(--primary-color)] border-opacity-30 rounded-lg text-white focus:outline-none focus:border-[var(--primary-color)]"
            />
          </div>
          {message && (
            <div className={`text-sm ${message.includes('berhasil') ? 'text-green-400' : 'text-red-400'}`}>
              {message}
            </div>
          )}
          <button
            type="submit"
            disabled={loading}
            className="w-full px-6 py-3 bg-[var(--primary-color)] text-black rounded-lg font-semibold hover:opacity-80 transition disabled:opacity-50"
          >
            {loading ? 'Menyimpan...' : 'Simpan Jadwal'}
          </button>
        </form>
      </div>
    );
  } catch (error) {
    console.error('AdminScheduleForm error:', error);
    return null;
  }
}