import {
    Box,
    LinearProgress,
    Typography
} from "@mui/material";

export default function ProgressBar({

    currentStep,

    totalSteps

}) {

    const percentage =
        totalSteps === 0
            ? 0
            : ((currentStep + 1) / totalSteps) * 100;

    return (

        <Box sx={{ mb: 4 }}>

            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    mb: 1
                }}
            >

                <Typography
                    variant="body2"
                    fontWeight={600}
                >
                    Progress
                </Typography>

                <Typography
                    variant="body2"
                    color="text.secondary"
                >
                    {Math.round(percentage)}%
                </Typography>

            </Box>

            <LinearProgress
                variant="determinate"
                value={percentage}
                sx={{
                    height: 10,
                    borderRadius: 5
                }}
            />

        </Box>

    );

}