import React from "react";

import {
    TextField,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    FormControlLabel,
    Switch,
    FormHelperText
} from "@mui/material";

export default function QuestionRenderer({
    question,
    value,
    onChange
}) {

    if (!question) {
        return null;
    }


    // =========================================================
    // HANDLE VALUE CHANGE
    // =========================================================

    const handleChange = (newValue) => {

        onChange(
            question.FieldName,
            newValue
        );

    };


    // =========================================================
    // QUESTION TYPE
    // =========================================================

    const questionType =
        String(question.Type || "text")
            .toLowerCase()
            .trim();


    // =========================================================
    // GET OPTIONS
    // =========================================================

    const options =
        Array.isArray(question.Options)
            ? question.Options
            : [];


    // =========================================================
    // NORMALISE OPTION
    // =========================================================

    const getOptionValue = (option) => {

        // Simple string/number option
        if (
            typeof option === "string" ||
            typeof option === "number"
        ) {
            return option;
        }


        // Object option
        if (option && typeof option === "object") {

            return (
                option.Value ??
                option.value ??
                option.Id ??
                option.id ??
                option.Code ??
                option.code ??
                option.Label ??
                option.label ??
                ""
            );

        }


        return "";

    };


    const getOptionLabel = (option) => {

        // Simple string/number option
        if (
            typeof option === "string" ||
            typeof option === "number"
        ) {
            return option;
        }


        // Object option
        if (option && typeof option === "object") {

            return (
                option.Label ??
                option.label ??
                option.Name ??
                option.name ??
                option.Description ??
                option.description ??
                option.Value ??
                option.value ??
                ""
            );

        }


        return "";

    };


    // =========================================================
    // DROPDOWN / SELECT
    // =========================================================

    if (
        questionType === "select" ||
        questionType === "dropdown"
    ) {

        return (

            <FormControl
                fullWidth
                required={Boolean(question.Required)}
                error={
                    Boolean(
                        question.Required &&
                        (value === undefined ||
                            value === null ||
                            value === "")
                    )
                }
            >

                <InputLabel>
                    {question.Label}
                </InputLabel>


                <Select
                    value={value ?? ""}
                    label={question.Label}

                    onChange={(event) => {

                        handleChange(
                            event.target.value
                        );

                    }}
                >

                    {/* EMPTY OPTION */}

                    <MenuItem value="">
                        <em>
                            Select {question.Label}
                        </em>
                    </MenuItem>


                    {/* OPTIONS */}

                    {options.map(
                        (option, index) => {

                            const optionValue =
                                getOptionValue(
                                    option
                                );

                            const optionLabel =
                                getOptionLabel(
                                    option
                                );


                            if (
                                optionValue === ""
                            ) {
                                return null;
                            }


                            return (

                                <MenuItem
                                    key={
                                        option?._id ||
                                        option?.id ||
                                        index
                                    }
                                    value={
                                        optionValue
                                    }
                                >

                                    {optionLabel}

                                </MenuItem>

                            );

                        }
                    )}

                </Select>


                {options.length === 0 && (

                    <FormHelperText>
                        No options available
                    </FormHelperText>

                )}

            </FormControl>

        );

    }


    // =========================================================
    // SWITCH
    // =========================================================

    if (
        questionType === "switch" ||
        questionType === "boolean"
    ) {

        return (

            <FormControlLabel

                label={
                    question.Label
                }

                control={

                    <Switch

                        checked={
                            value ??
                            question.DefaultValue ??
                            false
                        }

                        onChange={(event) => {

                            handleChange(
                                event.target.checked
                            );

                        }}

                    />

                }

            />

        );

    }


    // =========================================================
    // TEXTAREA
    // =========================================================

    if (
        questionType === "textarea" ||
        questionType === "text-area"
    ) {

        return (

            <TextField

                fullWidth

                multiline

                minRows={4}

                required={
                    Boolean(
                        question.Required
                    )
                }

                label={
                    question.Label
                }

                value={
                    value ?? ""
                }

                placeholder={
                    question.Placeholder ||
                    ""
                }

                helperText={
                    question.HelpText ||
                    ""
                }

                onChange={(event) => {

                    handleChange(
                        event.target.value
                    );

                }}

            />

        );

    }


    // =========================================================
    // NUMBER
    // =========================================================

    if (
        questionType === "number"
    ) {

        return (

            <TextField

                fullWidth

                type="number"

                required={
                    Boolean(
                        question.Required
                    )
                }

                label={
                    question.Label
                }

                value={
                    value ?? ""
                }

                placeholder={
                    question.Placeholder ||
                    ""
                }

                helperText={
                    question.HelpText ||
                    ""
                }

                inputProps={{
                    min:
                        question.MinValue ??
                        undefined,

                    max:
                        question.MaxValue ??
                        undefined,

                    step:
                        question.Step ??
                        1
                }}

                onChange={(event) => {

                    const newValue =
                        event.target.value;


                    handleChange(

                        newValue === ""
                            ? ""
                            : Number(newValue)

                    );

                }}

            />

        );

    }


    // =========================================================
    // EMAIL
    // =========================================================

    if (
        questionType === "email"
    ) {

        return (

            <TextField

                fullWidth

                type="email"

                required={
                    Boolean(
                        question.Required
                    )
                }

                label={
                    question.Label
                }

                value={
                    value ?? ""
                }

                placeholder={
                    question.Placeholder ||
                    ""
                }

                helperText={
                    question.HelpText ||
                    ""
                }

                onChange={(event) => {

                    handleChange(
                        event.target.value
                    );

                }}

            />

        );

    }


    // =========================================================
    // PHONE
    // =========================================================

    if (
        questionType === "phone" ||
        questionType === "tel"
    ) {

        return (

            <TextField

                fullWidth

                type="tel"

                required={
                    Boolean(
                        question.Required
                    )
                }

                label={
                    question.Label
                }

                value={
                    value ?? ""
                }

                placeholder={
                    question.Placeholder ||
                    ""
                }

                helperText={
                    question.HelpText ||
                    ""
                }

                onChange={(event) => {

                    handleChange(
                        event.target.value
                    );

                }}

            />

        );

    }


    // =========================================================
    // DATE
    // =========================================================

    if (
        questionType === "date"
    ) {

        return (

            <TextField

                fullWidth

                type="date"

                required={
                    Boolean(
                        question.Required
                    )
                }

                label={
                    question.Label
                }

                value={
                    value ?? ""
                }

                InputLabelProps={{
                    shrink: true
                }}

                onChange={(event) => {

                    handleChange(
                        event.target.value
                    );

                }}

            />

        );

    }


    // =========================================================
    // DEFAULT TEXT
    // =========================================================

    return (

        <TextField

            fullWidth

            type="text"

            required={
                Boolean(
                    question.Required
                )
            }

            label={
                question.Label
            }

            value={
                value ?? ""
            }

            placeholder={
                question.Placeholder ||
                ""
            }

            helperText={
                question.HelpText ||
                ""
            }

            onChange={(event) => {

                handleChange(
                    event.target.value
                );

            }}

        />

    );

}