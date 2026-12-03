import { createTheme } from '@mui/material/styles';

const myTheme = createTheme({
    palette: {
        primary: {
            main: '#002043',
            light: '#7bc3fd'
        },
        secondary: {
            main: '#50035d',
            light: '#ec83ff'
        },
        tertiary: {
            main: '#d0ede6'
        },
        background: {
            default: '#ffffff'
        }
    },
    typography: {
        fontFamily: 'Inter, "DM Sans", "IBM Plex Sans", Roboto, sans-serif'
    }
});

export default myTheme;