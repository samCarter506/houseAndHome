import { useEffect, useState } from "react";
import {
    Box,
    Paper,
    Container,
    Stack,
    Typography
} from "@mui/material";

import ProgressBar from "./ProgressBar";
import SectionHeader from "./SectionHeader";
import QuestionRenderer from "./QuestionRenderer";
import NavigationButtons from "./NavigationButtons";

import * as QuestionnaireApi from "../../../Services/QuestionaireAPI";

export default function QuestionnaireUI() {

    const [sections, setSections] = useState([]);
    const [questions, setQuestions] = useState([]);

    const [currentSection, setCurrentSection] = useState(0);

    const [answers, setAnswers] = useState({});

    useEffect(() => {
        LoadQuestionnaire();
    }, []);

    const LoadQuestionnaire = async () => {

        try {

            const templates = await QuestionnaireApi.GetTemplates();

            if (templates.length === 0)
                return;

            const templateId = templates[0]._id;

            const sectionData =
                await QuestionnaireApi.GetSections(templateId);

            setSections(sectionData);

            if (sectionData.length > 0) {

                const questionData =
                    await QuestionnaireApi.GetQuestions(
                        sectionData[0]._id
                    );

                setQuestions(questionData);

            }

        } catch (err) {

            console.error(err);

        }

    };

    const ChangeSection = async (index) => {

        const section = sections[index];

        if (!section)
            return;

        const data =
            await QuestionnaireApi.GetQuestions(section._id);

        setQuestions(data);

        setCurrentSection(index);

    };

    const HandleAnswer = (fieldName, value) => {

        setAnswers(prev => ({

            ...prev,

            [fieldName]: value

        }));

    };

    return (

        <Container
            maxWidth="md"
            sx={{ py: 5 }}
        >

            <Paper
                sx={{
                    p: 4,
                    borderRadius: 3
                }}
            >

                <Typography
                    variant="h4"
                    fontWeight={700}
                    mb={3}
                >
                    House Questionnaire
                </Typography>

                <ProgressBar

                    current={currentSection + 1}

                    total={sections.length}

                />

                {

                    sections[currentSection] &&

                    <SectionHeader

                        title={sections[currentSection].Name}

                        description={
                            sections[currentSection].Description
                        }

                    />

                }

                <Stack spacing={3} mt={4}>

                    {

                        questions.map(question => (

                            <QuestionRenderer

                                key={question._id}

                                question={question}

                                value={
                                    answers[question.FieldName]
                                }

                                onChange={HandleAnswer}

                            />

                        ))

                    }

                </Stack>

                <Box mt={5}>

                    <NavigationButtons

                        current={currentSection}

                        total={sections.length}

                        onPrevious={() =>
                            ChangeSection(currentSection - 1)
                        }

                        onNext={() =>
                            ChangeSection(currentSection + 1)
                        }

                    />

                </Box>

            </Paper>

        </Container>

    );

}