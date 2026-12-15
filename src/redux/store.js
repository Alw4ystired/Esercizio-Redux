import { configureStore } from '@reduxjs/toolkit';
import favouritesReducer from './favouritesSlice';
import jobSlice from './jobSlice';

export const store = configureStore({
	reducer: {
		favourites: favouritesReducer,
		jobs: jobSlice,
	},
});
