import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { type IGifState } from "./types/giphy.types";

const initialState: IGifState = {
    gifs: []
};

export const properties = {
    name: 'gifs',
};

const gifsSlice = createSlice({
    name: properties.name,
    initialState,
    reducers: {
        addGifs: (state, action: PayloadAction<IGifState[keyof IGifState & typeof properties.name]>) => {
            state.gifs.push(...action.payload);
        }
    }
});

export const actions = gifsSlice.actions;
export default gifsSlice.reducer;   