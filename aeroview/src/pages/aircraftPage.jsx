import AircraftCard from '../components/AircraftCard';
import { useState, useEffect } from 'react';
import { getAircraft, deleteAircraft } from "../api/aeroview-api";
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';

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
    </Container>
  );
}

export default AircraftPage;