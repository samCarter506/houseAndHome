import {
    Box,
    Typography
} from "@mui/material";

export default function DashboardHeader() {

    const today = new Date();

    return (

        <Box
            sx={{
                mb: 4
            }}
        >

            <Typography
                variant="h4"
                fontWeight={700}
            >
                Dashboard
            </Typography>

            <Typography
                color="text.secondary"
                mt={1}
            >
                Welcome back, Administrator.
                Here's an overview of your House & Home platform.
            </Typography>

            <Typography
                mt={1}
                color="primary"
                fontWeight={600}
            >
                {today.toDateString()}
            </Typography>

        </Box>

    );

}