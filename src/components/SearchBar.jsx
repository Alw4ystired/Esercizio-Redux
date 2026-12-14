import { useState } from 'react';
import { Form, Spinner, Alert, CloseButton } from 'react-bootstrap';
import JobList from './JobList';

const API_URL = 'https://strive-benchmark.herokuapp.com/api/jobs?search=';

const SearchBar = () => {
    const [query, setQuery] = useState('');
    const [jobs, setJobs] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!query.trim()) return;
        setIsLoading(true);
        setError(null);
        try {
            const response = await fetch(API_URL + encodeURIComponent(query) + '&limit=20');
            if (!response.ok) throw new Error('Errore nel recupero delle offerte');
            const { data } = await response.json();
            setJobs(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    // la X svuota il campo e anche i risultati
    const clearSearch = () => {
        setQuery('');
        setJobs([]);
        setError(null);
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
            {error && <Alert variant='danger' className='mt-3'>{error}</Alert>}
            {!isLoading && jobs.length > 0 && <JobList jobs={jobs} />}
        </>
    );
};

export default SearchBar;