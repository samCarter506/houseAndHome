import { useState } from "react";

import {
    Stack,
    Typography,
    Divider,
    Button,
    Paper,
    Box,
    Chip
} from "@mui/material";

import {
    DragDropContext,
    Droppable,
    Draggable
} from "@hello-pangea/dnd";

import AddIcon from "@mui/icons-material/Add";
import QuestionAnswerRoundedIcon from "@mui/icons-material/QuestionAnswerRounded";

import QuestionDialog from "./QuestionDialog";

import * as QuestionnaireApi from "../../../Services/QuestionaireAPI";

export default function QuestionPanel({

    questions,

    selectedSection,

    reloadQuestions

}) {

    const [open, setOpen] = useState(false);

    const [selectedQuestion, setSelectedQuestion] = useState(null);

    const HandleCreate = async (question) => {

        await QuestionnaireApi.CreateQuestion(question);

        setOpen(false);

        reloadQuestions();

    };

    const HandleUpdate = async (question) => {

        await QuestionnaireApi.UpdateQuestion(
            selectedQuestion._id,
            question
        );

        setSelectedQuestion(null);

        setOpen(false);

        reloadQuestions();

    };

    const HandleDragEnd = async (result) => {

        if (!result.destination) return;

        if (result.destination.index === result.source.index)
            return;

        const items = [...questions];

        const [moved] = items.splice(result.source.index, 1);

        items.splice(result.destination.index, 0, moved);

        // Update local order immediately
        reloadQuestions(items);

        // Save order to database (we'll create this API next)
        await QuestionnaireApi.ReorderQuestions(items);
    };

    return (

        <>

            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                mb={2}
            >

                <Typography
                    variant="h6"
                    fontWeight={700}
                >

                    Questions

                </Typography>

                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    disabled={!selectedSection}
                    onClick={() => {

                        setSelectedQuestion(null);

                        setOpen(true);

                    }}
                >

                    Add Question

                </Button>

            </Stack>

            <Divider sx={{ mb: 3 }} />

            {

                !selectedSection && (

                    <Box
                        sx={{
                            height: 400,
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center"
                        }}
                    >

                        <Typography color="text.secondary">

                            Select a section first.

                        </Typography>

                    </Box>

                )

            }

            {

                selectedSection && questions.length === 0 && (

                    <Box
                        sx={{
                            height: 400,
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            alignItems: "center",
                            gap: 2
                        }}
                    >

                        <QuestionAnswerRoundedIcon
                            sx={{
                                fontSize: 70,
                                color: "#90CAF9"
                            }}
                        />

                        <Typography
                            variant="h6"
                        >

                            No questions found

                        </Typography>

                        <Typography
                            color="text.secondary"
                        >

                            Click "Add Question" to create one.

                        </Typography>

                    </Box>

                )

            }

            <DragDropContext onDragEnd={HandleDragEnd}>

                <Droppable droppableId="questions">

                    {(provided) => (

                        <Stack
                            spacing={2}
                            ref={provided.innerRef}
                            {...provided.droppableProps}
                        >

                            {questions.map((question, index) => (

                                <Draggable
                                    key={question._id}
                                    draggableId={question._id}
                                    index={index}
                                >

                                    {(provided) => (

                                        <Paper
                                            ref={provided.innerRef}
                                            {...provided.draggableProps}
                                            {...provided.dragHandleProps}
                                            elevation={1}
                                            sx={{
                                                p: 2.5,
                                                borderRadius: 3,
                                                cursor: "grab",
                                                "&:hover": {
                                                    boxShadow: 5
                                                }
                                            }}
                                            onClick={() => {

                                                setSelectedQuestion(question);

                                                setOpen(true);

                                            }}
                                        >

                                            <Stack
                                                direction="row"
                                                justifyContent="space-between"
                                                alignItems="center"
                                            >

                                                <Typography fontWeight={700}>

                                                    {question.Label}

                                                </Typography>

                                                <Chip
                                                    size="small"
                                                    color="primary"
                                                    label={question.Type}
                                                />

                                            </Stack>

                                            <Typography
                                                variant="body2"
                                                sx={{ mt: 1 }}
                                                color="text.secondary"
                                            >

                                                Field Name: {question.FieldName}

                                            </Typography>

                                            {question.Placeholder && (

                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                >

                                                    Placeholder: {question.Placeholder}

                                                </Typography>

                                            )}

                                            <Typography
                                                variant="body2"
                                                sx={{ mt: 1 }}
                                            >

                                                Required:
                                                {" "}
                                                {question.Required ? "Yes" : "No"}

                                            </Typography>

                                        </Paper>

                                    )}

                                </Draggable>

                            ))}

                            {provided.placeholder}

                        </Stack>

                    )}

                </Droppable>

            </DragDropContext>
            <QuestionDialog

                open={open}

                onClose={() => {

                    setOpen(false);

                    setSelectedQuestion(null);

                }}

                sectionId={selectedSection}

                question={selectedQuestion}

                onSave={(question) => {

                    if (selectedQuestion)

                        HandleUpdate(question);

                    else

                        HandleCreate(question);

                }}

            />

        </>

    );

}