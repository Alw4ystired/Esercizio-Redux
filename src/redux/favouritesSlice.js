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

// thunk: action creator che ritorna una FUNZIONE invece di un oggetto
// getState legge lo store e decide quale azione dispatchare (come addToCartLimit a lezione)
export const toggleFavourite = (job) => (dispatch, getState) => {
    const isFav = getState().favourites.content.some((fav) => fav._id === job._id);
    if (isFav) dispatch(removeFavourite(job._id));
    else dispatch(addFavourite(job));
};