import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import { Link } from 'react-router';
import { useContext } from 'react';
import Avatar from '@mui/material/Avatar';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { FavouritesContext } from '../contexts/favouritesContext';

const Aircraft = (props) => {
    // favourites check
    const { isFavourite } = useContext(FavouritesContext);
    const favourite = isFavourite(props.id);

    return (
        <Grid
            size={{ xs: 12, sm: 6, md: 4 }} // allow 2 cards to show
        >
            <Card
                sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    backgroundColor: '#f8fafc',
                    padding: '20px',
                    border: '1px solid #d9e2ec'
                }}
            >
                <CardHeader
                    avatar={
                        favourite ? (
                            <Avatar sx={{ backgroundColor: 'error.main' }}> 
                                <FavoriteIcon />
                            </Avatar>
                        ) : null
                    }
                    title={
                        <Typography
                            variant="h5"
                            component="p"
                            sx={{ fontSize: '1.75rem', fontWeight: 700, letterSpacing: '4px', fontFamily: 'monospace' }}
                        >
                            {props.registrationNumber}
                        </Typography>
                    }
                    sx={{
                        backgroundColor: 'primary.main',
                        color: 'white',
                        borderRadius: '3px',
                        padding: '20px',
                        textAlign: 'center',
                    }}
                />

                <CardContent sx={{ flexGrow: 1 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'center', padding: '10px' }}>
                        <Typography component="p" variant="body1" sx={{ color: '#334e68', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: 600 }}>
                            {props.dateSpotted ? new Date(props.dateSpotted).toLocaleDateString() : 'N/A'}
                        </Typography>
                    </Box>

                    {(props.manufacturer || props.model || props.airline || props.yearOfManufacture) && (
                        <Box sx={{ textAlign: 'center', padding: '10px' }}>
                            {props.airline && (
                                <Typography variant="body1" sx={{ color: '#334e68', fontWeight: 500 }}>
                                    {props.airline}
                                </Typography>
                            )}
                            {(props.manufacturer || props.model) && (
                                <Typography variant="h6" sx={{ color: 'primary.main', fontWeight: 700 }}>
                                    {props.manufacturer} {props.model}
                                </Typography>
                            )}
                            {props.yearOfManufacture && (
                                <Typography variant="body1" sx={{ color: '#334e68', letterSpacing: '2px', fontWeight: 600 }}>
                                    MFG: {props.yearOfManufacture}
                                </Typography>
                            )}
                        </Box>
                    )}

                    {props.operatorCategory && (
                        <Box sx={{ display: 'flex', justifyContent: 'center', padding: '10px', mb: '10px' }}>
                            <Chip
                                label={props.operatorCategory}
                                sx={{
                                    bgcolor:
                                        props.operatorCategory === "Commercial" ? "#d0ede6" :
                                            props.operatorCategory === "Private" ? "#f3e5f5" :
                                                props.operatorCategory === "Government" ? "#fde8e8" : "#e2e8f0"
                                }}
                            />
                        </Box>
                    )}

                    {props.notes && (
                        <Typography
                            component="p"
                            variant="body1"
                            align="center"
                            sx={{ fontStyle: 'italic' }}
                        >
                            {props.notes}
                        </Typography>
                    )}
                </CardContent>

                <CardActions
                    sx={{
                        justifyContent: 'space-between',
                        padding: '20px',
                        borderTop: '2px dashed #d9e2ec'
                    }}
                >
                    <Button
                        variant="contained"
                        size="small"
                        sx={{ backgroundColor: "#efeded", color: "black" }}
                        component={Link}
                        to={`/aircraft/edit/${props.id}`} // navigate to editAircraftPage on that aircraft's id
                    // onClick={props.deleteAircraft}
                    >
                        Edit
                    </Button>
                    {props.action}
                    {props.deleteAircraft && (
                        <Button
                            variant="contained"
                            size="small"
                            color="error"
                            onClick={props.deleteAircraft}
                        >
                            Delete
                        </Button>
                    )}
                </CardActions>
            </Card>
        </Grid>
    )
}

export default Aircraft;
