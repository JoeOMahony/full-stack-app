import { useContext } from 'react';
import { Link } from 'react-router';
import { FavouritesContext } from '../contexts/favouritesContext';
import AircraftCard from '../components/AircraftCard';
import RemoveFromFavouritesIcon from '../components/cardIcons/RemoveFromFavourites';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';

// based on FavoriteMoviesPage (with page structure form AircraftPage)

function FavouriteAircraftPage() {
    const {
        favourites,
        isPending,
        isError,
        error,
        userActionError,
        clearUserActionError,
        updateFavouritesList,
    } = useContext(FavouritesContext);

    return (
        <Container maxWidth="md" component="main">
            <Box sx={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3
            }}>
                <Typography variant="h4" component="h1" sx={{ color: 'primary.main' }}>
                    My Favourites
                </Typography>

                {favourites.length > 0 && (
                    <Button
                        variant="outlined"
                        color="error"
                        onClick={() => updateFavouritesList([])}
                    >
                        Clear Favourites
                    </Button>
                )}
            </Box>

            {(isError || userActionError) && (
                <Alert
                    severity="error"
                    onClose={userActionError ? clearUserActionError : undefined }
                    sx={{ mb: 2 }}
                >
                    {userActionError || error.message}
                </Alert>
            )}

            {isPending ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
                    <CircularProgress />
                </Box>
            ) : !isError && favourites.length === 0 ? (
                <Box sx={{ textAlign: 'center', my: 4 }}>
                    <Typography component="p" variant="h5" sx={{ mb: 1, color: 'primary.main'}}>
                        You don't have any favourite aircraft yet!
                    </Typography>
                    <Typography component="p" variant="body1" sx={{ mb: 3 }}>
                        Click the heart icon on an aircraft to add it to your favourites.
                    </Typography>
                    <Button variant="contained" component={Link} to="/aircraft">
                        View My Aircraft
                    </Button>
                </Box>
            ) : (
                <Grid container spacing={5} sx={{ justifyContent: 'center' }}>
                    {favourites.map((aircraft) => (
                        <AircraftCard
                            key={aircraft._id}
                            id={aircraft._id}
                            registrationNumber={aircraft.registrationNumber}
                            notes={aircraft.notes}
                            dateSpotted={aircraft.dateSpotted}
                            operatorCategory={aircraft.operatorCategory}
                            manufacturer={aircraft.manufacturer}
                            model={aircraft.model}
                            airline={aircraft.airline}
                            yearOfManufacture={aircraft.yearOfManufacture}
                            action={<RemoveFromFavouritesIcon aircraftId={aircraft._id} />}
                        />
                    ))}
                </Grid>
            )}
        </Container>
    );
}

export default FavouriteAircraftPage;