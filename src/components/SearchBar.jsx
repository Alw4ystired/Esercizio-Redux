import { useState } from 'react';
import { Form, Spinner, Alert, CloseButton } from 'react-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import JobList from './JobList';
import { fetchJobs, clearJobs } from '../redux/jobSlice';

const SearchBar = () => {
    const dispatch = useDispatch();
    // risultati, caricamento ed errore vivono nello store, non nel componente
    const { results, query: lastQuery, isLoading, fetchError } = useSelector((state) => state.jobs);
    // il testo dell'input resta stato locale, parte dall'ultima ricerca salvata
    const [query, setQuery] = useState(lastQuery);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!query.trim()) return;
        dispatch(fetchJobs(query.trim())); // dispatch dell'action creator asincrono
    };

    // la X svuota il campo e, tramite il reducer, anche i risultati
    const clearSearch = () => {
        setQuery('');
        dispatch(clearJobs());
    };

    return (
        <>
            <h1 className='mb-3'>Cerca un lavoro da remoto</h1>
            <Form onSubmit={handleSubmit}>
                <div className='position-relative'>
                    <Form.Control
                        type='text'
                        className='pe-5'
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder='Scrivi e premi Invio (es. react)'
                    />
                    {query && (
                        <CloseButton
                            className='position-absolute top-50 end-0 translate-middle-y me-3'
                            onClick={clearSearch}
                            aria-label='Cancella ricerca'
                        />
                    )}
                </div>
            </Form>

            {isLoading && (
                <div className='text-center mt-4'>
                    <Spinner animation='border' variant='danger' />
                </div>
            )}
            {fetchError && (
                <Alert variant='danger' className='mt-3'>
                    Errore nel recupero delle offerte: {fetchError}
                </Alert>
            )}
            {!isLoading && !fetchError && lastQuery && results.length === 0 && (
                <Alert variant='secondary' className='mt-3'>
                    Nessuna offerta trovata per "{lastQuery}"
                </Alert>
            )}
            {!isLoading && results.length > 0 && <JobList jobs={results} />}
        </>
    );
};

export default SearchBar;
