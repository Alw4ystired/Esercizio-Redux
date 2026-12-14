import { Routes, Route } from 'react-router';
import { Container } from 'react-bootstrap';
import MyNavbar from './components/MyNavbar';
import SearchBar from './components/SearchBar';
import CompanyPage from './components/CompanyPage';
import Favourites from './components/Favourites';

function App() {
	return (
		<>
			<MyNavbar />
			<Container className='py-4'>
				<Routes>
					<Route path='/' element={<SearchBar />} />
					<Route path='/company/:companyName' element={<CompanyPage />} />
					<Route path='/favourites' element={<Favourites />} />
					<Route path='*' element={<h2>Pagina non trovata</h2>} />
				</Routes>
			</Container>
		</>
	);
}

export default App;