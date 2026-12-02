import { useCallback, useEffect, useMemo, useState } from "react";

import {
    Alert,
    Box,
    Button,
    Chip,
    CircularProgress,
    Divider,
    IconButton,
    MenuItem,
    Paper,
    Stack,
    TextField,
    Typography
} from "@mui/material";

import { DataGrid } from "@mui/x-data-grid";

import VisibilityIcon from "@mui/icons-material/Visibility";
import RefreshIcon from "@mui/icons-material/Refresh";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlined";
import ScheduleIcon from "@mui/icons-material/Schedule";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";

import * as QuestionnaireApi
    from "../../Services/QuestionaireAPI";

import ViewApplicationDialog
    from "./applications/ViewApplicationDialog";


/* ============================================================
   NORMALIZE APPLICATION
============================================================ */

const normalizeApplication = (application) => {

    if (!application) {
        return null;
    }

    const source =
        application.Answers || {};


    const getValue = (
        section,
        field
    ) => {

        const nestedValue =
            source?.[section]?.[field];


        if (
            nestedValue !== undefined &&
            nestedValue !== null &&
            nestedValue !== ""
        ) {
            return nestedValue;
        }


        return source?.[
            `${section}.${field}`
        ];

    };


    return {

        ...application,


        PersonalInformation: {

            ...(application.PersonalInformation || {}),

            FullName:
                application.PersonalInformation?.FullName ??
                getValue(
                    "PersonalInformation",
                    "FullName"
                ),

            Email:
                application.PersonalInformation?.Email ??
                getValue(
                    "PersonalInformation",
                    "Email"
                ),

            PhoneNumber:
                application.PersonalInformation?.PhoneNumber ??
                getValue(
                    "PersonalInformation",
                    "PhoneNumber"
                )

        },


        PropertyInformation: {

            ...(application.PropertyInformation || {}),

            Province:
                application.PropertyInformation?.Province ??
                getValue(
                    "PropertyInformation",
                    "Province"
                ),

            City:
                application.PropertyInformation?.City ??
                getValue(
                    "PropertyInformation",
                    "City"
                ),

            Suburb:
                application.PropertyInformation?.Suburb ??
                getValue(
                    "PropertyInformation",
                    "Suburb"
                ),

            OwnsLand:
                application.PropertyInformation?.OwnsLand ??
                getValue(
                    "PropertyInformation",
                    "OwnsLand"
                ),

            PlotWidth:
                application.PropertyInformation?.PlotWidth ??
                getValue(
                    "PropertyInformation",
                    "PlotWidth"
                ),

            PlotLength:
                application.PropertyInformation?.PlotLength ??
                getValue(
                    "PropertyInformation",
                    "PlotLength"
                ),

            PlotShape:
                application.PropertyInformation?.PlotShape ??
                getValue(
                    "PropertyInformation",
                    "PlotShape"
                ),

            LandSlope:
                application.PropertyInformation?.LandSlope ??
                getValue(
                    "PropertyInformation",
                    "LandSlope"
                )

        },


        HouseInformation: {

            ...(application.HouseInformation || {}),

            HouseType:
                application.HouseInformation?.HouseType ??
                getValue(
                    "HouseInformation",
                    "HouseType"
                ),

            ArchitecturalStyle:
                application.HouseInformation?.ArchitecturalStyle ??
                getValue(
                    "HouseInformation",
                    "ArchitecturalStyle"
                ),

            Floors:
                application.HouseInformation?.Floors ??
                getValue(
                    "HouseInformation",
                    "Floors"
                ),

            Budget:
                application.HouseInformation?.Budget ??
                getValue(
                    "HouseInformation",
                    "Budget"
                ),

            FutureExpansion:
                application.HouseInformation?.FutureExpansion ??
                getValue(
                    "HouseInformation",
                    "FutureExpansion"
                )

        },


        FamilyInformation: {

            ...(application.FamilyInformation || {}),

            Adults:
                application.FamilyInformation?.Adults ??
                getValue(
                    "FamilyInformation",
                    "Adults"
                ),

            Children:
                application.FamilyInformation?.Children ??
                getValue(
                    "FamilyInformation",
                    "Children"
                ),

            Pets:
                application.FamilyInformation?.Pets ??
                getValue(
                    "FamilyInformation",
                    "Pets"
                )

        },


        Rooms: {

            ...(application.Rooms || {}),

            Bedrooms:
                application.Rooms?.Bedrooms ??
                getValue(
                    "Rooms",
                    "Bedrooms"
                ),

            Bathrooms:
                application.Rooms?.Bathrooms ??
                getValue(
                    "Rooms",
                    "Bathrooms"
                ),

            EnsuiteBathrooms:
                application.Rooms?.EnsuiteBathrooms ??
                getValue(
                    "Rooms",
                    "EnsuiteBathrooms"
                ),

            LivingRooms:
                application.Rooms?.LivingRooms ??
                getValue(
                    "Rooms",
                    "LivingRooms"
                ),

            DiningRooms:
                application.Rooms?.DiningRooms ??
                getValue(
                    "Rooms",
                    "DiningRooms"
                ),

            GuestToilet:
                application.Rooms?.GuestToilet ??
                getValue(
                    "Rooms",
                    "GuestToilet"
                )

        },


        Kitchen: {

            ...(application.Kitchen || {}),

            Type:
                application.Kitchen?.Type ??
                getValue(
                    "Kitchen",
                    "Type"
                ),

            Pantry:
                application.Kitchen?.Pantry ??
                getValue(
                    "Kitchen",
                    "Pantry"
                ),

            Scullery:
                application.Kitchen?.Scullery ??
                getValue(
                    "Kitchen",
                    "Scullery"
                ),

            BreakfastCounter:
                application.Kitchen?.BreakfastCounter ??
                getValue(
                    "Kitchen",
                    "BreakfastCounter"
                ),

            IslandKitchen:
                application.Kitchen?.IslandKitchen ??
                getValue(
                    "Kitchen",
                    "IslandKitchen"
                )

        },


        Garage: {

            ...(application.Garage || {}),

            Size:
                application.Garage?.Size ??
                getValue(
                    "Garage",
                    "Size"
                ),

            DoorType:
                application.Garage?.DoorType ??
                getValue(
                    "Garage",
                    "DoorType"
                ),

            AdditionalParking:
                application.Garage?.AdditionalParking ??
                getValue(
                    "Garage",
                    "AdditionalParking"
                )

        },


        OutdoorFeatures: {

            ...(application.OutdoorFeatures || {}),

            SwimmingPool:
                application.OutdoorFeatures?.SwimmingPool ??
                getValue(
                    "OutdoorFeatures",
                    "SwimmingPool"
                ),

            Patio:
                application.OutdoorFeatures?.Patio ??
                getValue(
                    "OutdoorFeatures",
                    "Patio"
                ),

            BraaiArea:
                application.OutdoorFeatures?.BraaiArea ??
                getValue(
                    "OutdoorFeatures",
                    "BraaiArea"
                ),

            Garden:
                application.OutdoorFeatures?.Garden ??
                getValue(
                    "OutdoorFeatures",
                    "Garden"
                ),

            Balcony:
                application.OutdoorFeatures?.Balcony ??
                getValue(
                    "OutdoorFeatures",
                    "Balcony"
                )

        },


        Sustainability: {

            ...(application.Sustainability || {}),

            SolarPanels:
                application.Sustainability?.SolarPanels ??
                getValue(
                    "Sustainability",
                    "SolarPanels"
                ),

            BackupBattery:
                application.Sustainability?.BackupBattery ??
                getValue(
                    "Sustainability",
                    "BackupBattery"
                ),

            RainwaterHarvesting:
                application.Sustainability?.RainwaterHarvesting ??
                getValue(
                    "Sustainability",
                    "RainwaterHarvesting"
                ),

            GasStove:
                application.Sustainability?.GasStove ??
                getValue(
                    "Sustainability",
                    "GasStove"
                )

        },


        Security: {

            ...(application.Security || {}),

            Alarm:
                application.Security?.Alarm ??
                getValue(
                    "Security",
                    "Alarm"
                ),

            CCTV:
                application.Security?.CCTV ??
                getValue(
                    "Security",
                    "CCTV"
                ),

            ElectricFence:
                application.Security?.ElectricFence ??
                getValue(
                    "Security",
                    "ElectricFence"
                )

        },


        Interior: {

            ...(application.Interior || {}),

            Flooring:
                application.Interior?.Flooring ??
                getValue(
                    "Interior",
                    "Flooring"
                ),

            CeilingStyle:
                application.Interior?.CeilingStyle ??
                getValue(
                    "Interior",
                    "CeilingStyle"
                ),

            WallFinish:
                application.Interior?.WallFinish ??
                getValue(
                    "Interior",
                    "WallFinish"
                )

        },


        SmartHome: {

            ...(application.SmartHome || {}),

            SmartLighting:
                application.SmartHome?.SmartLighting ??
                getValue(
                    "SmartHome",
                    "SmartLighting"
                ),

            VoiceControl:
                application.SmartHome?.VoiceControl ??
                getValue(
                    "SmartHome",
                    "VoiceControl"
                ),

            SmartSecurity:
                application.SmartHome?.SmartSecurity ??
                getValue(
                    "SmartHome",
                    "SmartSecurity"
                ),

            SmartThermostat:
                application.SmartHome?.SmartThermostat ??
                getValue(
                    "SmartHome",
                    "SmartThermostat"
                )

        }

    };

};


/* ============================================================
   FORMAT BUDGET
============================================================ */

const formatBudget = (value) => {

    if (
        value === undefined ||
        value === null ||
        value === ""
    ) {
        return "—";
    }


    const numericValue =
        Number(value);


    if (
        Number.isNaN(
            numericValue
        )
    ) {
        return String(value);
    }


    return `R ${numericValue.toLocaleString()}`;

};


/* ============================================================
   FORMAT DATE
============================================================ */

const formatDate = (value) => {

    if (!value) {
        return "—";
    }


    const date =
        new Date(value);


    if (
        Number.isNaN(
            date.getTime()
        )
    ) {
        return "—";
    }


    return date.toLocaleDateString(
        "en-ZA",
        {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }
    );

};


/* ============================================================
   PAYMENT STATUS
============================================================ */

const getPaymentStatus = (
    application
) => {

    return (
        application?.PaymentStatus ||
        "UNKNOWN"
    );

};


/* ============================================================
   APPLICATION STATUS
============================================================ */

const getApplicationStatus = (
    application
) => {

    return (
        application?.Status ||
        "UNKNOWN"
    );

};


/* ============================================================
   APPLICATIONS PAGE
============================================================ */

export default function Applications() {

    const [
        applications,
        setApplications
    ] = useState([]);


    const [
        loading,
        setLoading
    ] = useState(false);


    const [
        search,
        setSearch
    ] = useState("");


    const [
        searchQuery,
        setSearchQuery
    ] = useState("");


    const [
        status,
        setStatus
    ] = useState("All");


    const [
        paymentStatus,
        setPaymentStatus
    ] = useState("All");


    const [
        page,
        setPage
    ] = useState(0);


    const [
        pageSize,
        setPageSize
    ] = useState(10);


    const [
        total,
        setTotal
    ] = useState(0);


    const [
        selectedApplication,
        setSelectedApplication
    ] = useState(null);


    const [
        openViewDialog,
        setOpenViewDialog
    ] = useState(false);


    const [
        error,
        setError
    ] = useState("");


    /* ========================================================
       LOAD APPLICATIONS
    ======================================================== */

    const loadApplications =
        useCallback(
            async () => {

                try {

                    setLoading(true);
                    setError("");


                    const params = {

                        page:
                            page + 1,

                        limit:
                            pageSize,

                        search:
                            searchQuery,

                        status:
                            status === "All"
                                ? ""
                                : status,

                        paymentStatus:
                            paymentStatus === "All"
                                ? ""
                                : paymentStatus

                    };


                    const response =
                        await QuestionnaireApi
                            .GetApplicationsRequiringAction(
                                params
                            );


                    if (!response) {

                        setApplications([]);
                        setTotal(0);

                        setError(
                            "No response was received from the applications API."
                        );

                        return;

                    }


                    if (
                        response.success === false
                    ) {

                        setApplications([]);
                        setTotal(0);

                        setError(
                            response.message ||
                            "Failed to load applications."
                        );

                        return;

                    }


                    const applicationData =
                        Array.isArray(
                            response.data
                        )
                            ? response.data
                            : [];


                    const normalizedApplications =
                        applicationData
                            .map(
                                normalizeApplication
                            )
                            .filter(Boolean);


                    setApplications(
                        normalizedApplications
                    );


                    setTotal(
                        Number(
                            response.total
                        ) || 0
                    );


                } catch (error) {

                    console.error(
                        "Failed to load applications:",
                        error
                    );


                    setApplications([]);
                    setTotal(0);


                    setError(
                        error?.response?.data?.message ||
                        error?.message ||
                        "Failed to load applications."
                    );


                } finally {

                    setLoading(false);

                }

            },
            [
                page,
                pageSize,
                searchQuery,
                status,
                paymentStatus
            ]
        );


    /* ========================================================
       LOAD
    ======================================================== */

    useEffect(() => {

        loadApplications();

    }, [
        loadApplications
    ]);


    /* ========================================================
       SEARCH
    ======================================================== */

    const handleSearchSubmit =
        () => {

            setPage(0);

            setSearchQuery(
                search.trim()
            );

        };


    /* ========================================================
       REFRESH
    ======================================================== */

    const handleRefresh =
        () => {

            loadApplications();

        };


    /* ========================================================
       VIEW
    ======================================================== */

    const handleView =
        (application) => {

            setSelectedApplication(
                application
            );

            setOpenViewDialog(
                true
            );

        };


    /* ========================================================
       CLOSE
    ======================================================== */

    const handleCloseView =
        () => {

            setOpenViewDialog(
                false
            );

            setSelectedApplication(
                null
            );

        };


    /* ========================================================
       EXPORT PDF
    ======================================================== */

    const handleExportPDF =
        async (
            application
        ) => {

            try {

                const id =
                    application?._id;


                if (!id) {

                    setError(
                        "Application ID is missing."
                    );

                    return;

                }


                const blob =
                    await QuestionnaireApi
                        .ExportQuestionnairePDF(
                            id
                        );


                if (!(blob instanceof Blob)) {

                    throw new Error(
                        "The PDF export did not return a valid file."
                    );

                }


                const url =
                    window.URL
                        .createObjectURL(
                            blob
                        );


                const link =
                    document.createElement(
                        "a"
                    );


                link.href = url;

                link.download =
                    `Questionnaire-${id}.pdf`;


                document.body.appendChild(
                    link
                );

                link.click();

                document.body.removeChild(
                    link
                );


                window.URL.revokeObjectURL(
                    url
                );


            } catch (error) {

                console.error(
                    "PDF export failed:",
                    error
                );


                setError(
                    error?.response?.data?.message ||
                    error?.message ||
                    "Failed to export PDF."
                );

            }

        };


    /* ========================================================
       UPDATED APPLICATION
    ======================================================== */

    const handleApplicationUpdated =
        (
            updatedApplication
        ) => {

            if (
                !updatedApplication?._id
            ) {
                return;
            }


            const normalized =
                normalizeApplication(
                    updatedApplication
                );


            setApplications(
                previous =>
                    previous.map(
                        application =>
                            application._id ===
                            normalized._id
                                ? normalized
                                : application
                    )
            );


            setSelectedApplication(
                normalized
            );

        };


    /* ========================================================
       SUMMARY
    ======================================================== */

    const summary = useMemo(
        () => {

            const submitted =
                applications.filter(
                    app =>
                        getApplicationStatus(
                            app
                        ) === "Submitted"
                ).length;


            const paid =
                applications.filter(
                    app =>
                        getPaymentStatus(
                            app
                        ) === "SUCCEEDED"
                ).length;


            const processing =
                applications.filter(
                    app =>
                        getPaymentStatus(
                            app
                        ) === "PROCESSING"
                ).length;


            const failed =
                applications.filter(
                    app =>
                        getPaymentStatus(
                            app
                        ) === "FAILED"
                ).length;


            return {
                submitted,
                paid,
                processing,
                failed
            };

        },
        [applications]
    );


    /* ========================================================
       COLUMNS
    ======================================================== */

    const columns =
        useMemo(
            () => [

                {
                    field: "customer",

                    headerName:
                        "Customer",

                    flex: 1.3,

                    minWidth: 200,

                    sortable: false,

                    valueGetter:
                        (
                            value,
                            row
                        ) => {

                            const fullName =
                                row
                                    ?.PersonalInformation
                                    ?.FullName;


                            const userName =
                                `${row?.UserId?.FirstName || ""} ${
                                    row?.UserId?.LastName || ""
                                }`.trim();


                            return (
                                fullName ||
                                userName ||
                                row
                                    ?.PersonalInformation
                                    ?.Email ||
                                "Unknown"
                            );

                        }

                },


                {
                    field: "email",

                    headerName:
                        "Email",

                    flex: 1.2,

                    minWidth: 220,

                    sortable: false,

                    valueGetter:
                        (
                            value,
                            row
                        ) => {

                            return (
                                row
                                    ?.PersonalInformation
                                    ?.Email ||
                                row
                                    ?.UserId
                                    ?.Email ||
                                "—"
                            );

                        }

                },


                {
                    field: "location",

                    headerName:
                        "Location",

                    flex: 1,

                    minWidth: 160,

                    sortable: false,

                    valueGetter:
                        (
                            value,
                            row
                        ) => {

                            const location =
                                [

                                    row
                                        ?.PropertyInformation
                                        ?.City,

                                    row
                                        ?.PropertyInformation
                                        ?.Suburb

                                ]
                                    .filter(Boolean)
                                    .join(", ");


                            return (
                                location ||
                                "—"
                            );

                        }

                },


                {
                    field: "houseType",

                    headerName:
                        "House Type",

                    flex: 1,

                    minWidth: 150,

                    sortable: false,

                    valueGetter:
                        (
                            value,
                            row
                        ) => {

                            return (
                                row
                                    ?.HouseInformation
                                    ?.HouseType ||
                                "—"
                            );

                        }

                },


                {
                    field: "budget",

                    headerName:
                        "Budget",

                    width: 140,

                    sortable: false,

                    valueGetter:
                        (
                            value,
                            row
                        ) => {

                            return (
                                row
                                    ?.HouseInformation
                                    ?.Budget ??
                                null
                            );

                        },

                    renderCell:
                        params =>
                            formatBudget(
                                params.value
                            )

                },


                /* ==========================================
                   PAYMENT STATUS
                ========================================== */

                {
                    field:
                        "PaymentStatus",

                    headerName:
                        "Payment",

                    width: 150,

                    sortable: false,

                    renderCell:
                        ({
                            row
                        }) => {

                            const payment =
                                getPaymentStatus(
                                    row
                                );


                            if (
                                payment ===
                                "SUCCEEDED"
                            ) {

                                return (

                                    <Stack
                                        direction="row"
                                        spacing={0.8}
                                        alignItems="center"
                                    >

                                        <CheckCircleOutlineIcon
                                            sx={{
                                                fontSize: 18,
                                                color:
                                                    "#263238"
                                            }}
                                        />

                                        <Typography
                                            variant="body2"
                                            fontWeight={600}
                                            color="#263238"
                                        >
                                            Paid
                                        </Typography>

                                    </Stack>

                                );

                            }


                            if (
                                payment ===
                                "PROCESSING"
                            ) {

                                return (

                                    <Stack
                                        direction="row"
                                        spacing={0.8}
                                        alignItems="center"
                                    >

                                        <ScheduleIcon
                                            sx={{
                                                fontSize: 18,
                                                color:
                                                    "#607d8b"
                                            }}
                                        />

                                        <Typography
                                            variant="body2"
                                            fontWeight={600}
                                            color="#607d8b"
                                        >
                                            Processing
                                        </Typography>

                                    </Stack>

                                );

                            }


                            if (
                                payment ===
                                "FAILED"
                            ) {

                                return (

                                    <Typography
                                        variant="body2"
                                        fontWeight={600}
                                        color="#455a64"
                                    >
                                        Failed
                                    </Typography>

                                );

                            }


                            return (

                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                >
                                    Not Paid
                                </Typography>

                            );

                        }

                },


                /* ==========================================
                   APPLICATION STATUS
                ========================================== */

                {
                    field:
                        "Status",

                    headerName:
                        "Application",

                    width: 150,

                    sortable: false,

                    renderCell:
                        ({
                            value,
                            row
                        }) => {

                            const paid =
                                getPaymentStatus(
                                    row
                                ) ===
                                "SUCCEEDED";


                            return (

                                <Typography
                                    variant="body2"
                                    fontWeight={600}
                                    color={
                                        paid
                                            ? "#102a43"
                                            : "text.secondary"
                                    }
                                >
                                    {paid
                                        ? "Ready for Review"
                                        : value || "Submitted"}
                                </Typography>

                            );

                        }

                },


                {
                    field:
                        "createdAt",

                    headerName:
                        "Submitted",

                    width: 130,

                    sortable: false,

                    valueGetter:
                        (
                            value,
                            row
                        ) => {

                            return formatDate(
                                row?.SubmittedAt ||
                                row?.createdAt
                            );

                        }

                },


                {
                    field:
                        "actions",

                    headerName:
                        "Actions",

                    width: 130,

                    sortable: false,

                    filterable: false,

                    renderCell:
                        ({
                            row
                        }) => (

                            <Stack
                                direction="row"
                                spacing={0.5}
                            >

                                <IconButton
                                    size="small"
                                    title="View Application"
                                    onClick={() =>
                                        handleView(
                                            row
                                        )
                                    }
                                >

                                    <VisibilityIcon
                                        fontSize="small"
                                    />

                                </IconButton>


                                <IconButton
                                    size="small"
                                    title="Export PDF"
                                    onClick={() =>
                                        handleExportPDF(
                                            row
                                        )
                                    }
                                >

                                    <PictureAsPdfIcon
                                        fontSize="small"
                                    />

                                </IconButton>

                            </Stack>

                        )

                }

            ],
            []
        );


    /* ========================================================
       RENDER
    ======================================================== */

    return (

        <Box
            sx={{
                width: "100%",
                color: "#102a43"
            }}
        >

            {/* =================================================
                HEADER
            ================================================= */}

            <Box
                sx={{
                    mb: 4
                }}
            >

                <Typography
                    variant="h4"
                    fontWeight={700}
                    sx={{
                        color: "#102a43",
                        letterSpacing: "-0.5px"
                    }}
                >
                    Applications
                </Typography>


                <Typography
                    sx={{
                        mt: 0.7,
                        color: "#607d8b"
                    }}
                >
                    Review submitted house plan applications
                    and verify application payments.
                </Typography>

            </Box>


            {/* =================================================
                SUMMARY
            ================================================= */}

            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "1fr",
                        sm: "repeat(2, 1fr)",
                        lg: "repeat(4, 1fr)"
                    },
                    gap: 2,
                    mb: 3
                }}
            >

                {/* TOTAL */}

                <Paper
                    elevation={0}
                    sx={{
                        p: 2.5,
                        border:
                            "1px solid #e2e8f0",
                        borderRadius: 2,
                        backgroundColor:
                            "#ffffff"
                    }}
                >

                    <Stack
                        direction="row"
                        spacing={2}
                        alignItems="center"
                    >

                        <Box
                            sx={{
                                width: 42,
                                height: 42,
                                borderRadius: 1.5,
                                backgroundColor:
                                    "#f1f5f9",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center"
                            }}
                        >

                            <DescriptionOutlinedIcon
                                sx={{
                                    color:
                                        "#334e68"
                                }}
                            />

                        </Box>


                        <Box>

                            <Typography
                                variant="body2"
                                color="text.secondary"
                            >
                                Applications
                            </Typography>

                            <Typography
                                variant="h5"
                                fontWeight={700}
                            >
                                {total}
                            </Typography>

                        </Box>

                    </Stack>

                </Paper>


                {/* PAID */}

                <Paper
                    elevation={0}
                    sx={{
                        p: 2.5,
                        border:
                            "1px solid #e2e8f0",
                        borderRadius: 2,
                        backgroundColor:
                            "#ffffff"
                    }}
                >

                    <Stack
                        direction="row"
                        spacing={2}
                        alignItems="center"
                    >

                        <Box
                            sx={{
                                width: 42,
                                height: 42,
                                borderRadius: 1.5,
                                backgroundColor:
                                    "#f1f5f9",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center"
                            }}
                        >

                            <CheckCircleOutlineIcon
                                sx={{
                                    color:
                                        "#263238"
                                }}
                            />

                        </Box>


                        <Box>

                            <Typography
                                variant="body2"
                                color="text.secondary"
                            >
                                Paid
                            </Typography>

                            <Typography
                                variant="h5"
                                fontWeight={700}
                            >
                                {summary.paid}
                            </Typography>

                        </Box>

                    </Stack>

                </Paper>


                {/* PROCESSING */}

                <Paper
                    elevation={0}
                    sx={{
                        p: 2.5,
                        border:
                            "1px solid #e2e8f0",
                        borderRadius: 2,
                        backgroundColor:
                            "#ffffff"
                    }}
                >

                    <Stack
                        direction="row"
                        spacing={2}
                        alignItems="center"
                    >

                        <Box
                            sx={{
                                width: 42,
                                height: 42,
                                borderRadius: 1.5,
                                backgroundColor:
                                    "#f1f5f9",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center"
                            }}
                        >

                            <ScheduleIcon
                                sx={{
                                    color:
                                        "#607d8b"
                                }}
                            />

                        </Box>


                        <Box>

                            <Typography
                                variant="body2"
                                color="text.secondary"
                            >
                                Awaiting Payment
                            </Typography>

                            <Typography
                                variant="h5"
                                fontWeight={700}
                            >
                                {summary.processing}
                            </Typography>

                        </Box>

                    </Stack>

                </Paper>


                {/* FAILED */}

                <Paper
                    elevation={0}
                    sx={{
                        p: 2.5,
                        border:
                            "1px solid #e2e8f0",
                        borderRadius: 2,
                        backgroundColor:
                            "#ffffff"
                    }}
                >

                    <Stack
                        direction="row"
                        spacing={2}
                        alignItems="center"
                    >

                        <Box
                            sx={{
                                width: 42,
                                height: 42,
                                borderRadius: 1.5,
                                backgroundColor:
                                    "#f1f5f9",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center"
                            }}
                        >

                            <Typography
                                fontWeight={700}
                                sx={{
                                    color:
                                        "#455a64"
                                }}
                            >
                                !
                            </Typography>

                        </Box>


                        <Box>

                            <Typography
                                variant="body2"
                                color="text.secondary"
                            >
                                Failed
                            </Typography>

                            <Typography
                                variant="h5"
                                fontWeight={700}
                            >
                                {summary.failed}
                            </Typography>

                        </Box>

                    </Stack>

                </Paper>

            </Box>


            {/* =================================================
                FILTERS
            ================================================= */}

            <Paper
                elevation={0}
                sx={{
                    p: 2,
                    mb: 2,
                    border:
                        "1px solid #e2e8f0",
                    borderRadius: 2,
                    backgroundColor:
                        "#ffffff"
                }}
            >

                <Stack
                    direction={{
                        xs: "column",
                        md: "row"
                    }}
                    spacing={1.5}
                    alignItems={{
                        xs: "stretch",
                        md: "center"
                    }}
                >

                    <TextField
                        size="small"
                        label="Search"
                        placeholder="Name, email, city..."
                        value={search}
                        onChange={event =>
                            setSearch(
                                event.target.value
                            )
                        }
                        onKeyDown={event => {

                            if (
                                event.key ===
                                "Enter"
                            ) {

                                handleSearchSubmit();

                            }

                        }}
                        fullWidth
                    />


                    <Button
                        variant="contained"
                        onClick={
                            handleSearchSubmit
                        }
                        sx={{
                            minWidth: 100,
                            boxShadow: "none",
                            backgroundColor:
                                "#102a43",
                            "&:hover": {
                                backgroundColor:
                                    "#243b53",
                                boxShadow: "none"
                            }
                        }}
                    >
                        Search
                    </Button>


                    <TextField
                        select
                        size="small"
                        label="Payment"
                        value={
                            paymentStatus
                        }
                        onChange={event => {

                            setPaymentStatus(
                                event.target.value
                            );

                            setPage(0);

                        }}
                        sx={{
                            minWidth: 170
                        }}
                    >

                        <MenuItem value="All">
                            All Payments
                        </MenuItem>

                        <MenuItem value="SUCCEEDED">
                            Paid
                        </MenuItem>

                        <MenuItem value="PROCESSING">
                            Processing
                        </MenuItem>

                        <MenuItem value="FAILED">
                            Failed
                        </MenuItem>

                    </TextField>


                    <TextField
                        select
                        size="small"
                        label="Application"
                        value={status}
                        onChange={event => {

                            setStatus(
                                event.target.value
                            );

                            setPage(0);

                        }}
                        sx={{
                            minWidth: 170
                        }}
                    >

                        <MenuItem value="All">
                            All Applications
                        </MenuItem>

                        <MenuItem value="Submitted">
                            Submitted
                        </MenuItem>

                        <MenuItem value="Under Review">
                            Under Review
                        </MenuItem>

                        <MenuItem value="Approved">
                            Approved
                        </MenuItem>

                        <MenuItem value="Rejected">
                            Rejected
                        </MenuItem>

                    </TextField>


                    <Button
                        variant="outlined"
                        startIcon={
                            <RefreshIcon />
                        }
                        onClick={
                            handleRefresh
                        }
                        disabled={loading}
                        sx={{
                            minWidth: 110,
                            borderColor:
                                "#cbd5e1",
                            color:
                                "#334e68"
                        }}
                    >
                        Refresh
                    </Button>

                </Stack>

            </Paper>


            {/* =================================================
                INFORMATION
            ================================================= */}

            <Paper
                elevation={0}
                sx={{
                    mb: 2,
                    px: 2,
                    py: 1.5,
                    border:
                        "1px solid #e2e8f0",
                    borderRadius: 2,
                    backgroundColor:
                        "#f8fafc"
                }}
            >

                <Typography
                    variant="body2"
                    color="#52606d"
                >
                    <strong>Payment:</strong>{" "}
                    Paid applications are ready for
                    administrative review. Processing
                    applications are still awaiting
                    confirmed payment.
                </Typography>

            </Paper>


            {/* =================================================
                ERROR
            ================================================= */}

            {error && (

                <Alert
                    severity="error"
                    sx={{
                        mb: 2
                    }}
                    onClose={() =>
                        setError("")
                    }
                >
                    {error}
                </Alert>

            )}


            {/* =================================================
                DATA GRID
            ================================================= */}

            <Paper
                elevation={0}
                sx={{
                    border:
                        "1px solid #e2e8f0",
                    borderRadius: 2,
                    overflow: "hidden",
                    backgroundColor:
                        "#ffffff"
                }}
            >

                <DataGrid

                    rows={
                        applications
                    }

                    columns={
                        columns
                    }

                    getRowId={
                        row =>
                            row._id
                    }

                    loading={
                        loading
                    }

                    autoHeight

                    pagination

                    paginationMode="server"

                    rowCount={
                        total
                    }

                    paginationModel={{
                        page,
                        pageSize
                    }}

                    onPaginationModelChange={
                        model => {

                            setPage(
                                model.page
                            );

                            setPageSize(
                                model.pageSize
                            );

                        }
                    }

                    pageSizeOptions={[
                        5,
                        10,
                        25,
                        50
                    ]}

                    disableRowSelectionOnClick

                    disableColumnMenu

                    slots={{

                        loadingOverlay:
                            () => (

                                <Box
                                    sx={{
                                        display: "flex",
                                        justifyContent:
                                            "center",
                                        alignItems:
                                            "center",
                                        height: 200
                                    }}
                                >

                                    <CircularProgress />

                                </Box>

                            )

                    }}

                    sx={{

                        border: 0,

                        "& .MuiDataGrid-columnHeaders": {

                            backgroundColor:
                                "#f8fafc",

                            borderBottom:
                                "1px solid #e2e8f0",

                            color:
                                "#334e68",

                            fontWeight: 700

                        },

                        "& .MuiDataGrid-cell": {

                            borderBottom:
                                "1px solid #edf2f7",

                            color:
                                "#334e68"

                        },

                        "& .MuiDataGrid-row:hover": {

                            backgroundColor:
                                "#f8fafc"

                        },

                        "& .MuiDataGrid-footerContainer": {

                            borderTop:
                                "1px solid #e2e8f0"

                        }

                    }}

                />

            </Paper>


            {/* =================================================
                VIEW APPLICATION
            ================================================= */}

            <ViewApplicationDialog

                open={
                    openViewDialog
                }

                application={
                    selectedApplication
                }

                onClose={
                    handleCloseView
                }

                onUpdated={
                    handleApplicationUpdated
                }

            />

        </Box>

    );

}
