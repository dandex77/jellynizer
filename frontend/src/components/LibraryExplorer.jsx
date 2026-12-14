/**
 * LibraryExplorer component.
 * Displays the list of media files with filtering capabilities.
 */
import MediaCard from './MediaCard'

/**
 * @param {Object} props
 * @param {Array} props.media - The list of media files.
 * @param {string} props.filter - The current filter ('all', 'movies', 'shows').
 * @param {Function} props.setFilter - Function to update the filter.
 */
function LibraryExplorer({ media, filter, setFilter, onCategorize }) {
  const filteredMedia = media.filter(file => {
    if (filter === 'movies') return file.media_type === 'Movie';
    if (filter === 'shows') return file.media_type === 'TvShow';
    if (filter === 'unknown') return file.media_type === 'Unknown';
    return true;
  });

  return (
    <div className="mt-8 sm:mt-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 sm:mb-8 gap-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
          <span className="text-purple-400">📂</span> Library Explorer
        </h2>
        
        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-end gap-2 w-full sm:w-auto">
          <div className="grid grid-cols-4 sm:flex bg-white/5 p-1 rounded-xl border border-white/10 w-full sm:w-auto">
            <button
              onClick={() => setFilter('all')}
              className={`px-2 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                filter === 'all' 
                ? 'bg-purple-600 text-white shadow-lg' 
                : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('movies')}
              className={`px-2 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                filter === 'movies' 
                ? 'bg-purple-600 text-white shadow-lg' 
                : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              Movies
            </button>
            <button
              onClick={() => setFilter('shows')}
              className={`px-2 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                filter === 'shows' 
                ? 'bg-purple-600 text-white shadow-lg' 
                : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              Shows
            </button>
            <button
              onClick={() => setFilter('unknown')}
              className={`px-2 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                filter === 'unknown'
                ? 'bg-purple-600 text-white shadow-lg'
                : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              Unknown
            </button>
          </div>

          <div className="text-xs sm:text-sm text-gray-400 font-medium bg-white/5 px-3 sm:px-4 py-1.5 rounded-full border border-white/5 self-start sm:self-auto">
            {filteredMedia.length} {filteredMedia.length === 1 ? 'file' : 'files'} found
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
        {(() => {
          if (filteredMedia.length === 0) {
            return (
              <div className="col-span-full flex flex-col items-center justify-center py-16 sm:py-32 px-4 text-center text-gray-500 glass-card rounded-3xl border-dashed border-2 border-white/5">
                <div className="text-5xl sm:text-7xl mb-4 sm:mb-6 opacity-20">📂</div>
                <p className="text-xl sm:text-2xl font-light text-gray-300 mb-2">No media files discovered.</p>
                <p className="text-sm opacity-50">Try a different filter or start a new scan.</p>
              </div>
            );
          }

          return filteredMedia.map(file => (
            <MediaCard key={file.path} file={file} onCategorize={onCategorize} />
          ));
        })()}
      </div>
    </div>
  )
}

export default LibraryExplorer