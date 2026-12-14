import { createSlice } from '@reduxjs/toolkit';

const favouritesSlice = createSlice({
    name: 'favourites',
    initialState: { content: [] },
    reducers: {
        addFavourite: (state, action) => {
            if (!state.content.some((job) => job._id === action.payload._id)) {
                state.content.push(action.payload);
            }
        },

        removeFavourite: (state, action) => {
            state.content = state.content.filter((job) => job._id !== action.payload);
        }
    }
});

export const { addFavourite, removeFavourite } = favouritesSlice.actions;
export default favouritesSlice.reducer;