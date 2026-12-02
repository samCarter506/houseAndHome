import { useEffect, useMemo, useState } from "react";

import {
    Alert,
    Box,
    Button,
    Chip,
    CircularProgress,
    Divider,
    IconButton,
    Paper,
    Snackbar,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Tooltip,
    Typography
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import RefreshIcon from "@mui/icons-material/Refresh";
import SearchIcon from "@mui/icons-material/Search";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import ViewListOutlinedIcon from "@mui/icons-material/ViewListOutlined";
import QuizOutlinedIcon from "@mui/icons-material/QuizOutlined";

import InputBase from "@mui/material/InputBase";

import TemplateDialog
    from "../../Components/Admin/Questionnaire/TemplateDialog";

import SectionDialog
    from "../../Components/Admin/Questionnaire/SectionDialog";

import QuestionDialog
    from "../../Components/Admin/Questionnaire/QuestionDialog";

import * as QuestionnaireApi
    from "../../Services/QuestionaireAPI";


export default function Questionnaire() {

    // =========================================================
    // STATE
    // =========================================================

    const [templates, setTemplates] = useState([]);

    const [sections, setSections] = useState([]);

    const [questions, setQuestions] = useState([]);


    const [selectedTemplate, setSelectedTemplate] =
        useState(null);

    const [selectedSection, setSelectedSection] =
        useState(null);


    const [loadingTemplates, setLoadingTemplates] =
        useState(false);

    const [loadingSections, setLoadingSections] =
        useState(false);

    const [loadingQuestions, setLoadingQuestions] =
        useState(false);


    // =========================================================
    // TEMPLATE DIALOG
    // =========================================================

    const [openTemplateDialog, setOpenTemplateDialog] =
        useState(false);

    const [editingTemplate, setEditingTemplate] =
        useState(null);


    // =========================================================
    // SECTION DIALOG
    // =========================================================

    const [openSectionDialog, setOpenSectionDialog] =
        useState(false);

    const [selectedSectionData, setSelectedSectionData] =
        useState(null);


    // =========================================================
    // QUESTION DIALOG
    // =========================================================

    const [openQuestionDialog, setOpenQuestionDialog] =
        useState(false);

    const [selectedQuestionData, setSelectedQuestionData] =
        useState(null);


    // =========================================================
    // SEARCH
    // =========================================================

    const [templateSearch, setTemplateSearch] =
        useState("");

    const [sectionSearch, setSectionSearch] =
        useState("");

    const [sectionQuestion, setQuestionSearch] =
        useState("");


    // =========================================================
    // MESSAGES
    // =========================================================

    const [error, setError] =
        useState("");

    const [success, setSuccess] =
        useState("");


    // =========================================================
    // LOAD TEMPLATES
    // =========================================================

    const LoadTemplates = async () => {

        try {

            setLoadingTemplates(true);

            setError("");

            const response =
                await QuestionnaireApi.GetTemplates();

            setTemplates(
                response?.data || []
            );

        } catch (err) {

            console.error(
                "LoadTemplates:",
                err
            );

            setError(
                err?.response?.data?.message ||
                "Failed to load questionnaire templates."
            );

        } finally {

            setLoadingTemplates(false);

        }

    };


    // =========================================================
    // LOAD SECTIONS
    // =========================================================

    const LoadSections = async (templateId) => {

        if (!templateId) {

            setSections([]);

            return;

        }

        try {

            setLoadingSections(true);

            setError("");

            const response =
                await QuestionnaireApi.GetSections(
                    templateId
                );

            setSections(
                response?.data || []
            );

        } catch (err) {

            console.error(
                "LoadSections:",
                err
            );

            setSections([]);

            setError(
                err?.response?.data?.message ||
                "Failed to load questionnaire sections."
            );

        } finally {

            setLoadingSections(false);

        }

    };


    // =========================================================
    // LOAD QUESTIONS
    // =========================================================

    const LoadQuestions = async (sectionId) => {

        if (!sectionId) {

            setQuestions([]);

            return;

        }

        try {

            setLoadingQuestions(true);

            setError("");

            console.log(
                "Loading questions for SectionId:",
                sectionId
            );

            const response =
                await QuestionnaireApi.GetQuestions(
                    sectionId
                );

            console.log(
                "Questions response:",
                response
            );

            setQuestions(
                response?.data || []
            );

        } catch (err) {

            console.error(
                "LoadQuestions:",
                err
            );

            setQuestions([]);

            setError(
                err?.response?.data?.message ||
                "Failed to load questions."
            );

        } finally {

            setLoadingQuestions(false);

        }

    };


    // =========================================================
    // INITIAL LOAD
    // =========================================================

    useEffect(() => {

        LoadTemplates();

    }, []);


    // =========================================================
    // TEMPLATE CHANGED
    // =========================================================

    useEffect(() => {

        setSections([]);

        setQuestions([]);

        setSelectedSection(null);

        setQuestionSearch("");

        if (selectedTemplate) {

            LoadSections(
                selectedTemplate
            );

        }

    }, [selectedTemplate]);


    // =========================================================
    // SECTION CHANGED
    // =========================================================

    useEffect(() => {

        setQuestions([]);

        setQuestionSearch("");

        if (selectedSection) {

            LoadQuestions(
                selectedSection
            );

        }

    }, [selectedSection]);


    // =========================================================
    // FILTERED TEMPLATES
    // =========================================================

    const filteredTemplates = useMemo(() => {

        const search =
            templateSearch
                .trim()
                .toLowerCase();

        if (!search) {

            return templates;

        }

        return templates.filter(
            (template) => {

                const name =
                    template?.Name ||
                    template?.name ||
                    "";

                const description =
                    template?.Description ||
                    template?.description ||
                    "";

                return (
                    name
                        .toLowerCase()
                        .includes(search) ||
                    description
                        .toLowerCase()
                        .includes(search)
                );

            }
        );

    }, [
        templates,
        templateSearch
    ]);


    // =========================================================
    // FILTERED SECTIONS
    // =========================================================

    const filteredSections = useMemo(() => {

        const search =
            sectionSearch
                .trim()
                .toLowerCase();

        if (!search) {

            return sections;

        }

        return sections.filter(
            (section) => {

                const name =
                    section?.Name ||
                    section?.name ||
                    "";

                const description =
                    section?.Description ||
                    section?.description ||
                    "";

                return (
                    name
                        .toLowerCase()
                        .includes(search) ||
                    description
                        .toLowerCase()
                        .includes(search)
                );

            }
        );

    }, [
        sections,
        sectionSearch
    ]);


    // =========================================================
    // FILTERED QUESTIONS
    // =========================================================

    const filteredQuestions = useMemo(() => {

        const search =
            sectionQuestion
                .trim()
                .toLowerCase();

        if (!search) {

            return questions;

        }

        return questions.filter(
            (question) => {

                const text =
                    question?.Label ||
                    question?.QuestionText ||
                    question?.Text ||
                    question?.Question ||
                    "";

                const fieldName =
                    question?.FieldName ||
                    "";

                const type =
                    question?.Type ||
                    question?.QuestionType ||
                    "";

                return (
                    String(text)
                        .toLowerCase()
                        .includes(search) ||

                    String(fieldName)
                        .toLowerCase()
                        .includes(search) ||

                    String(type)
                        .toLowerCase()
                        .includes(search)
                );

            }
        );

    }, [
        questions,
        sectionQuestion
    ]);


    // =========================================================
    // SELECT TEMPLATE
    // =========================================================

    const HandleSelectTemplate = (template) => {

        const templateId =
            typeof template === "object"
                ? template?._id
                : template;

        setSelectedTemplate(
            templateId || null
        );

    };


    // =========================================================
    // SELECT SECTION
    // =========================================================

    const HandleSelectSection = (section) => {

        const sectionId =
            typeof section === "object"
                ? section?._id
                : section;

        console.log(
            "Selected Section ID:",
            sectionId
        );

        setSelectedSection(
            sectionId || null
        );

    };


    // =========================================================
    // ADD TEMPLATE
    // =========================================================

    const HandleAddTemplate = () => {

        setEditingTemplate(null);

        setOpenTemplateDialog(true);

    };


    // =========================================================
    // EDIT TEMPLATE
    // =========================================================

    const HandleEditTemplate = (template) => {

        setEditingTemplate(template);

        setOpenTemplateDialog(true);

    };


    // =========================================================
    // SAVE TEMPLATE
    // =========================================================

    const HandleSaveTemplate = async (template) => {

        try {

            setError("");

            if (editingTemplate) {

                await QuestionnaireApi.UpdateTemplate(
                    editingTemplate._id,
                    template
                );

                setSuccess(
                    "Questionnaire template updated successfully."
                );

            } else {

                await QuestionnaireApi.CreateTemplate(
                    template
                );

                setSuccess(
                    "Questionnaire template created successfully."
                );

            }

            setOpenTemplateDialog(false);

            setEditingTemplate(null);

            await LoadTemplates();

        } catch (err) {

            console.error(
                "HandleSaveTemplate:",
                err
            );

            setError(
                err?.response?.data?.message ||
                "Failed to save questionnaire template."
            );

        }

    };


    // =========================================================
    // DELETE TEMPLATE
    // =========================================================

    const HandleDeleteTemplate = async (template) => {

        if (!template?._id) {

            return;

        }

        const confirmed =
            window.confirm(
                `Delete "${template.Name || template.name}"?`
            );

        if (!confirmed) {

            return;

        }

        try {

            setError("");

            await QuestionnaireApi.DeleteTemplate(
                template._id
            );

            if (
                selectedTemplate ===
                template._id
            ) {

                setSelectedTemplate(null);

                setSelectedSection(null);

                setSections([]);

                setQuestions([]);

            }

            await LoadTemplates();

            setSuccess(
                "Questionnaire template deleted successfully."
            );

        } catch (err) {

            console.error(
                "HandleDeleteTemplate:",
                err
            );

            setError(
                err?.response?.data?.message ||
                "Failed to delete questionnaire template."
            );

        }

    };


    // =========================================================
    // ADD SECTION
    // =========================================================

    const HandleAddSection = () => {

        if (!selectedTemplate) {

            setError(
                "Please select a questionnaire template first."
            );

            return;

        }

        setSelectedSectionData(null);

        setOpenSectionDialog(true);

    };


    // =========================================================
    // EDIT SECTION
    // =========================================================

    const HandleEditSection = (section) => {

        setSelectedSectionData(section);

        setOpenSectionDialog(true);

    };


    // =========================================================
    // SAVE SECTION
    // =========================================================

    const HandleSaveSection = async (data) => {

        if (!selectedTemplate) {

            setError(
                "Please select a questionnaire template."
            );

            return;

        }

        try {

            setError("");

            const sectionData = {

                ...data,

                TemplateId:
                    selectedTemplate

            };

            console.log(
                "Section payload:",
                sectionData
            );

            if (selectedSectionData) {

                await QuestionnaireApi.UpdateSection(
                    selectedSectionData._id,
                    sectionData
                );

                setSuccess(
                    "Section updated successfully."
                );

            } else {

                await QuestionnaireApi.CreateSection(
                    sectionData
                );

                setSuccess(
                    "Section created successfully."
                );

            }

            setOpenSectionDialog(false);

            setSelectedSectionData(null);

            await LoadSections(
                selectedTemplate
            );

        } catch (err) {

            console.error(
                "HandleSaveSection:",
                err
            );

            setError(
                err?.response?.data?.message ||
                "Failed to save section."
            );

        }

    };


    // =========================================================
    // ADD QUESTION
    // =========================================================

    const HandleAddQuestion = () => {

        if (!selectedSection) {

            setError(
                "Please select a section first."
            );

            return;

        }

        console.log(
            "Opening question dialog for SectionId:",
            selectedSection
        );

        setSelectedQuestionData(null);

        setOpenQuestionDialog(true);

    };


    // =========================================================
    // EDIT QUESTION
    // =========================================================

    const HandleEditQuestion = (question) => {

        setSelectedQuestionData(question);

        setOpenQuestionDialog(true);

    };


    // =========================================================
    // SAVE QUESTION
    // =========================================================

    const HandleSaveQuestion = async (data) => {

        console.log(
            "Question data received from dialog:",
            data
        );

        console.log(
            "Selected Section ID:",
            selectedSection
        );

        if (!selectedSection) {

            setError(
                "Please select a section first."
            );

            return;

        }

        try {

            setError("");

            /*
             * IMPORTANT:
             *
             * A Question belongs to a Section.
             *
             * Therefore we send SectionId,
             * NOT TemplateId.
             */

            const questionData = {

                ...data,

                SectionId:
                    selectedSection

            };

            console.log(
                "Final question payload:",
                questionData
            );

            if (selectedQuestionData) {

                await QuestionnaireApi.UpdateQuestion(
                    selectedQuestionData._id,
                    questionData
                );

                setSuccess(
                    "Question updated successfully."
                );

            } else {

                await QuestionnaireApi.CreateQuestion(
                    questionData
                );

                setSuccess(
                    "Question created successfully."
                );

            }

            setOpenQuestionDialog(false);

            setSelectedQuestionData(null);

            await LoadQuestions(
                selectedSection
            );

        } catch (err) {

            console.error(
                "HandleSaveQuestion:",
                err
            );

            setError(
                err?.response?.data?.message ||
                "Failed to save question."
            );

        }

    };


    // =========================================================
    // DELETE QUESTION
    // =========================================================

    const HandleDeleteQuestion = async (question) => {

        if (!question?._id) {

            return;

        }

        const questionText =
            question?.Label ||
            question?.QuestionText ||
            question?.Text ||
            question?.Question ||
            "this question";

        const confirmed =
            window.confirm(
                `Delete "${questionText}"?`
            );

        if (!confirmed) {

            return;

        }

        try {

            setError("");

            await QuestionnaireApi.DeleteQuestion(
                question._id
            );

            await LoadQuestions(
                selectedSection
            );

            setSuccess(
                "Question deleted successfully."
            );

        } catch (err) {

            console.error(
                "HandleDeleteQuestion:",
                err
            );

            setError(
                err?.response?.data?.message ||
                "Failed to delete question."
            );

        }

    };


    // =========================================================
    // DELETE SECTION
    // =========================================================

    const HandleDeleteSection = async (section) => {

        if (!section?._id) {

            return;

        }

        const confirmed =
            window.confirm(
                `Delete "${section.Name || section.name}"?`
            );

        if (!confirmed) {

            return;

        }

        try {

            setError("");

            await QuestionnaireApi.DeleteSection(
                section._id
            );

            if (
                selectedSection ===
                section._id
            ) {

                setSelectedSection(null);

                setQuestions([]);

            }

            await LoadSections(
                selectedTemplate
            );

            setSuccess(
                "Section deleted successfully."
            );

        } catch (err) {

            console.error(
                "HandleDeleteSection:",
                err
            );

            setError(
                err?.response?.data?.message ||
                "Failed to delete section."
            );

        }

    };


    // =========================================================
    // REFRESH
    // =========================================================

    const HandleRefresh = async () => {

        try {

            setError("");

            await LoadTemplates();

            if (selectedTemplate) {

                await LoadSections(
                    selectedTemplate
                );

            }

            if (selectedSection) {

                await LoadQuestions(
                    selectedSection
                );

            }

            setSuccess(
                "Questionnaire builder refreshed."
            );

        } catch (err) {

            console.error(
                "HandleRefresh:",
                err
            );

        }

    };


    // =========================================================
    // CLOSE MESSAGES
    // =========================================================

    const HandleCloseError = () => {

        setError("");

    };


    const HandleCloseSuccess = () => {

        setSuccess("");

    };


    // =========================================================
    // SHARED STYLES
    // =========================================================

    const tableHeaderSx = {

        backgroundColor: "#F8FAFC",

        color: "#64748B",

        fontWeight: 700,

        fontSize: "0.75rem",

        textTransform: "uppercase",

        letterSpacing: "0.04em",

        borderBottom:
            "1px solid #E2E8F0"

    };


    const tableRowSx = {

        cursor: "pointer",

        transition:
            "background-color 0.15s ease",

        "&:hover": {

            backgroundColor:
                "#F8FAFC"

        }

    };


    // =========================================================
    // RENDER
    // =========================================================

    return (

        <Box
            sx={{
                width: "100%",
                pb: 5
            }}
        >

            {/* =================================================
                HEADER
            ================================================= */}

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
                sx={{
                    mb: 3
                }}
            >

                <Box>

                    <Typography
                        variant="h4"
                        fontWeight={800}
                        sx={{
                            color: "#0F172A",
                            letterSpacing: "-0.02em"
                        }}
                    >
                        Questionnaire Builder
                    </Typography>

                    <Typography
                        color="text.secondary"
                        sx={{
                            mt: 0.5
                        }}
                    >
                        Manage templates, sections
                        and questionnaire questions.
                    </Typography>

                </Box>


                <Stack
                    direction="row"
                    spacing={1}
                >

                    <Button
                        variant="outlined"
                        startIcon={
                            <RefreshIcon />
                        }
                        onClick={
                            HandleRefresh
                        }
                        sx={{
                            textTransform: "none"
                        }}
                    >
                        Refresh
                    </Button>
  
                </Stack>

            </Stack>


            {/* =================================================
                TEMPLATES
            ================================================= */}

            <Paper
                elevation={0}
                sx={{
                    border:
                        "1px solid #E2E8F0",
            
                    overflow: "hidden",
                    mb: 3
                }}
            >

                <Box
                    sx={{
                        px: 2.5,
                        py: 2,
                        display: "flex",
                        alignItems: "center",
                        justifyContent:
                            "space-between",
                        gap: 2,
                        flexWrap: "wrap"
                    }}
                >

                    <Stack
                        direction="row"
                        alignItems="center"
                        spacing={1.5}
                    >

                        <Box
                            sx={{
                                width: 38,
                                height: 38,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                backgroundColor:
                                    "#EEF2FF",
                                color:
                                    "#4F46E5"
                            }}
                        >

                            <DescriptionOutlinedIcon />

                        </Box>


                        <Box>

                            <Typography
                                fontWeight={700}
                            >
                                Questionnaire Templates
                            </Typography>

                            <Typography
                                variant="body2"
                                color="text.secondary"
                            >
                                {templates.length} template
                                {templates.length === 1
                                    ? ""
                                    : "s"}
                            </Typography>

                        </Box>

                    </Stack>


                   <Stack
                            direction="row"
                            spacing={1}
                        >

                            <Box
                                sx={{
                                    display: "flex",
                                    alignItems:
                                        "center",
                                    border:
                                        "1px solid #E2E8F0",
                                   
                                    px: 1.5,
                                    width: 240
                                }}
                            >

                                <SearchIcon
                                    sx={{
                                        color:
                                            "text.secondary",
                                        mr: 1
                                    }}
                                />

                                <InputBase
                                    placeholder="Search template..."
                                    value={
                                        templateSearch
                                    }
                                    onChange={(
                                        event
                                    ) =>
                                        setTemplateSearch(
                                            event.target.value
                                        )
                                    }
                                    fullWidth
                                />

                            </Box>


                            <Button
                                variant="contained"
                                startIcon={
                                    <AddIcon />
                                }
                                onClick={
                                    HandleAddTemplate
                                }
                                sx={{
                                    textTransform:
                                        "none",
                                    boxShadow: "none"
                                }}
                            >
                                Add Template
                            </Button>

                        </Stack>

                </Box>


                <Divider />


                <TableContainer>

                    <Table>

                        <TableHead>

                            <TableRow>

                                <TableCell
                                    sx={{
                                        ...tableHeaderSx,
                                        width: 55
                                    }}
                                >
                                    #
                                </TableCell>

                                <TableCell
                                    sx={tableHeaderSx}
                                >
                                    Template
                                </TableCell>

                                <TableCell
                                    sx={tableHeaderSx}
                                >
                                    Description
                                </TableCell>

                                <TableCell
                                    sx={{
                                        ...tableHeaderSx,
                                        width: 120
                                    }}
                                >
                                    Status
                                </TableCell>

                                <TableCell
                                    align="right"
                                    sx={{
                                        ...tableHeaderSx,
                                        width: 130
                                    }}
                                >
                                    Actions
                                </TableCell>

                            </TableRow>

                        </TableHead>


                        <TableBody>

                            {loadingTemplates ? (

                                <TableRow>

                                    <TableCell
                                        colSpan={5}
                                    >

                                        <Box
                                            sx={{
                                                py: 6,
                                                display: "flex",
                                                justifyContent:
                                                    "center"
                                            }}
                                        >

                                            <CircularProgress
                                                size={30}
                                            />

                                        </Box>

                                    </TableCell>

                                </TableRow>

                            ) : filteredTemplates.length === 0 ? (

                                <TableRow>

                                    <TableCell
                                        colSpan={5}
                                    >

                                        <EmptyState
                                            icon={
                                                <DescriptionOutlinedIcon />
                                            }
                                            title={
                                                templateSearch
                                                    ? "No templates found"
                                                    : "No questionnaire templates"
                                            }
                                            description={
                                                templateSearch
                                                    ? "Try a different search."
                                                    : "Create your first questionnaire template to get started."
                                            }
                                            action={
                                                !templateSearch
                                                    ? (
                                                        <Button
                                                            variant="contained"
                                                            startIcon={
                                                                <AddIcon />
                                                            }
                                                            onClick={
                                                                HandleAddTemplate
                                                            }
                                                            sx={{
                                                                textTransform:
                                                                    "none",
                                                                
                                                            }}
                                                        >
                                                            Create Template
                                                        </Button>
                                                    )
                                                    : null
                                            }
                                        />

                                    </TableCell>

                                </TableRow>

                            ) : (

                                filteredTemplates.map(
                                    (template, index) => {

                                        const id =
                                            template?._id;

                                        const name =
                                            template?.Name ||
                                            template?.name ||
                                            "Untitled";

                                        const description =
                                            template?.Description ||
                                            template?.description ||
                                            "No description";

                                        const isSelected =
                                            selectedTemplate ===
                                            id;

                                        return (

                                            <TableRow
                                                key={id}
                                                hover
                                                onClick={() =>
                                                    HandleSelectTemplate(
                                                        template
                                                    )
                                                }
                                                sx={{
                                                    ...tableRowSx,

                                                    backgroundColor:
                                                        isSelected
                                                            ? "#F5F7FF"
                                                            : "inherit"
                                                }}
                                            >

                                                <TableCell>
                                                    <Typography
                                                        variant="body2"
                                                        color="text.secondary"
                                                    >
                                                        {index + 1}
                                                    </Typography>
                                                </TableCell>


                                                <TableCell>

                                                    <Stack
                                                        direction="row"
                                                        alignItems="center"
                                                        spacing={1.5}
                                                    >

                                                        <Box
                                                            sx={{
                                                                width: 36,
                                                                height: 36,
                                                                display: "flex",
                                                                alignItems:
                                                                    "center",
                                                                justifyContent:
                                                                    "center",
                                                                backgroundColor:
                                                                    isSelected
                                                                        ? "#4F46E5"
                                                                        : "#F1F5F9",
                                                                color:
                                                                    isSelected
                                                                        ? "#fff"
                                                                        : "#64748B"
                                                            }}
                                                        >

                                                            <DescriptionOutlinedIcon
                                                                fontSize="small"
                                                            />

                                                        </Box>


                                                        <Box>

                                                            <Typography
                                                                fontWeight={
                                                                    isSelected
                                                                        ? 700
                                                                        : 600
                                                                }
                                                            >
                                                                {name}
                                                            </Typography>

                                                            {isSelected && (

                                                                <Typography
                                                                    variant="caption"
                                                                    color="primary"
                                                                >
                                                                    Selected
                                                                </Typography>

                                                            )}

                                                        </Box>

                                                    </Stack>

                                                </TableCell>


                                                <TableCell>

                                                    <Typography
                                                        variant="body2"
                                                        color="text.secondary"
                                                        sx={{
                                                            maxWidth: 450,
                                                            overflow: "hidden",
                                                            textOverflow:
                                                                "ellipsis",
                                                            whiteSpace:
                                                                "nowrap"
                                                        }}
                                                    >
                                                        {description}
                                                    </Typography>

                                                </TableCell>


                                                <TableCell>

                                                    <Chip
                                                        label={
                                                            template?.IsActive ===
                                                            false
                                                                ? "Inactive"
                                                                : "Active"
                                                        }
                                                        size="small"
                                                        color={
                                                            template?.IsActive ===
                                                            false
                                                                ? "default"
                                                                : "success"
                                                        }
                                                        variant="outlined"
                                                    />

                                                </TableCell>


                                                <TableCell
                                                    align="right"
                                                >

                                                    <Stack
                                                        direction="row"
                                                        justifyContent="flex-end"
                                                        spacing={0.5}
                                                    >

                                                        <Tooltip
                                                            title="Edit template"
                                                        >

                                                            <IconButton
                                                                size="small"
                                                                onClick={(
                                                                    event
                                                                ) => {

                                                                    event.stopPropagation();

                                                                    HandleEditTemplate(
                                                                        template
                                                                    );

                                                                }}
                                                            >

                                                                <EditOutlinedIcon
                                                                    fontSize="small"
                                                                />

                                                            </IconButton>

                                                        </Tooltip>


                                                        <Tooltip
                                                            title="Delete template"
                                                        >

                                                            <IconButton
                                                                size="small"
                                                                color="error"
                                                                onClick={(
                                                                    event
                                                                ) => {

                                                                    event.stopPropagation();

                                                                    HandleDeleteTemplate(
                                                                        template
                                                                    );

                                                                }}
                                                            >

                                                                <DeleteIcon
                                                                    fontSize="small"
                                                                />

                                                            </IconButton>

                                                        </Tooltip>

                                                    </Stack>

                                                </TableCell>

                                            </TableRow>

                                        );

                                    }
                                )

                            )}

                        </TableBody>

                    </Table>

                </TableContainer>

            </Paper>


            {/* =================================================
                SECTIONS
            ================================================= */}

            {selectedTemplate && (

                <Paper
                    elevation={0}
                    sx={{
                        border:
                            "1px solid #E2E8F0",
                        
                        overflow: "hidden",
                        mb: 3
                    }}
                >

                    <Box
                        sx={{
                            px: 2.5,
                            py: 2,
                            display: "flex",
                            alignItems: "center",
                            justifyContent:
                                "space-between",
                            gap: 2,
                            flexWrap: "wrap"
                        }}
                    >

                        <Stack
                            direction="row"
                            alignItems="center"
                            spacing={1.5}
                        >

                            <Box
                                sx={{
                                    width: 38,
                                    height: 38,
                                    display: "flex",
                                    alignItems:
                                        "center",
                                    justifyContent:
                                        "center",
                                    backgroundColor:
                                        "#ECFDF5",
                                    color:
                                        "#059669"
                                }}
                            >

                                <ViewListOutlinedIcon />

                            </Box>


                            <Box>

                                <Typography
                                    fontWeight={700}
                                >
                                    Sections
                                </Typography>

                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                >
                                    {sections.length} section
                                    {sections.length === 1
                                        ? ""
                                        : "s"}
                                </Typography>

                            </Box>

                        </Stack>


                        <Stack
                            direction="row"
                            spacing={1}
                        >

                            <Box
                                sx={{
                                    display: "flex",
                                    alignItems:
                                        "center",
                                    border:
                                        "1px solid #E2E8F0",
                             
                                    px: 1.5,
                                    width: 240
                                }}
                            >

                                <SearchIcon
                                    sx={{
                                        color:
                                            "text.secondary",
                                        mr: 1
                                    }}
                                />

                                <InputBase
                                    placeholder="Search sections..."
                                    value={
                                        sectionSearch
                                    }
                                    onChange={(
                                        event
                                    ) =>
                                        setSectionSearch(
                                            event.target.value
                                        )
                                    }
                                    fullWidth
                                />

                            </Box>


                            <Button
                                variant="contained"
                                startIcon={
                                    <AddIcon />
                                }
                                onClick={
                                    HandleAddSection
                                }
                                sx={{
                                    textTransform:
                                        "none",
                                    boxShadow: "none"
                                }}
                            >
                                Add Section
                            </Button>

                        </Stack>

                    </Box>


                    <Divider />


                    <TableContainer>

                        <Table>

                            <TableHead>

                                <TableRow>

                                    <TableCell
                                        sx={{
                                            ...tableHeaderSx,
                                            width: 55
                                        }}
                                    >
                                        #
                                    </TableCell>

                                    <TableCell
                                        sx={tableHeaderSx}
                                    >
                                        Section
                                    </TableCell>

                                    <TableCell
                                        sx={tableHeaderSx}
                                    >
                                        Description
                                    </TableCell>

                                    <TableCell
                                        sx={{
                                            ...tableHeaderSx,
                                            width: 120
                                        }}
                                    >
                                        Questions
                                    </TableCell>

                                    <TableCell
                                        align="right"
                                        sx={{
                                            ...tableHeaderSx,
                                            width: 130
                                        }}
                                    >
                                        Actions
                                    </TableCell>

                                </TableRow>

                            </TableHead>


                            <TableBody>

                                {loadingSections ? (

                                    <TableRow>

                                        <TableCell
                                            colSpan={5}
                                        >

                                            <Box
                                                sx={{
                                                    py: 6,
                                                    display: "flex",
                                                    justifyContent:
                                                        "center"
                                                }}
                                            >

                                                <CircularProgress
                                                    size={30}
                                                />

                                            </Box>

                                        </TableCell>

                                    </TableRow>

                                ) : filteredSections.length === 0 ? (

                                    <TableRow>

                                        <TableCell
                                            colSpan={5}
                                        >

                                            <EmptyState
                                                icon={
                                                    <ViewListOutlinedIcon />
                                                }
                                                title="No sections"
                                                description={
                                                    sectionSearch
                                                        ? "No sections match your search."
                                                        : "Add a section to this questionnaire template."
                                                }
                                                action={
                                                    !sectionSearch
                                                        ? (
                                                            <Button
                                                                variant="contained"
                                                                startIcon={
                                                                    <AddIcon />
                                                                }
                                                                onClick={
                                                                    HandleAddSection
                                                                }
                                                                sx={{
                                                                    textTransform:
                                                                        "none",
                                                                }}
                                                            >
                                                                Add Section
                                                            </Button>
                                                        )
                                                        : null
                                                }
                                            />

                                        </TableCell>

                                    </TableRow>

                                ) : (

                                    filteredSections.map(
                                        (section, index) => {

                                            const id =
                                                section?._id;

                                            const name =
                                                section?.Name ||
                                                section?.name ||
                                                "Untitled Section";

                                            const description =
                                                section?.Description ||
                                                section?.description ||
                                                "No description";

                                            const isSelected =
                                                selectedSection ===
                                                id;

                                            return (

                                                <TableRow
                                                    key={id}
                                                    hover
                                                    onClick={() =>
                                                        HandleSelectSection(
                                                            section
                                                        )
                                                    }
                                                    sx={{
                                                        ...tableRowSx,

                                                        backgroundColor:
                                                            isSelected
                                                                ? "#F0FDF4"
                                                                : "inherit"
                                                    }}
                                                >

                                                    <TableCell>
                                                        {index + 1}
                                                    </TableCell>


                                                    <TableCell>

                                                        <Stack
                                                            direction="row"
                                                            alignItems="center"
                                                            spacing={1.5}
                                                        >

                                                            <Box
                                                                sx={{
                                                                    width: 34,
                                                                    height: 34,
                                                                    display: "flex",
                                                                    alignItems:
                                                                        "center",
                                                                    justifyContent:
                                                                        "center",
                                                                    backgroundColor:
                                                                        isSelected
                                                                            ? "#059669"
                                                                            : "#F1F5F9",
                                                                    color:
                                                                        isSelected
                                                                            ? "#fff"
                                                                            : "#64748B"
                                                                }}
                                                            >

                                                                <ViewListOutlinedIcon
                                                                    fontSize="small"
                                                                />

                                                            </Box>


                                                            <Box>

                                                                <Typography
                                                                    fontWeight={
                                                                        isSelected
                                                                            ? 700
                                                                            : 600
                                                                    }
                                                                >
                                                                    {name}
                                                                </Typography>

                                                                {isSelected && (

                                                                    <Typography
                                                                        variant="caption"
                                                                        color="success.main"
                                                                    >
                                                                        Selected
                                                                    </Typography>

                                                                )}

                                                            </Box>

                                                        </Stack>

                                                    </TableCell>


                                                    <TableCell>

                                                        <Typography
                                                            variant="body2"
                                                            color="text.secondary"
                                                            sx={{
                                                                maxWidth: 450,
                                                                overflow:
                                                                    "hidden",
                                                                textOverflow:
                                                                    "ellipsis",
                                                                whiteSpace:
                                                                    "nowrap"
                                                            }}
                                                        >
                                                            {description}
                                                        </Typography>

                                                    </TableCell>


                                                    <TableCell>

                                                        <Chip
                                                            icon={
                                                                <QuizOutlinedIcon />
                                                            }
                                                            label={
                                                                isSelected
                                                                    ? questions.length
                                                                    : "Select"
                                                            }
                                                            size="small"
                                                            variant="outlined"
                                                        />

                                                    </TableCell>


                                                    <TableCell
                                                        align="right"
                                                    >

                                                        <Stack
                                                            direction="row"
                                                            justifyContent="flex-end"
                                                            spacing={0.5}
                                                        >

                                                            <Tooltip
                                                                title="Edit section"
                                                            >

                                                                <IconButton
                                                                    size="small"
                                                                    onClick={(
                                                                        event
                                                                    ) => {

                                                                        event.stopPropagation();

                                                                        HandleEditSection(
                                                                            section
                                                                        );

                                                                    }}
                                                                >

                                                                    <EditOutlinedIcon
                                                                        fontSize="small"
                                                                    />

                                                                </IconButton>

                                                            </Tooltip>


                                                            <Tooltip
                                                                title="Delete section"
                                                            >

                                                                <IconButton
                                                                    size="small"
                                                                    color="error"
                                                                    onClick={(
                                                                        event
                                                                    ) => {

                                                                        event.stopPropagation();

                                                                        HandleDeleteSection(
                                                                            section
                                                                        );

                                                                    }}
                                                                >

                                                                    <DeleteIcon
                                                                        fontSize="small"
                                                                    />

                                                                </IconButton>

                                                            </Tooltip>

                                                        </Stack>

                                                    </TableCell>

                                                </TableRow>

                                            );

                                        }
                                    )

                                )}

                            </TableBody>

                        </Table>

                    </TableContainer>

                </Paper>

            )}


            {/* =================================================
                QUESTIONS
            ================================================= */}

            {selectedSection && (

                <Paper
                    elevation={0}
                    sx={{
                        border:
                            "1px solid #E2E8F0",
                        
                        overflow: "hidden"
                    }}
                >

                    {/* QUESTION HEADER */}

                    <Box
                        sx={{
                            px: 2.5,
                            py: 2,
                            display: "flex",
                            alignItems: "center",
                            justifyContent:
                                "space-between",
                            gap: 2,
                            flexWrap: "wrap"
                        }}
                    >

                        <Stack
                            direction="row"
                            alignItems="center"
                            spacing={1.5}
                        >

                            <Box
                                sx={{
                                    width: 38,
                                    height: 38,
                                    display: "flex",
                                    alignItems:
                                        "center",
                                    justifyContent:
                                        "center",
                                    backgroundColor:
                                        "#EEF2FF",
                                    color:
                                        "#4F46E5"
                                }}
                            >

                                <QuizOutlinedIcon />

                            </Box>


                            <Box>

                                <Typography
                                    fontWeight={700}
                                >
                                    Questions
                                </Typography>

                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                >
                                    {questions.length} question
                                    {questions.length === 1
                                        ? ""
                                        : "s"}
                                </Typography>

                            </Box>

                        </Stack>


                        <Stack
                            direction={{
                                xs: "column",
                                sm: "row"
                            }}
                            spacing={1}
                            sx={{
                                width: {
                                    xs: "100%",
                                    sm: "auto"
                                }
                            }}
                        >

                            <Box
                                sx={{
                                    display: "flex",
                                    alignItems:
                                        "center",
                                    border:
                                        "1px solid #E2E8F0",
                                    px: 1.5,
                                    width: {
                                        xs: "100%",
                                        sm: 240
                                    }
                                }}
                            >

                                <SearchIcon
                                    sx={{
                                        color:
                                            "text.secondary",
                                        mr: 1
                                    }}
                                />

                                <InputBase
                                    placeholder="Search questions..."
                                    value={
                                        sectionQuestion
                                    }
                                    onChange={(
                                        event
                                    ) =>
                                        setQuestionSearch(
                                            event.target.value
                                        )
                                    }
                                    fullWidth
                                />

                            </Box>


                            <Button
                                variant="contained"
                                startIcon={
                                    <AddIcon />
                                }
                                onClick={
                                    HandleAddQuestion
                                }
                                sx={{
                                    textTransform:
                                        "none",
                                    boxShadow: "none",
                                    whiteSpace: "nowrap"
                                }}
                            >
                                Add Question
                            </Button>

                        </Stack>

                    </Box>


                    <Divider />


                    {/* QUESTION LOADING */}

                    {loadingQuestions ? (

                        <Box
                            sx={{
                                py: 7,
                                display: "flex",
                                justifyContent:
                                    "center"
                            }}
                        >

                            <CircularProgress />

                        </Box>

                    ) : filteredQuestions.length === 0 ? (

                        <EmptyState
                            icon={
                                <QuizOutlinedIcon />
                            }
                            title={
                                sectionQuestion
                                    ? "No questions found"
                                    : "No questions"
                            }
                            description={
                                sectionQuestion
                                    ? "No questions match your search."
                                    : "This section does not contain any questions yet."
                            }
                            action={
                                !sectionQuestion
                                    ? (
                                        <Button
                                            variant="contained"
                                            startIcon={
                                                <AddIcon />
                                            }
                                            onClick={
                                                HandleAddQuestion
                                            }
                                            sx={{
                                                textTransform:
                                                    "none",
                                            }}
                                        >
                                            Add Question
                                        </Button>
                                    )
                                    : null
                            }
                        />

                    ) : (

                        <TableContainer>

                            <Table>

                                <TableHead>

                                    <TableRow>

                                        <TableCell
                                            sx={{
                                                ...tableHeaderSx,
                                                width: 55
                                            }}
                                        >
                                            #
                                        </TableCell>

                                        <TableCell
                                            sx={tableHeaderSx}
                                        >
                                            Question
                                        </TableCell>

                                        <TableCell
                                            sx={tableHeaderSx}
                                        >
                                            Field Name
                                        </TableCell>

                                        <TableCell
                                            sx={tableHeaderSx}
                                        >
                                            Type
                                        </TableCell>

                                        <TableCell
                                            sx={tableHeaderSx}
                                        >
                                            Required
                                        </TableCell>

                                        <TableCell
                                            sx={{
                                                ...tableHeaderSx,
                                                width: 120
                                            }}
                                        >
                                            Order
                                        </TableCell>

                                        <TableCell
                                            align="right"
                                            sx={{
                                                ...tableHeaderSx,
                                                width: 130
                                            }}
                                        >
                                            Actions
                                        </TableCell>

                                    </TableRow>

                                </TableHead>


                                <TableBody>

                                    {filteredQuestions.map(
                                        (
                                            question,
                                            index
                                        ) => {

                                            const text =
                                                question?.Label ||
                                                question?.QuestionText ||
                                                question?.Text ||
                                                question?.Question ||
                                                "Untitled question";

                                            const fieldName =
                                                question?.FieldName ||
                                                "—";

                                            const type =
                                                question?.Type ||
                                                question?.QuestionType ||
                                                question?.type ||
                                                "—";

                                            const required =
                                                question?.Required ??
                                                question?.IsRequired ??
                                                false;

                                            const order =
                                                question?.Order ??
                                                index + 1;

                                            return (

                                                <TableRow
                                                    key={
                                                        question?._id ||
                                                        index
                                                    }
                                                    hover
                                                >

                                                    <TableCell>
                                                        {index + 1}
                                                    </TableCell>


                                                    <TableCell>

                                                        <Typography
                                                            fontWeight={600}
                                                        >
                                                            {text}
                                                        </Typography>

                                                    </TableCell>


                                                    <TableCell>

                                                        <Typography
                                                            variant="body2"
                                                            color="text.secondary"
                                                        >
                                                            {fieldName}
                                                        </Typography>

                                                    </TableCell>


                                                    <TableCell>

                                                        <Chip
                                                            label={
                                                                type
                                                            }
                                                            size="small"
                                                            variant="outlined"
                                                        />

                                                    </TableCell>


                                                    <TableCell>

                                                        <Chip
                                                            label={
                                                                required
                                                                    ? "Required"
                                                                    : "Optional"
                                                            }
                                                            size="small"
                                                            color={
                                                                required
                                                                    ? "warning"
                                                                    : "default"
                                                            }
                                                            variant="outlined"
                                                        />

                                                    </TableCell>


                                                    <TableCell>

                                                        {order}

                                                    </TableCell>


                                                    <TableCell
                                                        align="right"
                                                    >

                                                        <Stack
                                                            direction="row"
                                                            justifyContent="flex-end"
                                                            spacing={0.5}
                                                        >

                                                            <Tooltip
                                                                title="Edit question"
                                                            >

                                                                <IconButton
                                                                    size="small"
                                                                    onClick={() =>
                                                                        HandleEditQuestion(
                                                                            question
                                                                        )
                                                                    }
                                                                >

                                                                    <EditOutlinedIcon
                                                                        fontSize="small"
                                                                    />

                                                                </IconButton>

                                                            </Tooltip>


                                                            <Tooltip
                                                                title="Delete question"
                                                            >

                                                                <IconButton
                                                                    size="small"
                                                                    color="error"
                                                                    onClick={() =>
                                                                        HandleDeleteQuestion(
                                                                            question
                                                                        )
                                                                    }
                                                                >

                                                                    <DeleteIcon
                                                                        fontSize="small"
                                                                    />

                                                                </IconButton>

                                                            </Tooltip>

                                                        </Stack>

                                                    </TableCell>

                                                </TableRow>

                                            );

                                        }
                                    )}

                                </TableBody>

                            </Table>

                        </TableContainer>

                    )}

                </Paper>

            )}


            {/* =================================================
                TEMPLATE DIALOG
            ================================================= */}

            <TemplateDialog
                open={
                    openTemplateDialog
                }
                onClose={() => {

                    setOpenTemplateDialog(
                        false
                    );

                    setEditingTemplate(
                        null
                    );

                }}
                template={
                    editingTemplate
                }
                onSave={
                    HandleSaveTemplate
                }
            />


            {/* =================================================
                SECTION DIALOG
            ================================================= */}

            <SectionDialog
                open={
                    openSectionDialog
                }
                onClose={() => {

                    setOpenSectionDialog(
                        false
                    );

                    setSelectedSectionData(
                        null
                    );

                }}
                section={
                    selectedSectionData
                }
                onSave={
                    HandleSaveSection
                }
            />


            {/* =================================================
                QUESTION DIALOG
            ================================================= */}

            <QuestionDialog
                open={
                    openQuestionDialog
                }
                onClose={() => {

                    setOpenQuestionDialog(
                        false
                    );

                    setSelectedQuestionData(
                        null
                    );

                }}

                /*
                 * THIS IS THE IMPORTANT FIX.
                 *
                 * The selected section ID is passed
                 * directly to QuestionDialog.
                 */
                sectionId={
                    selectedSection
                }

                question={
                    selectedQuestionData
                }

                onSave={
                    HandleSaveQuestion
                }
            />


            {/* =================================================
                ERROR
            ================================================= */}

            <Snackbar
                open={
                    Boolean(error)
                }
                autoHideDuration={
                    5000
                }
                onClose={
                    HandleCloseError
                }
                anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "right"
                }}
            >

                <Alert
                    severity="error"
                    variant="filled"
                    onClose={
                        HandleCloseError
                    }
                >
                    {error}
                </Alert>

            </Snackbar>


            {/* =================================================
                SUCCESS
            ================================================= */}

            <Snackbar
                open={
                    Boolean(success)
                }
                autoHideDuration={
                    4000
                }
                onClose={
                    HandleCloseSuccess
                }
                anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "right"
                }}
            >

                <Alert
                    severity="success"
                    variant="filled"
                    onClose={
                        HandleCloseSuccess
                    }
                >
                    {success}
                </Alert>

            </Snackbar>

        </Box>

    );

}


// =========================================================
// EMPTY STATE
// =========================================================

function EmptyState({
    icon,
    title,
    description,
    action
}) {

    return (

        <Box
            sx={{
                py: 6,
                px: 2,
                textAlign: "center"
            }}
        >

            <Box
                sx={{
                    width: 52,
                    height: 52,
                    mx: "auto",
                    mb: 2,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "#F1F5F9",
                    color: "#64748B"
                }}
            >
                {icon}
            </Box>


            <Typography
                fontWeight={700}
                sx={{
                    mb: 0.5
                }}
            >
                {title}
            </Typography>


            <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                    mb: action ? 2.5 : 0
                }}
            >
                {description}
            </Typography>


            {action}

        </Box>

    );

}