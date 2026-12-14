import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { Spinner, Alert } from 'react-bootstrap';
import JobList from './JobList';

const API_URL = 'https://strive-benchmark.herokuapp.com/api/jobs?company=';

const CompanyPage = () => {
	const { companyName } = useParams();
	const [jobs, setJobs] = useState([]);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState(null);

	// la fetch si ripete quando cambia il parametro dell'URL
	useEffect(() => {
		const getJobs = async () => {
			setIsLoading(true);
			setError(null);
			try {
				const response = await fetch(API_URL + encodeURIComponent(companyName));
				if (!response.ok) throw new Error('Errore nel recupero delle offerte');
				const { data } = await response.json();
				setJobs(data);
			} catch (err) {
				setError(err.message);
			} finally {
				setIsLoading(false);
			}
		};
		getJobs();
	}, [companyName]);

	return (
		<>
			<h1 className='mb-3'>Offerte di {companyName}</h1>
			{isLoading && (
				<div className='text-center'>
					<Spinner animation='border' variant='danger' />
				</div>
			)}
			{error && <Alert variant='danger'>{error}</Alert>}
			{!isLoading && !error && <JobList jobs={jobs} />}
		</>
	);
};

export default CompanyPage;