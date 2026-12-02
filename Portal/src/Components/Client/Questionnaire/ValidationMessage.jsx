import {
    Alert,
    Collapse
} from "@mui/material";

export default function ValidationMessage({

    open,

    message

}) {

    return (

        <Collapse in={open}>

            <Alert
                severity="warning"
                sx={{ mb: 3 }}
            >

                {message}

            </Alert>

        </Collapse>

    );

}