import { useInfiniteQuery } from '@tanstack/react-query';
import type { IGiphySearchResponse } from '../types/giphy.types';
import { searchGifs } from '../services/giphy.service';

const LIMIT = 25;

export const useSearchGifsQuery = (query: string) => {
    return useInfiniteQuery<IGiphySearchResponse, Error>({
        queryKey: ['gifs', 'infinite', query],
        queryFn: ({ signal, pageParam }) => searchGifs(query, LIMIT, pageParam as number, signal),
        getNextPageParam: (lastPage) => {
            const { pagination } = lastPage;
            const currentLoadedCount = pagination.offset + pagination.count;
            if (currentLoadedCount < pagination.total_count) {
                return currentLoadedCount;
            }
            return undefined;
        },
        initialPageParam: 0,
        enabled: !!query,
        staleTime: 1000 * 60 * 5,
        placeholderData: (previousData) => previousData,
    });
};
