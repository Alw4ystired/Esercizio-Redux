import { useSelector } from 'react-redux';
import { Alert } from 'react-bootstrap';
import JobList from './JobList';

const Favourites = () => {
	// legge la lista dei preferiti direttamente dallo store
	const favourites = useSelector((state) => state.favourites.content);

	return (
		<>
			<h1 className='mb-3'>I tuoi preferiti</h1>
			{favourites.length === 0 ? (
				<Alert variant='secondary'>
					Non hai ancora preferiti. Clicca sul cuoricino accanto a un'offerta per salvarla.
				</Alert>
			) : (
				<JobList jobs={favourites} />
			)}
		</>
	);
};

export default Favourites;