import mockedData from '../../mocked.json';
import type { IGiphySearchResponse } from '../types/giphy.types';

const API_KEY = import.meta.env.VITE_GIPHY_API_KEY;
const API_URL = 'https://api.giphy.com/v1/gifs';
const USE_MOCKS = import.meta.env.VITE_USE_MOCKS === 'true';

const emptyResponse: IGiphySearchResponse = {
    data: [],
    pagination: { total_count: 0, count: 0, offset: 0 },
};

export const searchGifs = async (
    query: string,
    limit: number = 25,
    offset: number = 0
): Promise<IGiphySearchResponse> => {

    if (USE_MOCKS) {
        console.warn('Using mocked data. Pagination will not work correctly.');
        return mockedData as unknown as IGiphySearchResponse;
    }

    if (!API_KEY) {
        console.error('GIPHY API key is missing. Check .env.local');
        return emptyResponse;
    }

    try {
        const response = await fetch(
            `${API_URL}/search?api_key=${API_KEY}&q=${encodeURIComponent(query)}&limit=${limit}&offset=${offset}`
        );
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const json: IGiphySearchResponse = await response.json();
        return json;
    } catch (error) {
        console.error('Failed to fetch GIFs:', error);
        return emptyResponse;
    }
};