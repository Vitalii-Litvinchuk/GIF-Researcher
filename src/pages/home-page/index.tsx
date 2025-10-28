
import { useState, useCallback, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { SearchBar } from '../../shared/components/search-bar';
import { GifList } from '../../shared/components/gif-list';
import { GifDetailModal } from '../../shared/components/gif-detail-modal';
import type { IGif } from '../../types/giphy.types';
import { useSearchGifsQuery } from '../../hooks/useSearchGifsQuery';
import { setQuery } from '../../app/features/searchSlice';
import type { RootState } from '../../app/store';
import { renderLoader, renderAlert } from '../../shared/utils/ui';

function HomePage() {
  const dispatch = useDispatch();
  const currentQuery = useSelector((state: RootState) => state.search.query);
  const [selectedGif, setSelectedGif] = useState<IGif | null>(null);

  const {
    data,
    error,
    isError,
    isLoading,
    isFetchingNextPage,
    fetchNextPage,
    hasNextPage,
  } = useSearchGifsQuery(currentQuery);

  const handleSearch = useCallback((query: string) => {
    dispatch(setQuery(query));
  }, [dispatch]);

  const handleLoadMore = () => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  };

  const gifs = useMemo(() => {
    if (!data?.pages) return [];
    return data.pages.flatMap(page => page.data);
  }, [data]);

  const showInitialLoading = isLoading;
  const showInitialError = isError && !data;
  const showMoreError = isError && !!data;
  const showNoResults = !isLoading && !isError && gifs.length === 0 && !!currentQuery;

  return (
    <div className="container main-container">
      <div className="row justify-content-center">
        <div className="col-12 col-md-10 col-lg-8">
          <h1 className="text-center mb-4">GIPHY Search</h1>

          <SearchBar onSearch={handleSearch} />

          {showInitialLoading && renderLoader()}

          {showInitialError && renderAlert(error?.message || 'Failed to fetch GIFs.')}

          {showNoResults && renderAlert('No GIFs found. Try something else!')}

          {gifs.length > 0 && (
            <GifList gifs={gifs} onGifClick={setSelectedGif} />
          )}

          {showMoreError && renderAlert(error?.message || 'Failed to load more GIFs.')}

          {hasNextPage && !isFetchingNextPage && (
            <div className="text-center my-4">
              <button
                className="btn btn-primary"
                onClick={handleLoadMore}
                disabled={isFetchingNextPage}
              >
                Завантажити ще
              </button>
            </div>
          )}

          {isFetchingNextPage && renderLoader()}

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

export default HomePage;