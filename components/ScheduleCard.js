function ScheduleCard({ schedule }) {
  try {
    const { objectData } = schedule;
    const shortDescription = objectData.description?.substring(0, 120) + '...' || '';

    const formatDate = (dateStr) => {
      const date = new Date(dateStr);
      return date.toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' });
    };

    return (
      <div className="bg-[var(--secondary-color)] border border-[var(--primary-color)] border-opacity-30 rounded-lg overflow-hidden hover:neon-border transition">
        {objectData.imageUrl && (
          <div className="h-48 overflow-hidden">
            <img src={objectData.imageUrl} alt={objectData.title} className="w-full h-full object-cover" />
          </div>
        )}
        
        <div className="p-6">
          <h3 className="text-xl font-bold mb-4 text-[var(--text-primary)]">
            {objectData.title}
          </h3>
          
          <div className="space-y-2 mb-4">
            <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
              <div className="icon-calendar text-lg text-[var(--primary-color)]"></div>
              <span>{formatDate(objectData.date)}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
              <div className="icon-clock text-lg text-[var(--primary-color)]"></div>
              <span>{objectData.startTime} {objectData.endTime && `- ${objectData.endTime}`}</span>
            </div>
            {objectData.location && (
              <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                <div className="icon-map-pin text-lg text-[var(--primary-color)]"></div>
                <span>{objectData.location}</span>
              </div>
            )}
          </div>
          
          {objectData.description && (
            <>
              <p className="text-[var(--text-secondary)] mb-4 line-clamp-3">
                {shortDescription}
              </p>
              <a 
                href={`schedule-detail.html?id=${schedule.objectId}`}
                className="inline-flex items-center gap-2 text-[var(--primary-color)] hover:opacity-80 transition"
              >
                <span>Baca Selengkapnya</span>
                <div className="icon-arrow-right text-lg"></div>
              </a>
            </>
          )}
        </div>
      </div>
    );
  } catch (error) {
    console.error('ScheduleCard component error:', error);
    return null;
  }
}