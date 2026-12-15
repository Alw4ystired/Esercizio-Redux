import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { API_URL } from '../api';

// createAsyncThunk genera da solo le tre azioni della fetch: jobs/fetch/pending, fulfilled, rejected, il parametro query arriva da dispatch(fetchJobs('react'))
export const fetchJobs = createAsyncThunk('jobs/fetch', async (query) => {
    const response = await fetch(`${API_URL}?search=${encodeURIComponent(query)}&limit=20`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const { data } = await response.json();
    return data; // diventa action.payload in fulfilled
});

const jobSlice = createSlice({
    name: 'jobs',
    initialState: { results: [], query: '', isLoading: false, fetchError: null },
    reducers: {
        // action creator sincrono: svuota i risultati (lo usa la X della ricerca)
        clearJobs: (state) => {
            state.results = [];
            state.query = '';
            state.isLoading = false;
            state.fetchError = null;
        },
    },
    // extraReducers: rispondono alle azioni generate dal thunk, cioè i tre stati della fetch
    extraReducers: (builder) =>
        builder
            .addCase(fetchJobs.pending, (state, action) => {
                state.isLoading = true;
                state.fetchError = null;
                state.query = action.meta.arg; // la parola cercata
            })
            .addCase(fetchJobs.fulfilled, (state, action) => {
                // salva i risultati solo se sono dell'ultima ricerca fatta (se nel frattempo si è premuto la X o cercato altro, li ignora)
                if (action.meta.arg !== state.query) return;
                state.isLoading = false;
                state.results = action.payload;
            })
            .addCase(fetchJobs.rejected, (state, action) => {
                state.isLoading = false;
                state.fetchError = action.error.message;
            }),
});

export const { clearJobs } = jobSlice.actions;
export default jobSlice.reducer;