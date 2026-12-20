import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import AircraftForm from '../components/AircraftForm';
import { addAircraft } from '../api/aeroview-api';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import Box from '@mui/material/Box';
import imageAerLingus from '../assets/images/aer-lingus-ei-nsa.jpg';
import { useQueryClient } from '@tanstack/react-query';

function AddAircraftPage() {
    const [error, setError] = useState(null);
    const [submitting, setSubmitting] = useState(false);
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    
    const handleSubmit = async (vals) => {
        try {
            setError(null);
            setSubmitting(true);
            await addAircraft(vals);
            await queryClient.invalidateQueries({ queryKey: ['aircraft'] });  // Invalidate cache after adding an aircraft
            navigate('/aircraft');
        } catch (err) {
            setError(err.message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Container maxWidth="sm" component="main" sx={{ py: 4 }}>
            <Typography variant="h4" component="h1" sx={{ mb: 3, color: "primary.main" }}>
                Add an Aircraft
            </Typography>
            <Box
                component="img"
                src={imageAerLingus}
                alt="Aer Lingus Airbus A320 neo, named St. Thomas, photographed from the ground against a blue sky in Germany"
                sx={{ maxWidth: "100%", maxHeight: "50%", borderRadius: 1, mb: 3 }}
            />
            <AircraftForm
                onSubmit={handleSubmit}
                error={error}
                submitting={submitting}
                submitLabel="Add Aircraft"
            />
        </Container >
    );
}

export default AddAircraftPage;