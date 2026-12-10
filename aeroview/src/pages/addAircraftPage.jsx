import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import AircraftForm from '../components/AircraftForm';

function AddAircraftPage() {
    const handleSubmit = (vals) => {
        console.log('User added an aircraft: ', vals);
    };

    return (
        <Container maxWidth="sm" component="main" sx={{ py: 4 }}>
            <Typography variant="h4" component="h1" sx={{ mb: 3 }}>
                Add Aircraft
            </Typography>
            <AircraftForm onSubmit={handleSubmit} />
        </Container>
    );
}

export default AddAircraftPage;