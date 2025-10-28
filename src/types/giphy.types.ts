export const GifsActionsTypes = {
    ADD_GIFS: 'ADD_GIFS',
} as const;

export interface IGifUser {
    username: string;
    display_name: string;
    avatar_url: string;
    is_verified: boolean;
}

export interface IGifImages {
    original: {
        url: string;
        embed_url: string;
        width: string;
        height: string;
    };
    fixed_height: {
        url: string;
        width: string;
        height: string;
    };
}

export interface IGif {
    id: string;
    type: 'gif';
    title: string;
    import_datetime: string;
    user: IGifUser | null;
    images: IGifImages;
}

export interface IGiphySearchResponse {
    data: IGif[];
    pagination: {
        total_count: number;
        count: number;
        offset: number;
    };
}

export interface IGifState {
    gifs: IGif[];
}

export interface IGifLoadAction {
    type: string;
    payload: IGif[];
}

export type GifsActions = IGifLoadAction;