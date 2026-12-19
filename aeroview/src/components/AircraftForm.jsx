import { useState } from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';

const AircraftForm = (props) => {
    const initialData = props.initialData || {};
    const today = new Date().toISOString().split('T')[0]; // needed for form default, this all a back-up to mongoose defaults/validations

    const [formData, setFormData] = useState({
        registrationNumber: initialData.registrationNumber || '',
        manufacturer: initialData.manufacturer || '',
        model: initialData.model || '',
        airline: initialData.airline || '',
        yearOfManufacture: initialData.yearOfManufacture != null ? initialData.yearOfManufacture : '',
        operatorCategory: initialData.operatorCategory || 'Unknown',
        dateSpotted: initialData.dateSpotted ? initialData.dateSpotted.slice(0, 10) : '', // remove the hours/minutes/sec part of the iso timestamp
        notes: initialData.notes || ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const vals = {
            registrationNumber: formData.registrationNumber,
            manufacturer: formData.manufacturer,
            model: formData.model,
            airline: formData.airline,
            operatorCategory: formData.operatorCategory,
            notes: formData.notes
        };

        // Two below optional fields can be emptied on edit
        vals.yearOfManufacture = formData.yearOfManufacture !== '' ? Number(formData.yearOfManufacture) : null;

        if (formData.dateSpotted !== '') {
            vals.dateSpotted = formData.dateSpotted;
        } else if (props.initialData) {
            vals.dateSpotted = null;
        }

        props.onSubmit(vals);
    };

    return (
        <Box component="form" onSubmit={handleSubmit}>
            <Stack spacing={2}>
                {props.error && <Alert severity="error">{props.error}</Alert>}
                <TextField
                    name="registrationNumber"
                    label="Registration Number"
                    value={formData.registrationNumber}
                    onChange={handleChange}
                    required
                    placeholder="e.g. EI-XLX"  // using the newest (10/12/26) Aer Lingus plane for all examples, real 
                    slotProps={{ htmlInput: { maxLength: 8 } }} // All match the mongoose schema, good double checking
                />

                <TextField
                    name="manufacturer"
                    label="Manufacturer"
                    value={formData.manufacturer}
                    onChange={handleChange}
                    placeholder="Airbus"
                    slotProps={{ htmlInput: { maxLength: 100 } }}
                />

                <TextField
                    name="model"
                    label="Model"
                    value={formData.model}
                    onChange={handleChange}
                    placeholder="A321XLR" // should've called this family instead of model. I'm using family here instead of the model number so it makes more sense
                    slotProps={{ htmlInput: { maxLength: 60 } }}
                />

                <TextField
                    name="airline"
                    label="Airline"
                    value={formData.airline}
                    onChange={handleChange}
                    placeholder="Aer Lingus"
                    slotProps={{ htmlInput: { maxLength: 100 } }}
                />

                <TextField
                    type="number"
                    name="yearOfManufacture"
                    label="Year of Manufacture"
                    value={formData.yearOfManufacture}
                    onChange={handleChange}
                    placeholder="2025"
                    slotProps={{ htmlInput: { min: 1950, max: new Date().getFullYear() } }}
                />

                <TextField
                    select
                    name="operatorCategory"
                    label="Operator Category"
                    value={formData.operatorCategory}
                    onChange={handleChange}
                >
                    <MenuItem value="Commercial">Commercial</MenuItem>
                    <MenuItem value="Private">Private</MenuItem>
                    <MenuItem value="Government">Government</MenuItem>
                    <MenuItem value="Unknown">Unknown</MenuItem>
                </TextField>

                <TextField
                    type="date"
                    name="dateSpotted"
                    label="Date Spotted"
                    value={formData.dateSpotted}
                    onChange={handleChange}
                    slotProps={{ inputLabel: { shrink: true }, htmlInput: { max: today } }}
                />

                <TextField
                    name="notes"
                    label="Notes"
                    value={formData.notes}
                    onChange={handleChange}
                    multiline
                    rows={3}
                    placeholder="Caught Aer Lingus's newest XLR at EIDW. Named after St Brendan the Navigator. Longest range single-aisle commercial airliner in operation. 
                Fitted out in the C16 Y168 layout for the thinner NA routes." // C is business, Y is economy
                    slotProps={{ htmlInput: { maxLength: 1000 } }}
                />

                <Button type="submit" variant="contained" disabled={props.submitting}>
                    {props.submitting ? 'Saving...' : (props.submitLabel || 'Save Aircraft')}
                </Button>
            </Stack>
        </Box>
    );
};

export default AircraftForm;