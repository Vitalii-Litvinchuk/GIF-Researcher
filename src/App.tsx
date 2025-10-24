import { useState, useCallback } from 'react';
import { searchGifs } from './services/giphy.service';
import { SearchBar } from './components/search-bar';
import { GifList } from './components/gif-list';
import { GifDetailModal } from './components/gif-detail-modal';
import type { IGif } from './types/giphy.types';

const LIMIT = 25;

function App() {
  const [gifs, setGifs] = useState<IGif[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedGif, setSelectedGif] = useState<IGif | null>(null);

  const [currentQuery, setCurrentQuery] = useState('');
  const [offset, setOffset] = useState(0);
  const [totalCount, setTotalCount] = useState(0);

  const handleSearch = useCallback(async (query: string) => {
    if (!query) {
      setGifs([]);
      setError(null);
      setTotalCount(0);
      setCurrentQuery('');
      return;
    }

    setIsLoading(true);
    setError(null);
    setCurrentQuery(query);

    try {
      const response = await searchGifs(query, LIMIT, 0);
      setGifs(response.data);
      setTotalCount(response.pagination.total_count);
      setOffset(LIMIT);

      if (response.data.length === 0) {
        setError('No GIFs found. Try something else!');
      }
    } catch (err) {
      setError('Failed to fetch GIFs. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleLoadMore = async () => {
    if (isLoading || !currentQuery) return;

    setIsLoading(true);
    setError(null);

    try {
      const response = await searchGifs(currentQuery, LIMIT, offset);

      setGifs(prevGifs => [...prevGifs, ...response.data]);

      setOffset(prevOffset => prevOffset + LIMIT);

    } catch (err) {
      setError('Failed to load more GIFs. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const hasMore = totalCount > gifs.length;

  const renderLoader = () => (
    <div className="d-flex justify-content-center my-5">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  );

  const renderAlert = (message: string) => (
    <div className="alert alert-warning text-center" role="alert">
      {message}
    </div>
  );

  return (
    <div className="container main-container">
      <div className="row justify-content-center">
        <div className="col-12 col-md-10 col-lg-8">
          <h1 className="text-center mb-4">GIPHY Search</h1>

          <SearchBar onSearch={handleSearch} />

          {isLoading && gifs.length === 0 && renderLoader()}

          {error && gifs.length === 0 && renderAlert(error)}

          {gifs.length > 0 && (
            <GifList gifs={gifs} onGifClick={setSelectedGif} />
          )}

          {error && gifs.length > 0 && renderAlert(error)}

          {!isLoading && hasMore && (
            <div className="text-center my-4">
              <button className="btn btn-primary" onClick={handleLoadMore}>
                Завантажити ще
              </button>
            </div>
          )}

          {isLoading && gifs.length > 0 && renderLoader()}

        </div>
      </div>

      {selectedGif && (
        <GifDetailModal
          gif={selectedGif}
          onClose={() => setSelectedGif(null)}
        />
      )}
    </div>
  );
}

export default App;