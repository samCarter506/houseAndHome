import { createTheme } from "@mui/material/styles";

const theme = createTheme({

    palette: {

        primary: {
            main: "#2196F3"
        },

        secondary: {
            main: "#37474F"
        },

        background: {
            default: "#F8FAFC"
        }

    },

    typography: {

        fontFamily: "'Poppins', sans-serif",

        h1: {
            fontWeight: 700
        },

        h2: {
            fontWeight: 700
        },

        h3: {
            fontWeight: 700
        }

    },

    shape: {
        borderRadius: 16
    }

});

export default theme;