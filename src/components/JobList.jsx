import { Row, Col } from 'react-bootstrap';
import SingleJob from './SingleJob';
import { FaBuilding, FaSuitcase } from 'react-icons/fa'

const JobList = ({ jobs }) => (
    <div className='mt-3'>
        {/* legenda per spiegare le due colonne */}
        <Row className='mx-0 px-3 py-2 small text-uppercase text-secondary border-bottom'>
            <Col xs={5} className='ps-5'><FaBuilding /> Azienda</Col>
            <Col xs={7}><FaSuitcase /> Offerta di lavoro</Col>
        </Row>
        {jobs.map((job) => (
            <SingleJob key={job._id} job={job} />
        ))}
    </div>
);

export default JobList;