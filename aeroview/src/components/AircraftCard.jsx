import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';

const Aircraft = (props) => {

    return (
        <Grid
            key={props.id}
            size={{ xs: 12, md: 4 }}
        >
            <Card
                sx={{
                    backgroundColor: 'lightblue',
                    padding: '20px'
                }}
            >
                <CardHeader
                    title={props.registrationNumber}
                    sx={{
                        backgroundColor: 'white',
                        borderRadius: '3px',
                        padding: '20px',
                        textAlign: 'center'
                    }}
                />

                <CardContent>
                    <Box sx={{ display: 'flex', justifyContent: 'center', padding: '10px' }}>
                        <Typography component="p" variant="subtitle2" color="text.primary">
                            Spotted: {props.dateSpotted ? new Date(props.dateSpotted).toLocaleDateString() : 'N/A'}
                        </Typography>
                    </Box>

                    {(props.manufacturer || props.model || props.airline || props.yearOfManufacture) && (
                        <Box sx={{ textAlign: 'center', padding: '10px' }}>
                            {(props.manufacturer || props.model) && (
                                <Typography variant="subtitle2">
                                    {props.manufacturer} {props.model}
                                </Typography>
                            )}
                            {props.airline && (
                                <Typography variant="subtitle2" color="text.secondary">
                                    {props.airline}
                                </Typography>
                            )}
                            {props.yearOfManufacture && (
                                <Typography variant="subtitle2" color="text.secondary">
                                    Built: {props.yearOfManufacture}
                                </Typography>
                            )}
                        </Box>
                    )}

                    {props.operatorCategory && (
                        <Box sx={{ display: 'flex', justifyContent: 'center', padding: '10px', mb: '10px' }}>
                            <Chip
                                label={props.operatorCategory}
                                sx={{
                                    backgroundColor:
                                        props.operatorCategory === "Commercial" ? 'lightgreen' :
                                            props.operatorCategory === "Private" ? 'goldenrod' :
                                                props.operatorCategory === "Government" ? 'red' : 'lightgrey'
                                }}
                            />
                        </Box>
                    )}

                    {props.notes && (
                        <Typography
                            component="p"
                            variant="subtitle1"
                            align="center"
                            sx={{ fontStyle: 'italic' }}
                        >
                            {props.notes}
                        </Typography>
                    )}
                </CardContent>

                <CardActions
                    sx={{
                        justifyContent: 'flex-end',
                        padding: '20px'
                    }}
                >
                    <Button
                        variant="contained"
                        size="small"
                        color="error"
                        onClick={props.deleteAircraft}
                    >
                        Delete
                    </Button>
                </CardActions>
            </Card>
        </Grid>
    )

}

export default Aircraft;