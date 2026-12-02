import React from "react";

import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Typography,
    Box,
    Divider,
    Chip,
    CircularProgress,
    Paper,
    Stack
} from "@mui/material";

import {
    Close,
    CheckCircle,
    Description,
    Download,
    Home,
    Architecture
} from "@mui/icons-material";

export default function ViewHousePlanDialog({
    open,
    onClose,
    housePlan,
    loading
}) {

    // =====================================================
    // EMPTY STATE
    // =====================================================

    if (!housePlan) {
        return null;
    }


    // =====================================================
    // STATUS
    // =====================================================

    const getStatusColor = () => {

        switch (housePlan.Status) {

            case "Completed":
                return "success";

            case "Processing":
                return "warning";

            default:
                return "default";
        }
    };


    // =====================================================
    // DOWNLOAD DESIGN
    // =====================================================

    const handleDownload = () => {

        if (!housePlan.DesignUrl) {
            return;
        }

        const link =
            document.createElement("a");

        link.href =
            housePlan.DesignUrl;

        link.target = "_blank";

        link.rel = "noopener noreferrer";

        link.click();
    };


    return (
        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="md"
        >

            {/* =================================================
                TITLE
            ================================================= */}

            <DialogTitle>

                <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    gap={2}
                >

                    <Box
                        display="flex"
                        alignItems="center"
                        gap={1}
                    >

                        <Home
                            color="primary"
                        />

                        <Typography
                            variant="h6"
                            fontWeight={700}
                        >
                            House Plan
                        </Typography>

                    </Box>

                    <Chip
                        label={
                            housePlan.Status ||
                            "Processing"
                        }
                        color={
                            getStatusColor()
                        }
                    />

                </Box>

            </DialogTitle>


            <DialogContent dividers>

                {/* =================================================
                    PROCESSING
                ================================================= */}

                {housePlan.Status ===
                    "Processing" && (

                    <Paper
                        variant="outlined"
                        sx={{
                            p: 4,
                            textAlign: "center",
                            mb: 3
                        }}
                    >

                        <Architecture
                            sx={{
                                fontSize: 55,
                                color: "warning.main",
                                mb: 1
                            }}
                        />

                        <Typography
                            variant="h6"
                            fontWeight={700}
                        >
                            House Plan In Progress
                        </Typography>

                        <Typography
                            color="text.secondary"
                            mt={1}
                        >
                            The architect is currently
                            preparing your house plan.
                            The completed design will
                            appear here once it has been
                            uploaded.
                        </Typography>

                        {loading && (
                            <CircularProgress
                                size={25}
                                sx={{ mt: 2 }}
                            />
                        )}

                    </Paper>
                )}


                {/* =================================================
                    COMPLETED DESIGN
                ================================================= */}

                {housePlan.Status ===
                    "Completed" && (

                    <Box mb={3}>

                        <Typography
                            variant="h6"
                            fontWeight={700}
                            mb={2}
                        >
                            House Plan Design
                        </Typography>


                        {housePlan.DesignUrl ? (

                            <Paper
                                variant="outlined"
                                sx={{
                                    overflow: "hidden",
                                    borderRadius: 2
                                }}
                            >

                                {/* PDF / IMAGE */}

                                {housePlan.DesignUrl
                                    .toLowerCase()
                                    .includes(".pdf") ? (

                                    <iframe
                                        src={
                                            housePlan.DesignUrl
                                        }
                                        title="House Plan Design"
                                        width="100%"
                                        height="600"
                                        style={{
                                            border: "none"
                                        }}
                                    />

                                ) : (

                                    <Box
                                        component="img"
                                        src={
                                            housePlan.DesignUrl
                                        }
                                        alt="House Plan Design"
                                        sx={{
                                            display: "block",
                                            width: "100%",
                                            maxHeight: 650,
                                            objectFit: "contain",
                                            backgroundColor:
                                                "#f6f9fc"
                                        }}
                                    />

                                )}

                            </Paper>

                        ) : (

                            <Paper
                                variant="outlined"
                                sx={{
                                    p: 4,
                                    textAlign: "center"
                                }}
                            >

                                <Description
                                    sx={{
                                        fontSize: 50,
                                        color:
                                            "text.secondary"
                                    }}
                                />

                                <Typography
                                    color="text.secondary"
                                    mt={1}
                                >
                                    The house plan design
                                    has not been uploaded.
                                </Typography>

                            </Paper>

                        )}

                    </Box>
                )}


                <Divider sx={{ my: 3 }} />


                {/* =================================================
                    PLAN INFORMATION
                ================================================= */}

                <Typography
                    variant="h6"
                    fontWeight={700}
                    mb={2}
                >
                    Plan Information
                </Typography>


                <Stack spacing={2}>

                    <Box>

                        <Typography
                            variant="body2"
                            color="text.secondary"
                        >
                            Status
                        </Typography>

                        <Typography
                            fontWeight={600}
                        >
                            {housePlan.Status ||
                                "Processing"}
                        </Typography>

                    </Box>


                    {housePlan.UploadedAt && (

                        <Box>

                            <Typography
                                variant="body2"
                                color="text.secondary"
                            >
                                Uploaded
                            </Typography>

                            <Typography
                                fontWeight={600}
                            >
                                {new Date(
                                    housePlan.UploadedAt
                                ).toLocaleString()}
                            </Typography>

                        </Box>

                    )}


                    {housePlan.ArchitectNotes && (

                        <Box>

                            <Typography
                                variant="body2"
                                color="text.secondary"
                            >
                                Architect Notes
                            </Typography>

                            <Typography
                                sx={{
                                    mt: 0.5,
                                    whiteSpace:
                                        "pre-line"
                                }}
                            >
                                {
                                    housePlan.ArchitectNotes
                                }
                            </Typography>

                        </Box>

                    )}

                </Stack>


                {/* =================================================
                    NO DESIGN MESSAGE
                ================================================= */}

                {!housePlan.DesignUrl &&
                    housePlan.Status !==
                        "Processing" && (

                    <Paper
                        variant="outlined"
                        sx={{
                            mt: 3,
                            p: 3
                        }}
                    >

                        <Typography
                            color="text.secondary"
                        >
                            No house plan file is
                            currently available.
                        </Typography>

                    </Paper>
                )}

            </DialogContent>


            {/* =================================================
                ACTIONS
            ================================================= */}

            <DialogActions
                sx={{
                    p: 2,
                    gap: 1
                }}
            >

                <Button
                    onClick={onClose}
                    startIcon={<Close />}
                >
                    Close
                </Button>


                {housePlan.Status ===
                    "Completed" &&
                    housePlan.DesignUrl && (

                    <Button
                        variant="contained"
                        color="primary"
                        startIcon={
                            <Download />
                        }
                        onClick={
                            handleDownload
                        }
                    >
                        Open / Download Design
                    </Button>

                )}

            </DialogActions>

        </Dialog>
    );
}
