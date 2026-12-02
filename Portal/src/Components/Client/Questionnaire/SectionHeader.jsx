import {
    Box,
    Typography,
    LinearProgress,
    Stack
} from "@mui/material";

export default function SectionHeader({

    section,

    currentSection,

    totalSections

}) {

    const progress =
        ((currentSection + 1) / totalSections) * 100;

    return (

        <Box
            sx={{
                mb: 4
            }}
        >

            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                mb={1}
            >

                <Typography
                    variant="h4"
                    fontWeight={700}
                >

                    {section?.Name}

                </Typography>

                <Typography
                    color="text.secondary"
                    fontWeight={600}
                >

                    Section {currentSection + 1} of {totalSections}

                </Typography>

            </Stack>

            {

                section?.Description && (

                    <Typography
                        color="text.secondary"
                        sx={{
                            mb: 2
                        }}
                    >

                        {section.Description}

                    </Typography>

                )

            }

            <LinearProgress
                variant="determinate"
                value={progress}
                sx={{
                    height: 10,
                    borderRadius: 5
                }}
            />

            <Typography
                variant="body2"
                align="right"
                mt={1}
                color="text.secondary"
            >

                {Math.round(progress)}% Complete

            </Typography>

        </Box>

    );

}