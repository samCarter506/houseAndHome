import {
    Box,
    Button,
    Stack,
    Typography
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import SaveIcon from "@mui/icons-material/Save";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

export default function NavigationButtons({

    currentSection,

    totalSections,

    onPrevious,

    onNext,

    onSaveDraft,

    loading = false

}) {

    const isFirst = currentSection === 0;

    const isLast = currentSection === totalSections - 1;

    return (

        <Box
            sx={{
                mt: 5,
                pt: 3,
                borderTop: "1px solid #E0E0E0"
            }}
        >

            <Stack

                direction="row"

                justifyContent="space-between"

                alignItems="center"

                flexWrap="wrap"

                spacing={2}

            >

                <Button

                    variant="outlined"

                    startIcon={<ArrowBackIcon />}

                    disabled={isFirst || loading}

                    onClick={onPrevious}

                >

                    Previous

                </Button>

                <Typography

                    color="text.secondary"

                    fontWeight={600}

                >

                    Section {currentSection + 1} of {totalSections}

                </Typography>

                <Stack

                    direction="row"

                    spacing={2}

                >

                    <Button

                        variant="outlined"

                        color="secondary"

                        startIcon={<SaveIcon />}

                        disabled={loading}

                        onClick={onSaveDraft}

                    >

                        Save Draft

                    </Button>

                    {

                        isLast ?

                            (

                                <Button

                                    variant="contained"

                                    color="success"

                                    endIcon={<CheckCircleIcon />}

                                    disabled={loading}

                                    onClick={onNext}

                                >

                                    Submit Questionnaire

                                </Button>

                            )

                            :

                            (

                                <Button

                                    variant="contained"

                                    endIcon={<ArrowForwardIcon />}

                                    disabled={loading}

                                    onClick={onNext}

                                >

                                    Next

                                </Button>

                            )

                    }

                </Stack>

            </Stack>

        </Box>

    );

}