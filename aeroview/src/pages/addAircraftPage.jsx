import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import AircraftForm from '../components/AircraftForm';
import { addAircraft } from '../api/aeroview-api';
import { useState } from 'react';
import { useNavigate } from 'react-router';

function AddAircraftPage() {
    const [error, setError] = useState(null);
    const [submitting, setSubmitting] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (vals) => {
        try {
            setError(null);
            setSubmitting(true);
            await addAircraft(vals);
            navigate('/aircraft');
        } catch (err) {
            setError(err.message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Container maxWidth="sm" component="main" sx={{ py: 4 }}>
            <Typography variant="h4" component="h1" sx={{ mb: 3 }}>
                Add Aircraft
            </Typography>
            <AircraftForm
                onSubmit={handleSubmit}
                error={error}
                submitting={submitting}
                submitLabel="Add Aircraft"
            />
        </Container>
    );
}

export default AddAircraftPage;