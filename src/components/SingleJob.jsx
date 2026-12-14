import { Row, Col } from 'react-bootstrap';
import { Link } from 'react-router';
import { useSelector, useDispatch } from 'react-redux';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { addFavourite, removeFavourite } from '../redux/favouritesSlice';

const SingleJob = ({ job }) => {
    const dispatch = useDispatch();
    // true se questo lavoro è già nei preferiti
    const isFav = useSelector((state) =>
        state.favourites.content.some((fav) => fav._id === job._id),
    );

    const toggleFav = () => {
        if (isFav) dispatch(removeFavourite(job._id));
        else dispatch(addFavourite(job));
    };

    return (
        <Row className='mx-0 mt-2 p-3 align-items-center border rounded bg-body-tertiary'>
            <Col xs={5} className='d-flex align-items-center'>
                <button
                    className='btn btn-link p-0 me-3 fs-5 lh-1 text-secondary'
                    onClick={toggleFav}
                    aria-label={isFav ? 'Rimuovi dai preferiti' : 'Aggiungi ai preferiti'}
                >
                    {isFav ? <FaHeart className='text-danger' /> : <FaRegHeart />}
                </button>
                <Link to={`/company/${encodeURIComponent(job.company_name)}`}>
                    {job.company_name}
                </Link>
            </Col>
            <Col xs={7}>
                <a href={job.url} target='_blank' rel='noopener noreferrer'>
                    {job.title}
                </a>
            </Col>
        </Row>
    );
};

export default SingleJob;