import {
    Box,
    Typography,
    Button
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";

export default function BuilderToolbar({

    onAddTemplate

}) {

    return (

        <Box

            sx={{

                display: "flex",

                justifyContent: "space-between",

                alignItems: "center",

                mb: 4

            }}

        >

            <Typography

                variant="h3"

                fontWeight={700}

            >

                Questionnaire Builder

            </Typography>

            <Button

                variant="contained"

                startIcon={<AddIcon />}

                onClick={onAddTemplate}

                sx={{

                    px:4,

                    py:1.5,

                    borderRadius:3

                }}

            >

                New Template

            </Button>

        </Box>

    );

}