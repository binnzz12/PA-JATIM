function AdminNewsForm({ onNewsCreated }) {
  try {
    const [formData, setFormData] = React.useState({
      title: '',
      category: '',
      description: '',
      author: '',
      imageUrl: ''
    });
    const [loading, setLoading] = React.useState(false);
    const [message, setMessage] = React.useState('');

    const handleSubmit = async (e) => {
      e.preventDefault();
      if (!formData.title || !formData.description) {
        setMessage('Judul dan deskripsi wajib diisi');
        return;
      }

      setLoading(true);
      setMessage('');

      try {
        await trickleCreateObject('news', {
          title: formData.title,
          category: formData.category || 'Umum',
          description: formData.description,
          author: formData.author || 'Admin',
          imageUrl: formData.imageUrl
        });

        setMessage('Berita berhasil ditambahkan!');
        setFormData({ title: '', category: '', description: '', author: '', imageUrl: '' });
        if (onNewsCreated) onNewsCreated();
      } catch (error) {
        setMessage('Gagal menambahkan berita');
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };

    return (
      <div className="bg-black bg-opacity-30 border border-[var(--primary-color)] border-opacity-30 rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-6 text-[var(--primary-color)]">Tambah Berita</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm mb-2">Judul</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              className="w-full px-4 py-2 bg-[var(--secondary-color)] border border-[var(--primary-color)] border-opacity-30 rounded-lg text-white focus:outline-none focus:border-[var(--primary-color)]"
              required
            />
          </div>
          <div>
            <label className="block text-sm mb-2">Kategori</label>
            <input
              type="text"
              value={formData.category}
              onChange={(e) => setFormData({...formData, category: e.target.value})}
              className="w-full px-4 py-2 bg-[var(--secondary-color)] border border-[var(--primary-color)] border-opacity-30 rounded-lg text-white focus:outline-none focus:border-[var(--primary-color)]"
              placeholder="Teknologi, Sosial, dll"
            />
          </div>
          <div>
            <label className="block text-sm mb-2">URL Gambar</label>
            <input
              type="url"
              value={formData.imageUrl}
              onChange={(e) => setFormData({...formData, imageUrl: e.target.value})}
              className="w-full px-4 py-2 bg-[var(--secondary-color)] border border-[var(--primary-color)] border-opacity-30 rounded-lg text-white focus:outline-none focus:border-[var(--primary-color)]"
              placeholder="https://..."
            />
          </div>
          <div>
            <label className="block text-sm mb-2">Penulis</label>
            <input
              type="text"
              value={formData.author}
              onChange={(e) => setFormData({...formData, author: e.target.value})}
              className="w-full px-4 py-2 bg-[var(--secondary-color)] border border-[var(--primary-color)] border-opacity-30 rounded-lg text-white focus:outline-none focus:border-[var(--primary-color)]"
              placeholder="Admin"
            />
          </div>
          <div>
            <label className="block text-sm mb-2">Deskripsi Lengkap</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              rows="6"
              className="w-full px-4 py-2 bg-[var(--secondary-color)] border border-[var(--primary-color)] border-opacity-30 rounded-lg text-white focus:outline-none focus:border-[var(--primary-color)]"
              required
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
            {loading ? 'Menyimpan...' : 'Publikasikan Berita'}
          </button>
        </form>
      </div>
    );
  } catch (error) {
    console.error('AdminNewsForm error:', error);
    return null;
  }
}