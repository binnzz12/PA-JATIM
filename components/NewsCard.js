function NewsCard({ news }) {
  try {
    const { objectData } = news;
    const shortDescription = objectData.description?.substring(0, 150) + '...' || '';

    return (
      <div className="bg-[var(--secondary-color)] border border-[var(--primary-color)] border-opacity-30 rounded-lg overflow-hidden hover:neon-border transition" data-name="news-card" data-file="components/NewsCard.js">
        <div className="h-48 bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] overflow-hidden">
          {objectData.imageUrl ? (
            <img src={objectData.imageUrl} alt={objectData.title} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="icon-image text-6xl text-white opacity-50"></div>
            </div>
          )}
        </div>
        
        <div className="p-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="px-3 py-1 bg-[var(--primary-color)] bg-opacity-20 text-[var(--primary-color)] text-sm rounded-full">
              {objectData.category || 'Umum'}
            </span>
            <span className="text-sm text-[var(--text-secondary)]">
              {new Date(news.createdAt).toLocaleDateString('id-ID')}
            </span>
          </div>
          
          <h3 className="text-xl font-bold mb-3 text-[var(--text-primary)]">
            {objectData.title}
          </h3>
          
          <p className="text-[var(--text-secondary)] mb-4 line-clamp-3">
            {shortDescription}
          </p>
          
          <a 
            href={`news-detail.html?id=${news.objectId}`}
            className="inline-flex items-center gap-2 text-[var(--primary-color)] hover:opacity-80 transition"
          >
            <span>Baca Selengkapnya</span>
            <div className="icon-arrow-right text-lg"></div>
          </a>
        </div>
      </div>
    );
  } catch (error) {
    console.error('NewsCard component error:', error);
    return null;
  }
}