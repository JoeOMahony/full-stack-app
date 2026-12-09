import { useState } from 'react';

const AircraftForm = (props) => {
    const initialData = props.initialData || {};

    const [formData, setFormData] = useState({
        registrationNumber: initialData.registrationNumber || '',
        manufacturer: initialData.manufacturer || '',
        model: initialData.model || '',
        airline: initialData.airline || '',
        yearOfManufacture: initialData.yearOfManufacture != null ? initialData.yearOfManufacture : ' ',
        operatorCategory: initialData.operatorCategory || 'Unknown',
        dateSpotted: initialData.dateSpotted ? initialData.dateSpotted.slice(0, 10) : '', // remove the hours/minutes/sec part of the iso timestamp
        notes: initialData.notes || ''
    });
}

export default AircraftForm;