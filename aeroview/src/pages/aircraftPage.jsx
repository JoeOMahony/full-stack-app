import AircraftCard from '../components/AircraftCard';
import { useState, useEffect } from 'react';
import { getAircraft, deleteAircraft } from "../api/aeroview-api";
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';

function AircraftPage() {
  const [aircraftState, setAircraftState] = useState({ aircraft: [] });

  useEffect(() => {
    getAircraft().then(aircraft => {
      setAircraftState({ aircraft: aircraft });
    });
  }, []);

  const deleteHandler = (aircraftIndex) => {
    const aircraft = [...aircraftState.aircraft];
    const id = aircraft[aircraftIndex]._id;
    aircraft.splice(aircraftIndex, 1);
    deleteAircraft(id);
    setAircraftState({ aircraft });
  }

  return (
    <>
      <Container maxWidth="md" component="main">
        <Grid
          container
          spacing={5}
          sx={{
            justifyContent: "center"
          }}
        >
          {aircraftState.aircraft.map((aircraft, index) => (
            <AircraftCard
              registrationNumber={aircraft.registrationNumber}
              notes={aircraft.notes}
              dateSpotted={aircraft.dateSpotted}
              operatorCategory={aircraft.operatorCategory}
              manufacturer={aircraft.manufacturer}
              model={aircraft.model}
              airline={aircraft.airline}
              yearOfManufacture={aircraft.yearOfManufacture}
              key={aircraft._id}
              deleteAircraft={() => deleteHandler(index)}
            />
          ))}
        </Grid>
      </Container>
    </>
  );
}

export default AircraftPage;