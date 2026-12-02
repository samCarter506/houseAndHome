import { useEffect, useMemo, useState } from "react";

import {
    Alert,
    Box,
    Button,
    Chip,
    CircularProgress,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Divider,
    Grid,
    Paper,
    Stack,
    Typography
} from "@mui/material";

import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import CloseIcon from "@mui/icons-material/Close";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";

import * as QuestionnaireApi from "../../../Services/QuestionaireAPI";


/* ============================================================
   HELPERS
============================================================ */

const EMPTY_OBJECT = {};

const statusColor = {
    Draft: "default",
    Submitted: "info",
    "Under Review": "warning",
    Approved: "success",
    Rejected: "error"
};


/*
 * Safely get the actual application object from different
 * Axios/API response structures.
 */
function extractApplication(response) {
    if (!response) {
        return null;
    }

    /*
     * Axios:
     * {
     *   data: {
     *      ...
     *   }
     * }
     */

    if (response?.data?.data?._id) {
        return response.data.data;
    }

    /*
     * Axios:
     * {
     *   data: {
     *      _id: ...
     *   }
     * }
     */

    if (response?.data?._id) {
        return response.data;
    }

    /*
     * Direct object
     */

    if (response?._id) {
        return response;
    }

    return null;
}


/*
 * Supports:
 *
 * Answers: {
 *    PersonalInformation: {...}
 * }
 *
 * AND:
 *
 * Answers: {
 *    "PersonalInformation.FullName": "John"
 * }
 *
 * AND:
 *
 * PersonalInformation: {
 *    FullName: "John"
 * }
 */
function normalizeApplication(application) {
    if (!application) {
        return null;
    }

    const rawAnswers =
        application.Answers &&
            typeof application.Answers === "object"
            ? application.Answers
            : {};

    const getSection = (sectionName) => {
        const nested =
            rawAnswers?.[sectionName] &&
                typeof rawAnswers[sectionName] === "object"
                ? rawAnswers[sectionName]
                : {};

        return nested;
    };

    const getValue = (
        sectionName,
        fieldName,
        directSection = null
    ) => {
        /*
         * 1. Direct application section
         */
        const directValue =
            directSection?.[fieldName];

        if (
            directValue !== undefined &&
            directValue !== null &&
            directValue !== ""
        ) {
            return directValue;
        }

        /*
         * 2. Nested Answers.Section.Field
         */
        const nestedValue =
            getSection(sectionName)?.[fieldName];

        if (
            nestedValue !== undefined &&
            nestedValue !== null &&
            nestedValue !== ""
        ) {
            return nestedValue;
        }

        /*
         * 3. Flat Answers["Section.Field"]
         */
        return rawAnswers?.[
            `${sectionName}.${fieldName}`
        ];
    };


    const personalDirect =
        application.PersonalInformation || {};

    const propertyDirect =
        application.PropertyInformation || {};

    const houseDirect =
        application.HouseInformation || {};

    const familyDirect =
        application.FamilyInformation || {};

    const roomsDirect =
        application.Rooms || {};

    const kitchenDirect =
        application.Kitchen || {};

    const garageDirect =
        application.Garage || {};

    const outdoorDirect =
        application.OutdoorFeatures || {};

    const sustainabilityDirect =
        application.Sustainability || {};

    const securityDirect =
        application.Security || {};

    const interiorDirect =
        application.Interior || {};

    const smartHomeDirect =
        application.SmartHome || {};

    const additionalDirect =
        application.AdditionalRequirements || {};


    return {
        ...application,

        /*
         * Keep Answers as well because it can be useful for
         * debugging or other fields not explicitly mapped.
         */
        Answers: rawAnswers,


        PersonalInformation: {
            ...getSection("PersonalInformation"),
            ...personalDirect,

            FullName: getValue(
                "PersonalInformation",
                "FullName",
                personalDirect
            ),

            Email: getValue(
                "PersonalInformation",
                "Email",
                personalDirect
            ),

            PhoneNumber: getValue(
                "PersonalInformation",
                "PhoneNumber",
                personalDirect
            )
        },


        PropertyInformation: {
            ...getSection("PropertyInformation"),
            ...propertyDirect,

            Province: getValue(
                "PropertyInformation",
                "Province",
                propertyDirect
            ),

            City: getValue(
                "PropertyInformation",
                "City",
                propertyDirect
            ),

            Suburb: getValue(
                "PropertyInformation",
                "Suburb",
                propertyDirect
            ),

            OwnsLand: getValue(
                "PropertyInformation",
                "OwnsLand",
                propertyDirect
            ),

            PlotWidth: getValue(
                "PropertyInformation",
                "PlotWidth",
                propertyDirect
            ),

            PlotLength: getValue(
                "PropertyInformation",
                "PlotLength",
                propertyDirect
            ),

            PlotShape: getValue(
                "PropertyInformation",
                "PlotShape",
                propertyDirect
            ),

            LandSlope: getValue(
                "PropertyInformation",
                "LandSlope",
                propertyDirect
            )
        },


        HouseInformation: {
            ...getSection("HouseInformation"),
            ...houseDirect,

            HouseType: getValue(
                "HouseInformation",
                "HouseType",
                houseDirect
            ),

            ArchitecturalStyle: getValue(
                "HouseInformation",
                "ArchitecturalStyle",
                houseDirect
            ),

            Floors: getValue(
                "HouseInformation",
                "Floors",
                houseDirect
            ),

            Budget: getValue(
                "HouseInformation",
                "Budget",
                houseDirect
            ),

            FutureExpansion: getValue(
                "HouseInformation",
                "FutureExpansion",
                houseDirect
            )
        },


        FamilyInformation: {
            ...getSection("FamilyInformation"),
            ...familyDirect,

            Adults: getValue(
                "FamilyInformation",
                "Adults",
                familyDirect
            ),

            Children: getValue(
                "FamilyInformation",
                "Children",
                familyDirect
            ),

            Pets: getValue(
                "FamilyInformation",
                "Pets",
                familyDirect
            )
        },


        Rooms: {
            ...getSection("Rooms"),
            ...roomsDirect,

            Bedrooms: getValue(
                "Rooms",
                "Bedrooms",
                roomsDirect
            ),

            Bathrooms: getValue(
                "Rooms",
                "Bathrooms",
                roomsDirect
            ),

            EnsuiteBathrooms: getValue(
                "Rooms",
                "EnsuiteBathrooms",
                roomsDirect
            ),

            LivingRooms: getValue(
                "Rooms",
                "LivingRooms",
                roomsDirect
            ),

            DiningRooms: getValue(
                "Rooms",
                "DiningRooms",
                roomsDirect
            ),

            GuestToilet: getValue(
                "Rooms",
                "GuestToilet",
                roomsDirect
            ),

            Study: getValue(
                "Rooms",
                "Study",
                roomsDirect
            ),

            Laundry: getValue(
                "Rooms",
                "Laundry",
                roomsDirect
            ),

            Gym: getValue(
                "Rooms",
                "Gym",
                roomsDirect
            ),

            Theatre: getValue(
                "Rooms",
                "Theatre",
                roomsDirect
            )
        },


        Kitchen: {
            ...getSection("Kitchen"),
            ...kitchenDirect,

            Type: getValue(
                "Kitchen",
                "Type",
                kitchenDirect
            ),

            Pantry: getValue(
                "Kitchen",
                "Pantry",
                kitchenDirect
            ),

            Scullery: getValue(
                "Kitchen",
                "Scullery",
                kitchenDirect
            ),

            BreakfastCounter: getValue(
                "Kitchen",
                "BreakfastCounter",
                kitchenDirect
            ),

            IslandKitchen: getValue(
                "Kitchen",
                "IslandKitchen",
                kitchenDirect
            )
        },


        Garage: {
            ...getSection("Garage"),
            ...garageDirect,

            Size: getValue(
                "Garage",
                "Size",
                garageDirect
            ),

            DoorType: getValue(
                "Garage",
                "DoorType",
                garageDirect
            ),

            AdditionalParking: getValue(
                "Garage",
                "AdditionalParking",
                garageDirect
            )
        },


        OutdoorFeatures: {
            ...getSection("OutdoorFeatures"),
            ...outdoorDirect,

            SwimmingPool: getValue(
                "OutdoorFeatures",
                "SwimmingPool",
                outdoorDirect
            ),

            Patio: getValue(
                "OutdoorFeatures",
                "Patio",
                outdoorDirect
            ),

            BraaiArea: getValue(
                "OutdoorFeatures",
                "BraaiArea",
                outdoorDirect
            ),

            Garden: getValue(
                "OutdoorFeatures",
                "Garden",
                outdoorDirect
            ),

            FirePit: getValue(
                "OutdoorFeatures",
                "FirePit",
                outdoorDirect
            ),

            Balcony: getValue(
                "OutdoorFeatures",
                "Balcony",
                outdoorDirect
            ),

            PlayArea: getValue(
                "OutdoorFeatures",
                "PlayArea",
                outdoorDirect
            )
        },


        Sustainability: {
            ...getSection("Sustainability"),
            ...sustainabilityDirect,

            SolarPanels: getValue(
                "Sustainability",
                "SolarPanels",
                sustainabilityDirect
            ),

            BackupBattery: getValue(
                "Sustainability",
                "BackupBattery",
                sustainabilityDirect
            ),

            RainwaterHarvesting: getValue(
                "Sustainability",
                "RainwaterHarvesting",
                sustainabilityDirect
            ),

            GasStove: getValue(
                "Sustainability",
                "GasStove",
                sustainabilityDirect
            ),

            EnergyEfficientWindows: getValue(
                "Sustainability",
                "EnergyEfficientWindows",
                sustainabilityDirect
            )
        },


        Security: {
            ...getSection("Security"),
            ...securityDirect,

            Alarm: getValue(
                "Security",
                "Alarm",
                securityDirect
            ),

            CCTV: getValue(
                "Security",
                "CCTV",
                securityDirect
            ),

            ElectricFence: getValue(
                "Security",
                "ElectricFence",
                securityDirect
            ),

            SmartLocks: getValue(
                "Security",
                "SmartLocks",
                securityDirect
            ),

            SecurityGates: getValue(
                "Security",
                "SecurityGates",
                securityDirect
            )
        },


        Interior: {
            ...getSection("Interior"),
            ...interiorDirect,

            Flooring: getValue(
                "Interior",
                "Flooring",
                interiorDirect
            ),

            CeilingStyle: getValue(
                "Interior",
                "CeilingStyle",
                interiorDirect
            ),

            WallFinish: getValue(
                "Interior",
                "WallFinish",
                interiorDirect
            )
        },


        SmartHome: {
            ...getSection("SmartHome"),
            ...smartHomeDirect,

            SmartLighting: getValue(
                "SmartHome",
                "SmartLighting",
                smartHomeDirect
            ),

            VoiceControl: getValue(
                "SmartHome",
                "VoiceControl",
                smartHomeDirect
            ),

            SmartSecurity: getValue(
                "SmartHome",
                "SmartSecurity",
                smartHomeDirect
            ),

            SmartCurtains: getValue(
                "SmartHome",
                "SmartCurtains",
                smartHomeDirect
            ),

            SmartThermostat: getValue(
                "SmartHome",
                "SmartThermostat",
                smartHomeDirect
            )
        },


        AdditionalRequirements: {
            ...getSection("AdditionalRequirements"),
            ...additionalDirect,

            Description: getValue(
                "AdditionalRequirements",
                "Description",
                additionalDirect
            ),

            InspirationImages: getValue(
                "AdditionalRequirements",
                "InspirationImages",
                additionalDirect
            )
        }
    };
}


/* ============================================================
   COMPONENT
============================================================ */

export default function ViewApplicationDialog({
    open,
    application,
    onClose,
    onUpdated
}) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [reviewing, setReviewing] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");


    /* ========================================================
       LOAD APPLICATION
    ======================================================== */

    useEffect(() => {
        if (!open) {
            setData(null);
            setError("");
            setSuccess("");
            return;
        }

        if (!application?._id) {
            setData(null);
            setError("Application data is missing.");
            return;
        }

        loadApplication();
    }, [open, application?._id]);


    const loadApplication = async () => {
        try {
            setLoading(true);
            setError("");
            setSuccess("");

            console.log(
                "VIEW APPLICATION - RAW:",
                application
            );

            const normalized =
                normalizeApplication(application);

            console.log(
                "VIEW APPLICATION - NORMALIZED:",
                normalized
            );

            setData(normalized);

        } catch (err) {
            console.error(
                "Failed to load application:",
                err
            );

            setError(
                err?.response?.data?.message ||
                err?.message ||
                "Failed to load application."
            );
        } finally {
            setLoading(false);
        }
    };


    /* ========================================================
       ANSWERS
    ======================================================== */

    const answers = useMemo(() => {
        return {
            PersonalInformation:
                data?.PersonalInformation || EMPTY_OBJECT,

            PropertyInformation:
                data?.PropertyInformation || EMPTY_OBJECT,

            HouseInformation:
                data?.HouseInformation || EMPTY_OBJECT,

            FamilyInformation:
                data?.FamilyInformation || EMPTY_OBJECT,

            Rooms:
                data?.Rooms || EMPTY_OBJECT,

            Kitchen:
                data?.Kitchen || EMPTY_OBJECT,

            Garage:
                data?.Garage || EMPTY_OBJECT,

            OutdoorFeatures:
                data?.OutdoorFeatures || EMPTY_OBJECT,

            Sustainability:
                data?.Sustainability || EMPTY_OBJECT,

            Security:
                data?.Security || EMPTY_OBJECT,

            Interior:
                data?.Interior || EMPTY_OBJECT,

            SmartHome:
                data?.SmartHome || EMPTY_OBJECT,

            AdditionalRequirements:
                data?.AdditionalRequirements || EMPTY_OBJECT
        };
    }, [data]);


    /* ========================================================
       UPDATE APPLICATION
    ======================================================== */

    const updateApplication = (response) => {
        console.log(
            "UPDATE APPLICATION RESPONSE:",
            response
        );

        const updatedApplication =
            extractApplication(response);

        if (!updatedApplication) {
            console.warn(
                "Could not extract updated application:",
                response
            );

            return;
        }

        const normalized =
            normalizeApplication(
                updatedApplication
            );

        setData(normalized);

        if (typeof onUpdated === "function") {
            onUpdated(normalized);
        }
    };


    /* ========================================================
       START REVIEW
    ======================================================== */
   const handleReview = async () => {
    const id = data?._id || application?._id;

    if (!id) {
        setError("Application ID is missing.");
        return;
    }

    try {
        setReviewing(true);
        setError("");
        setSuccess("");

        const result = await QuestionnaireApi.StartReview(id);

        console.log("Review result:", result);

        if (result?.success === false) {
            throw new Error(
                result.message || "Failed to start application review."
            );
        }

        const updatedApplication =
            result?.questionnaire ||
            result?.data?.questionnaire ||
            result?.data?.data ||
            result?.data ||
            result;

        if (!updatedApplication?._id) {
            throw new Error(
                "Review response did not contain the updated application."
            );
        }

        // Update the dialog's existing application state.
        updateApplication({
            questionnaire: updatedApplication
        });

        setSuccess("Application review started successfully.");

    } catch (error) {
        console.error("Review error:", error);

        setError(
            error?.response?.data?.message ||
            error?.message ||
            "Failed to start application review."
        );

    } finally {
        setReviewing(false);
    }
};
    /* ========================================================
       APPROVE
    ======================================================== */

    const handleApprove = async () => {
        const id =
            data?._id ||
            application?._id;

        if (!id) {
            setError("Application ID is missing.");
            return;
        }

        try {
            setReviewing(true);
            setError("");
            setSuccess("");

            const result =
                await QuestionnaireApi.ApproveQuestionnaire(id);

            console.log(
                "Approval result:",
                result
            );

            updateApplication(result);

            setSuccess(
                "Application approved successfully."
            );

        } catch (err) {
            console.error(
                "Approval error:",
                err
            );

            setError(
                err?.response?.data?.message ||
                err?.message ||
                "Failed to approve application."
            );
        } finally {
            setReviewing(false);
        }
    };


    /* ========================================================
       REJECT
    ======================================================== */

    const handleReject = async () => {
        const id =
            data?._id ||
            application?._id;

        if (!id) {
            setError("Application ID is missing.");
            return;
        }

        try {
            setReviewing(true);
            setError("");
            setSuccess("");

            const result =
                await QuestionnaireApi.RejectQuestionnaire(id);

            console.log(
                "Reject result:",
                result
            );

            updateApplication(result);

            setSuccess(
                "Application rejected."
            );

        } catch (err) {
            console.error(
                "Reject error:",
                err
            );

            setError(
                err?.response?.data?.message ||
                err?.message ||
                "Failed to reject application."
            );
        } finally {
            setReviewing(false);
        }
    };


    /* ========================================================
       EXPORT PDF
    ======================================================== */

    const handleExportPDF = async () => {
        const id =
            data?._id ||
            application?._id;

        if (!id) {
            setError("Application ID is missing.");
            return;
        }

        try {
            setError("");

            const result =
                await QuestionnaireApi.ExportQuestionnairePDF(id);

            /*
             * Depending on Axios configuration, the PDF can
             * either be returned directly or inside response.data.
             */
            const blob =
                result instanceof Blob
                    ? result
                    : result?.data instanceof Blob
                        ? result.data
                        : result;

            const url =
                window.URL.createObjectURL(blob);

            const link =
                document.createElement("a");

            link.href = url;

            link.download =
                `Questionnaire-${id}.pdf`;

            document.body.appendChild(link);

            link.click();

            document.body.removeChild(link);

            window.URL.revokeObjectURL(url);

        } catch (err) {
            console.error(
                "PDF export error:",
                err
            );

            setError(
                err?.response?.data?.message ||
                err?.message ||
                "Failed to export PDF."
            );
        }
    };


    /* ========================================================
       FORMATTERS
    ======================================================== */

    const formatCurrency = (value) => {
        if (
            value === undefined ||
            value === null ||
            value === ""
        ) {
            return "Not specified";
        }

        const number = Number(value);

        if (Number.isNaN(number)) {
            return String(value);
        }

        return `R ${number.toLocaleString()}`;
    };


    const yesNo = (value) => {
        if (
            value === undefined ||
            value === null ||
            value === ""
        ) {
            return "Not specified";
        }

        /*
         * Correctly handle string values such as:
         * "false"
         * "true"
         * "yes"
         * "no"
         */
        if (typeof value === "string") {
            const normalized =
                value.trim().toLowerCase();

            if (
                normalized === "false" ||
                normalized === "no"
            ) {
                return "No";
            }

            if (
                normalized === "true" ||
                normalized === "yes"
            ) {
                return "Yes";
            }
        }

        return value ? "Yes" : "No";
    };


    const formatDate = (value) => {
        if (!value) {
            return "Not specified";
        }

        const date = new Date(value);

        if (
            Number.isNaN(
                date.getTime()
            )
        ) {
            return "Not specified";
        }

        return date.toLocaleString();
    };


    const formatMeasurement = (value) => {
        if (
            value === undefined ||
            value === null ||
            value === ""
        ) {
            return "Not specified";
        }

        return `${value} m`;
    };


    /* ========================================================
       CLOSE
    ======================================================== */

    if (!open) {
        return null;
    }


    /* ========================================================
       RENDER
    ======================================================== */

    return (
        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="lg"
            scroll="paper"
        >

            {/* =================================================
                TITLE
            ================================================= */}

            <DialogTitle>
                <Stack
                    direction={{
                        xs: "column",
                        sm: "row"
                    }}
                    justifyContent="space-between"
                    alignItems={{
                        xs: "flex-start",
                        sm: "center"
                    }}
                    spacing={2}
                >

                    <Box>
                        <Typography
                            variant="h5"
                            fontWeight={700}
                        >
                            Application Review
                        </Typography>

                        <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ mt: 0.5 }}
                        >
                            {answers.PersonalInformation.FullName ||
                                `${data?.UserId?.FirstName || ""} ${data?.UserId?.LastName || ""
                                    }`.trim() ||
                                "Applicant"}
                        </Typography>

                        {data?._id && (
                            <Typography
                                variant="caption"
                                color="text.secondary"
                                display="block"
                            >
                                Application ID: {data._id}
                            </Typography>
                        )}
                    </Box>

                    {data && (
                        <Chip
                            label={
                                data.Status ||
                                "Unknown"
                            }
                            color={
                                statusColor[data.Status] ||
                                "default"
                            }
                            sx={{
                                fontWeight: 700
                            }}
                        />
                    )}

                </Stack>
            </DialogTitle>


            {/* =================================================
                CONTENT
            ================================================= */}

            <DialogContent dividers>

                {loading && (
                    <Box
                        display="flex"
                        justifyContent="center"
                        alignItems="center"
                        py={6}
                    >
                        <CircularProgress />
                    </Box>
                )}


                {error && (
                    <Alert
                        severity="error"
                        sx={{ mb: 3 }}
                        onClose={() =>
                            setError("")
                        }
                    >
                        {error}
                    </Alert>
                )}


                {success && (
                    <Alert
                        severity="success"
                        sx={{ mb: 3 }}
                        onClose={() =>
                            setSuccess("")
                        }
                    >
                        {success}
                    </Alert>
                )}


                {!loading && data && (
                    <Stack spacing={3}>

                        {/* =================================================
                            SUMMARY
                        ================================================= */}

                        <Section title="Application Summary">

                            <Grid
                                container
                                spacing={2}
                            >

                                <Info
                                    label="Applicant"
                                    value={
                                        answers
                                            .PersonalInformation
                                            .FullName ||
                                        `${data?.UserId?.FirstName || ""} ${data?.UserId?.LastName || ""
                                            }`.trim()
                                    }
                                />

                                <Info
                                    label="Email"
                                    value={
                                        answers
                                            .PersonalInformation
                                            .Email ||
                                        data?.UserId?.Email
                                    }
                                />

                                <Info
                                    label="Phone"
                                    value={
                                        answers
                                            .PersonalInformation
                                            .PhoneNumber ||
                                        data?.UserId?.PhoneNumber
                                    }
                                />

                                <Info
                                    label="Status"
                                    value={data.Status}
                                />

                                <Info
                                    label="Current Step"
                                    value={data.CurrentStep}
                                />

                                <Info
                                    label="Submitted"
                                    value={
                                        formatDate(
                                            data.SubmittedAt
                                        )
                                    }
                                />

                            </Grid>

                        </Section>


                        {/* =================================================
                            PERSONAL
                        ================================================= */}

                        <Section title="Personal Information">

                            <Grid
                                container
                                spacing={2}
                            >

                                <Info
                                    label="Full Name"
                                    value={
                                        answers
                                            .PersonalInformation
                                            .FullName
                                    }
                                />

                                <Info
                                    label="Email"
                                    value={
                                        answers
                                            .PersonalInformation
                                            .Email
                                    }
                                />

                                <Info
                                    label="Phone Number"
                                    value={
                                        answers
                                            .PersonalInformation
                                            .PhoneNumber
                                    }
                                />

                            </Grid>

                        </Section>


                        {/* =================================================
                            PROPERTY
                        ================================================= */}

                        <Section title="Property Information">

                            <Grid
                                container
                                spacing={2}
                            >

                                <Info
                                    label="Province"
                                    value={
                                        answers
                                            .PropertyInformation
                                            .Province
                                    }
                                />

                                <Info
                                    label="City"
                                    value={
                                        answers
                                            .PropertyInformation
                                            .City
                                    }
                                />

                                <Info
                                    label="Suburb"
                                    value={
                                        answers
                                            .PropertyInformation
                                            .Suburb
                                    }
                                />

                                <Info
                                    label="Owns Land"
                                    value={
                                        yesNo(
                                            answers
                                                .PropertyInformation
                                                .OwnsLand
                                        )
                                    }
                                />

                                <Info
                                    label="Plot Width"
                                    value={
                                        formatMeasurement(
                                            answers
                                                .PropertyInformation
                                                .PlotWidth
                                        )
                                    }
                                />

                                <Info
                                    label="Plot Length"
                                    value={
                                        formatMeasurement(
                                            answers
                                                .PropertyInformation
                                                .PlotLength
                                        )
                                    }
                                />

                                <Info
                                    label="Plot Shape"
                                    value={
                                        answers
                                            .PropertyInformation
                                            .PlotShape
                                    }
                                />

                                <Info
                                    label="Land Slope"
                                    value={
                                        answers
                                            .PropertyInformation
                                            .LandSlope
                                    }
                                />

                            </Grid>

                        </Section>


                        {/* =================================================
                            HOUSE
                        ================================================= */}

                        <Section title="House Requirements">

                            <Grid
                                container
                                spacing={2}
                            >

                                <Info
                                    label="House Type"
                                    value={
                                        answers
                                            .HouseInformation
                                            .HouseType
                                    }
                                />

                                <Info
                                    label="Architectural Style"
                                    value={
                                        answers
                                            .HouseInformation
                                            .ArchitecturalStyle
                                    }
                                />

                                <Info
                                    label="Floors"
                                    value={
                                        answers
                                            .HouseInformation
                                            .Floors
                                    }
                                />

                                <Info
                                    label="Budget"
                                    value={
                                        formatCurrency(
                                            answers
                                                .HouseInformation
                                                .Budget
                                        )
                                    }
                                />

                                <Info
                                    label="Future Expansion"
                                    value={
                                        yesNo(
                                            answers
                                                .HouseInformation
                                                .FutureExpansion
                                        )
                                    }
                                />

                            </Grid>

                        </Section>


                        {/* =================================================
                            FAMILY
                        ================================================= */}

                        <Section title="Family Information">

                            <Grid
                                container
                                spacing={2}
                            >

                                <Info
                                    label="Adults"
                                    value={
                                        answers
                                            .FamilyInformation
                                            .Adults
                                    }
                                />

                                <Info
                                    label="Children"
                                    value={
                                        answers
                                            .FamilyInformation
                                            .Children
                                    }
                                />

                                <Info
                                    label="Pets"
                                    value={
                                        answers
                                            .FamilyInformation
                                            .Pets
                                    }
                                />

                            </Grid>

                        </Section>


                        {/* =================================================
                            ROOMS
                        ================================================= */}

                        <Section title="Rooms">

                            <Grid
                                container
                                spacing={2}
                            >

                                <Info
                                    label="Bedrooms"
                                    value={
                                        answers
                                            .Rooms
                                            .Bedrooms
                                    }
                                />

                                <Info
                                    label="Bathrooms"
                                    value={
                                        answers
                                            .Rooms
                                            .Bathrooms
                                    }
                                />

                                <Info
                                    label="Ensuite Bathrooms"
                                    value={
                                        answers
                                            .Rooms
                                            .EnsuiteBathrooms
                                    }
                                />

                                <Info
                                    label="Living Rooms"
                                    value={
                                        answers
                                            .Rooms
                                            .LivingRooms
                                    }
                                />

                                <Info
                                    label="Dining Rooms"
                                    value={
                                        answers
                                            .Rooms
                                            .DiningRooms
                                    }
                                />

                                <Info
                                    label="Guest Toilet"
                                    value={
                                        yesNo(
                                            answers
                                                .Rooms
                                                .GuestToilet
                                        )
                                    }
                                />

                                <Info
                                    label="Study"
                                    value={
                                        yesNo(
                                            answers
                                                .Rooms
                                                .Study
                                        )
                                    }
                                />

                                <Info
                                    label="Laundry"
                                    value={
                                        yesNo(
                                            answers
                                                .Rooms
                                                .Laundry
                                        )
                                    }
                                />

                                <Info
                                    label="Gym"
                                    value={
                                        yesNo(
                                            answers
                                                .Rooms
                                                .Gym
                                        )
                                    }
                                />

                                <Info
                                    label="Theatre"
                                    value={
                                        yesNo(
                                            answers
                                                .Rooms
                                                .Theatre
                                        )
                                    }
                                />

                            </Grid>

                        </Section>


                        {/* =================================================
                            KITCHEN
                        ================================================= */}

                        <Section title="Kitchen">

                            <Grid
                                container
                                spacing={2}
                            >

                                <Info
                                    label="Type"
                                    value={
                                        answers
                                            .Kitchen
                                            .Type
                                    }
                                />

                                <Info
                                    label="Pantry"
                                    value={
                                        yesNo(
                                            answers
                                                .Kitchen
                                                .Pantry
                                        )
                                    }
                                />

                                <Info
                                    label="Scullery"
                                    value={
                                        yesNo(
                                            answers
                                                .Kitchen
                                                .Scullery
                                        )
                                    }
                                />

                                <Info
                                    label="Breakfast Counter"
                                    value={
                                        yesNo(
                                            answers
                                                .Kitchen
                                                .BreakfastCounter
                                        )
                                    }
                                />

                                <Info
                                    label="Island Kitchen"
                                    value={
                                        yesNo(
                                            answers
                                                .Kitchen
                                                .IslandKitchen
                                        )
                                    }
                                />

                            </Grid>

                        </Section>


                        {/* =================================================
                            GARAGE
                        ================================================= */}

                        <Section title="Garage">

                            <Grid
                                container
                                spacing={2}
                            >

                                <Info
                                    label="Garage Size"
                                    value={
                                        answers
                                            .Garage
                                            .Size
                                    }
                                />

                                <Info
                                    label="Door Type"
                                    value={
                                        answers
                                            .Garage
                                            .DoorType
                                    }
                                />

                                <Info
                                    label="Additional Parking"
                                    value={
                                        yesNo(
                                            answers
                                                .Garage
                                                .AdditionalParking
                                        )
                                    }
                                />

                            </Grid>

                        </Section>


                        {/* =================================================
                            OUTDOOR
                        ================================================= */}

                        <Section title="Outdoor Features">

                            <Grid
                                container
                                spacing={2}
                            >

                                <Info
                                    label="Swimming Pool"
                                    value={
                                        yesNo(
                                            answers
                                                .OutdoorFeatures
                                                .SwimmingPool
                                        )
                                    }
                                />

                                <Info
                                    label="Patio"
                                    value={
                                        yesNo(
                                            answers
                                                .OutdoorFeatures
                                                .Patio
                                        )
                                    }
                                />

                                <Info
                                    label="Braai Area"
                                    value={
                                        yesNo(
                                            answers
                                                .OutdoorFeatures
                                                .BraaiArea
                                        )
                                    }
                                />

                                <Info
                                    label="Garden"
                                    value={
                                        yesNo(
                                            answers
                                                .OutdoorFeatures
                                                .Garden
                                        )
                                    }
                                />

                                <Info
                                    label="Fire Pit"
                                    value={
                                        yesNo(
                                            answers
                                                .OutdoorFeatures
                                                .FirePit
                                        )
                                    }
                                />

                                <Info
                                    label="Balcony"
                                    value={
                                        yesNo(
                                            answers
                                                .OutdoorFeatures
                                                .Balcony
                                        )
                                    }
                                />

                                <Info
                                    label="Play Area"
                                    value={
                                        yesNo(
                                            answers
                                                .OutdoorFeatures
                                                .PlayArea
                                        )
                                    }
                                />

                            </Grid>

                        </Section>


                        {/* =================================================
                            SUSTAINABILITY
                        ================================================= */}

                        <Section title="Sustainability">

                            <Grid
                                container
                                spacing={2}
                            >

                                <Info
                                    label="Solar Panels"
                                    value={
                                        yesNo(
                                            answers
                                                .Sustainability
                                                .SolarPanels
                                        )
                                    }
                                />

                                <Info
                                    label="Backup Battery"
                                    value={
                                        yesNo(
                                            answers
                                                .Sustainability
                                                .BackupBattery
                                        )
                                    }
                                />

                                <Info
                                    label="Rainwater Harvesting"
                                    value={
                                        yesNo(
                                            answers
                                                .Sustainability
                                                .RainwaterHarvesting
                                        )
                                    }
                                />

                                <Info
                                    label="Gas Stove"
                                    value={
                                        yesNo(
                                            answers
                                                .Sustainability
                                                .GasStove
                                        )
                                    }
                                />

                                <Info
                                    label="Energy Efficient Windows"
                                    value={
                                        yesNo(
                                            answers
                                                .Sustainability
                                                .EnergyEfficientWindows
                                        )
                                    }
                                />

                            </Grid>

                        </Section>


                        {/* =================================================
                            SECURITY
                        ================================================= */}

                        <Section title="Security">

                            <Grid
                                container
                                spacing={2}
                            >

                                <Info
                                    label="Alarm"
                                    value={
                                        yesNo(
                                            answers
                                                .Security
                                                .Alarm
                                        )
                                    }
                                />

                                <Info
                                    label="CCTV"
                                    value={
                                        yesNo(
                                            answers
                                                .Security
                                                .CCTV
                                        )
                                    }
                                />

                                <Info
                                    label="Electric Fence"
                                    value={
                                        yesNo(
                                            answers
                                                .Security
                                                .ElectricFence
                                        )
                                    }
                                />

                                <Info
                                    label="Smart Locks"
                                    value={
                                        yesNo(
                                            answers
                                                .Security
                                                .SmartLocks
                                        )
                                    }
                                />

                                <Info
                                    label="Security Gates"
                                    value={
                                        yesNo(
                                            answers
                                                .Security
                                                .SecurityGates
                                        )
                                    }
                                />

                            </Grid>

                        </Section>


                        {/* =================================================
                            INTERIOR
                        ================================================= */}

                        <Section title="Interior">

                            <Grid
                                container
                                spacing={2}
                            >

                                <Info
                                    label="Flooring"
                                    value={
                                        answers
                                            .Interior
                                            .Flooring
                                    }
                                />

                                <Info
                                    label="Ceiling Style"
                                    value={
                                        answers
                                            .Interior
                                            .CeilingStyle
                                    }
                                />

                                <Info
                                    label="Wall Finish"
                                    value={
                                        answers
                                            .Interior
                                            .WallFinish
                                    }
                                />

                            </Grid>

                        </Section>


                        {/* =================================================
                            SMART HOME
                        ================================================= */}

                        <Section title="Smart Home">

                            <Grid
                                container
                                spacing={2}
                            >

                                <Info
                                    label="Smart Lighting"
                                    value={
                                        yesNo(
                                            answers
                                                .SmartHome
                                                .SmartLighting
                                        )
                                    }
                                />

                                <Info
                                    label="Voice Control"
                                    value={
                                        yesNo(
                                            answers
                                                .SmartHome
                                                .VoiceControl
                                        )
                                    }
                                />

                                <Info
                                    label="Smart Security"
                                    value={
                                        yesNo(
                                            answers
                                                .SmartHome
                                                .SmartSecurity
                                        )
                                    }
                                />

                                <Info
                                    label="Smart Curtains"
                                    value={
                                        yesNo(
                                            answers
                                                .SmartHome
                                                .SmartCurtains
                                        )
                                    }
                                />

                                <Info
                                    label="Smart Thermostat"
                                    value={
                                        yesNo(
                                            answers
                                                .SmartHome
                                                .SmartThermostat
                                        )
                                    }
                                />

                            </Grid>

                        </Section>


                        {/* =================================================
                            ADDITIONAL
                        ================================================= */}

                        <Section title="Additional Requirements">

                            <Typography
                                variant="body1"
                                sx={{
                                    whiteSpace: "pre-wrap"
                                }}
                            >
                                {
                                    answers
                                        .AdditionalRequirements
                                        .Description ||
                                    "No additional requirements."
                                }
                            </Typography>

                        </Section>


                        {/* =================================================
                            IMAGES
                        ================================================= */}

                        {Array.isArray(
                            answers
                                .AdditionalRequirements
                                .InspirationImages
                        ) &&
                            answers
                                .AdditionalRequirements
                                .InspirationImages
                                .length > 0 && (

                                <Section title="Inspiration Images">

                                    <Grid
                                        container
                                        spacing={2}
                                    >

                                        {answers
                                            .AdditionalRequirements
                                            .InspirationImages
                                            .map(
                                                (
                                                    image,
                                                    index
                                                ) => (

                                                    <Grid
                                                        item
                                                        xs={12}
                                                        sm={6}
                                                        md={4}
                                                        key={index}
                                                    >

                                                        <Box
                                                            component="img"
                                                            src={image}
                                                            alt={`Inspiration ${index + 1
                                                                }`}
                                                            onError={(event) => {
                                                                event.currentTarget.style.display =
                                                                    "none";
                                                            }}
                                                            sx={{
                                                                width: "100%",
                                                                height: 220,
                                                                objectFit: "cover",
                                                                borderRadius: 2,
                                                                border: "1px solid",
                                                                borderColor:
                                                                    "divider"
                                                            }}
                                                        />

                                                    </Grid>

                                                )
                                            )}

                                    </Grid>

                                </Section>

                            )}

                    </Stack>
                )}


                {!loading && !data && !error && (
                    <Alert severity="info">
                        No application data available.
                    </Alert>
                )}

            </DialogContent>


            {/* =================================================
                ACTIONS
            ================================================= */}

            <DialogActions
                sx={{
                    p: 2,
                    gap: 1,
                    flexWrap: "wrap"
                }}
            >

                <Button
                    onClick={onClose}
                    startIcon={
                        <CloseIcon />
                    }
                >
                    Close
                </Button>


                {data && (
                    <Button
                        variant="outlined"
                        startIcon={
                            <PictureAsPdfIcon />
                        }
                        onClick={
                            handleExportPDF
                        }
                        disabled={
                            loading ||
                            reviewing
                        }
                    >
                        Export PDF
                    </Button>
                )}


                {data?.Status === "Submitted" && (
                    <Button
                        variant="contained"
                        color="warning"
                        onClick={
                            handleReview
                        }
                        disabled={
                            reviewing
                        }
                    >

                        {reviewing ? (
                            <>
                                <CircularProgress
                                    size={18}
                                    color="inherit"
                                    sx={{ mr: 1 }}
                                />

                                Updating...
                            </>
                        ) : (
                            "Start Review"
                        )}

                    </Button>
                )}


                {data?.Status === "Under Review" && (
                    <>
                        <Button
                            variant="outlined"
                            color="error"
                            startIcon={
                                <CancelIcon />
                            }
                            onClick={
                                handleReject
                            }
                            disabled={
                                reviewing
                            }
                        >
                            Reject
                        </Button>


                        <Button
                            variant="contained"
                            color="success"
                            startIcon={
                                <CheckCircleIcon />
                            }
                            onClick={
                                handleApprove
                            }
                            disabled={
                                reviewing
                            }
                        >
                            Approve
                        </Button>
                    </>
                )}

            </DialogActions>

        </Dialog>
    );
}


/* ============================================================
   SECTION
============================================================ */

function Section({
    title,
    children
}) {
    return (
        <Paper
            elevation={0}
            sx={{
                p: {
                    xs: 2,
                    sm: 3
                },
                borderRadius: 3,
                border: "1px solid",
                borderColor: "divider"
            }}
        >

            <Typography
                variant="h6"
                fontWeight={700}
                mb={2}
            >
                {title}
            </Typography>

            <Divider sx={{ mb: 2 }} />

            {children}

        </Paper>
    );
}


/* ============================================================
   INFORMATION
============================================================ */

function Info({
    label,
    value
}) {
    return (
        <Grid
            item
            xs={12}
            sm={6}
            md={4}
        >

            <Typography
                variant="caption"
                color="text.secondary"
                display="block"
                sx={{
                    mb: 0.25
                }}
            >
                {label}
            </Typography>

            <Typography
                variant="body1"
                fontWeight={600}
                sx={{
                    wordBreak: "break-word"
                }}
            >
                {
                    value !== undefined &&
                        value !== null &&
                        value !== ""
                        ? String(value)
                        : "Not specified"
                }
            </Typography>

        </Grid>
    );
}
