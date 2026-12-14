import { Navbar, Container, Nav } from 'react-bootstrap';
import { Link, NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';

function MyNavbar() {
    // legge solo il numero dei preferiti: si aggiorna quando cambia
    const favouriteCount = useSelector((state) => state.favourites.content.length);

return (
		<Navbar bg='black' variant='dark' className='border-bottom border-secondary'>
			<Container>
				<Navbar.Brand as={Link} to='/'>
					Remote Jobs
				</Navbar.Brand>
				<Nav className='ms-auto'>
					{/* NavLink aggiunge da solo la classe "active" */}
					<NavLink to='/' end className='nav-link'>
						Cerca
					</NavLink>
					<NavLink to='/favourites' className='nav-link'>
						Preferiti ({favouriteCount})
					</NavLink>
				</Nav>
			</Container>
		</Navbar>
	);
};

export default MyNavbar;