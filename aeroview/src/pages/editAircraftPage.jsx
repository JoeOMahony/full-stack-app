import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import AircraftForm from '../components/AircraftForm';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import Box from '@mui/material/Box';
import imageAerLingus from '../assets/images/aer-lingus-ei-nsa.jpg';
import { useParams } from 'react-router';
import { getAircraftById, updateAircraft } from '../api/aeroview-api';
import { useEffect } from 'react';
import CircularProgress from '@mui/material/CircularProgress';
import Alert from '@mui/material/Alert';

// based on AddAircraftPage
function EditAircraftPage() {
    const [error, setError] = useState(null);
    const [submitting, setSubmitting] = useState(false);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const [aircraft, setAircraft] = useState(null);
    const { id } = useParams();

    useEffect(() => {
        getAircraftById(id)
            .then((data) => {
                setAircraft(data);
            })
            .catch((err) => {
                setError(err.message);
            })
            .finally(() => {
                setLoading(false);
            });
    }, [id]);

    const handleSubmit = async (vals) => {
        try {
            setError(null);
            setSubmitting(true);
            await updateAircraft({ ...vals, _id: id });
            navigate('/aircraft');
        } catch (err) {
            setError(err.message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Container maxWidth="sm" component="main" sx={{ py: 4 }}>
            <Typography variant="h4" component="h1" sx={{
                mb: 3, color:
                    "primary.main"
            }}>
                Edit Aircraft
            </Typography>
            {/* loading ternary stops the page from rendering AircraftForm before the data has finished loading */}
            {loading ? (
                <Box sx={{
                    display: "flex", justifyContent: "center", my: 4
                }}>
                    <CircularProgress />
                </Box>
            ) : !aircraft ? (
                <Alert severity="error">{error || 'Unable to find Aircraft'}</Alert>
            ) : (
                <AircraftForm
                    initialData={aircraft}
                    onSubmit={handleSubmit}
                    error={error}
                    submitting={submitting}
                    submitLabel="Save Changes"
                />
            )}
        </Container>
    );
}

export default EditAircraftPage;