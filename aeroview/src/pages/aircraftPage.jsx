import AircraftCard from '../components/AircraftCard';
import { useState, useEffect } from 'react';
import { getAircraft, deleteAircraft } from "../api/aeroview-api";
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import imageDublinRunway from '../assets/images/dublin-north-runway.jpg';

function AircraftPage() {
  const [aircraftState, setAircraftState] = useState({ aircraft: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getAircraft()
      .then((aircraft) => {
        setAircraftState({ aircraft: aircraft });
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const deleteHandler = async (id) => {
    try {
      setError(null);
      // Only update the state to remove the aircraft if the API says the delete was successful
      await deleteAircraft(id); // intentional block
      setAircraftState((prev) => ({
        aircraft: prev.aircraft.filter((a) => a._id !== id),
      }));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <Container maxWidth="md" component="main">
      {error && (
        <Alert severity="error" onClose={() => setError(null)} sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", my: 4 }}>
          <CircularProgress />
        </Box>
      ) : !error && aircraftState.aircraft.length === 0 ? (
        <>
        <Typography align="center" component="p" variant='h4' sx={{ m: 4 }}>
          You haven't logged any aircraft yet. 
        </Typography>
        <Box component="img" src={imageDublinRunway} alt="An empty north runway from Dublin Airport" align='center' sx={{ maxHeight: 400, m: 4 }} />
        </>
      ) : (
      <Grid
        container
        spacing={5}
        sx={{
          justifyContent: "center",
        }}
      >
        {aircraftState.aircraft.map((aircraft) => (
          <AircraftCard
            key={aircraft._id}
            registrationNumber={aircraft.registrationNumber}
            notes={aircraft.notes}
            dateSpotted={aircraft.dateSpotted}
            operatorCategory={aircraft.operatorCategory}
            manufacturer={aircraft.manufacturer}
            model={aircraft.model}
            airline={aircraft.airline}
            yearOfManufacture={aircraft.yearOfManufacture}
            deleteAircraft={() => deleteHandler(aircraft._id)}
          />
        ))}
        </Grid>
      )}
    </Container>
  );
}

export default AircraftPage;