import AircraftCard from '../components/AircraftCard';
import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { getAircraft, deleteAircraft } from "../api/aeroview-api";
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import imageDublinRunway from '../assets/images/dublin-north-runway.jpg';
import Button from '@mui/material/Button';
import { Link } from 'react-router';
import AddToFavouritesIcon from '../components/cardIcons/AddToFavourites';


function AircraftPage() {
  const [deleteError, setDeleteError] = useState(null);
  const queryClient = useQueryClient();

  const { data: aircraftList = [], error, isPending, isError } =
      useQuery({
        queryKey: ['aircraft'],
        queryFn: getAircraft,
      });

  const deleteHandler = async (id) => {
    try {
      setDeleteError(null); 
      // Only update the state to remove the aircraft if the API says the delete was successful
      await deleteAircraft(id); // intentional block
      queryClient.invalidateQueries({ queryKey: ['aircraft'] });
      queryClient.invalidateQueries({ queryKey: ['favourites'] }); // Invalidate favourites in case the deleted aircraft was in there
    } catch (err) {
      setDeleteError(err.message);
    }
  };

  return (
    <Container maxWidth="md" component="main">
      <Typography variant="h4" component="h1" sx={{ mb: 3, color: "primary.main" }}>
        My Aircraft
      </Typography>

      { (isError || deleteError ) && (
        <Alert severity="error" onClose={deleteError ? () => setDeleteError(null) : undefined} sx={{ mb: 2 }}>
          { deleteError || error.message }
        </Alert>
      )}

      {isPending ? (
        <Box sx={{ display: "flex", justifyContent: "center", my: 4 }}>
          <CircularProgress />
        </Box>
      ) : !isError && aircraftList.length === 0 ? (
        <Box sx={{ textAlign: "center", my: 4 }}>
          <Typography component="p" variant="h4" sx={{ mb: 1, color: "primary.main" }}>
            You haven't added any aircraft yet.
          </Typography>
          <Typography component="p" variant="h6" sx={{ mb: 3 }}>
            Once you add one, it will show up here.
          </Typography>
          <Box>
            <Button variant="contained" component={Link} to="/aircraft/add" sx={{ mb: 3 }}>
              Add Aircraft
            </Button>
          </Box>
          <Box
            component="img"
            src={imageDublinRunway}
            alt="An empty north runway at Dublin Airport"
            sx={{ maxWidth: "100%", maxHeight: 450, borderRadius: 1 }}
          />
        </Box>
      ) : (
        <Grid
          container
          spacing={5}
          sx={{
            justifyContent: "center",
          }}
        >
          {aircraftList.map((aircraft) => (
            <AircraftCard
              key={aircraft._id}
              id={aircraft._id} // for button to editAircraftPage
              registrationNumber={aircraft.registrationNumber}
              notes={aircraft.notes}
              dateSpotted={aircraft.dateSpotted}
              operatorCategory={aircraft.operatorCategory}
              manufacturer={aircraft.manufacturer}
              model={aircraft.model}
              airline={aircraft.airline}
              yearOfManufacture={aircraft.yearOfManufacture}
              deleteAircraft={() => deleteHandler(aircraft._id)}
              action={<AddToFavouritesIcon aircraftId={aircraft._id} />}
            />
          ))}
        </Grid>
      )}
    </Container>
  );
}

export default AircraftPage;