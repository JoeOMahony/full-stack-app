import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import AircraftForm from '../components/AircraftForm';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import Box from '@mui/material/Box';
import { useParams } from 'react-router';
import { getAircraftById, updateAircraft } from '../api/aeroview-api';
import CircularProgress from '@mui/material/CircularProgress';
import Alert from '@mui/material/Alert';
import { useQuery, useQueryClient } from '@tanstack/react-query';

// based on AddAircraftPage
function EditAircraftPage() {
    const navigate = useNavigate();
    const [submitError, setSubmitError] = useState(null);
    const [submitting, setSubmitting] = useState(false);
    const queryClient = useQueryClient();
    
    // const [aircraft, setAircraft] = useState(null);
    const { id } = useParams();

    const { data: aircraft, error, isPending, isError } = useQuery({
        queryKey: ['aircraft', id],
        queryFn: () => getAircraftById(id),
    });

    const handleSubmit = async (vals) => {
        try {
            setSubmitError(null);
            setSubmitting(true);
            await updateAircraft({ ...vals, _id: id });
            await queryClient.invalidateQueries({ queryKey: ['aircraft'] });  // Invalidate query to refresh the data
            await queryClient.invalidateQueries({ queryKey: ['favourites'] }); // Invalidate the favourites cache so that any changes show up immediately in the favourites page
            navigate('/aircraft');
        } catch (err) {
            setSubmitError(err.message);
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
            {isPending ? (
                <Box sx={{
                    display: "flex", justifyContent: "center", my: 4
                }}>
                    <CircularProgress />
                </Box>
            ) : !aircraft || isError ? (
                <Alert severity="error">{error?.message || 'Unable to find Aircraft'}</Alert>
            ) : (
                <AircraftForm
                    key={aircraft.updatedAt} // forces re-render when data changes
                    initialData={aircraft}
                    onSubmit={handleSubmit}
                    error={submitError}
                    submitting={submitting}
                    submitLabel="Save Changes"
                />
            )}
        </Container>
    );
}

export default EditAircraftPage;