import { useEffect, useState } from "react";

import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Grid,
    TextField,
    MenuItem,
    FormControlLabel,
    Switch,
    Typography,
    Divider
} from "@mui/material";

const questionTypes = [
    "text",
    "textarea",
    "number",
    "email",
    "phone",
    "date",
    "checkbox",
    "switch",
    "radio",
    "dropdown",
    "multiselect",
    "image"
];

export default function QuestionDialog({

    open,
    onClose,
    sectionId,
    question,
    onSave

}) {

    const [form, setForm] = useState({
        Label: "",
        FieldName: "",
        Type: "text",
        Placeholder: "",
        Required: false,
        Order: 1,
        DefaultValue: "",
        Options: "",
        ValidationMin: "",
        ValidationMax: "",
        ValidationRegex: "",
        VisibleField: "",
        VisibleEquals: ""
    });

    useEffect(() => {

        if (question) {

            setForm({

                Label: question.Label || "",
                FieldName: question.FieldName || "",
                Type: question.Type || "text",
                Placeholder: question.Placeholder || "",
                Required: question.Required || false,
                Order: question.Order || 1,
                DefaultValue: question.DefaultValue || "",

                Options: question.Options
                    ? question.Options.map(o => o.Label).join(", ")
                    : "",

                ValidationMin: question.Validation?.Min || "",
                ValidationMax: question.Validation?.Max || "",
                ValidationRegex: question.Validation?.Regex || "",

                VisibleField: question.VisibleIf?.Field || "",
                VisibleEquals: question.VisibleIf?.Equals || ""

            });

        } else {

            setForm({

                Label: "",
                FieldName: "",
                Type: "text",
                Placeholder: "",
                Required: false,
                Order: 1,
                DefaultValue: "",
                Options: "",
                ValidationMin: "",
                ValidationMax: "",
                ValidationRegex: "",
                VisibleField: "",
                VisibleEquals: ""

            });

        }

    }, [question, open]);

    const HandleSave = () => {
           
        const payload = {

            SectionId: sectionId,

            Label: form.Label,

            FieldName: form.FieldName,

            Type: form.Type,

            Placeholder: form.Placeholder,

            Required: form.Required,

            Order: Number(form.Order),

            DefaultValue: form.DefaultValue,

            Options:
                form.Type === "dropdown" ||
                form.Type === "radio" ||
                form.Type === "multiselect"
                    ? form.Options
                          .split(",")
                          .map(x => x.trim())
                          .filter(x => x !== "")
                          .map(x => ({
                              Label: x,
                              Value: x
                          }))
                    : [],

            Validation: {

                Min: form.ValidationMin || undefined,

                Max: form.ValidationMax || undefined,

                Regex: form.ValidationRegex || ""

            },

            VisibleIf: {

                Field: form.VisibleField,

                Equals: form.VisibleEquals

            }

        };
        console.log("From the dialog: ",payload)
        onSave(payload);

    };

    return (

        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="md"
        >

            <DialogTitle>

                {question ? "Edit Question" : "Add Question"}

            </DialogTitle>

            <DialogContent dividers>

                <Grid container spacing={2} sx={{ mt: .5 }}>

                    <Grid size={{ xs:12, md:6 }}>

                        <TextField
                            fullWidth
                            label="Question Label"
                            value={form.Label}
                            onChange={(e)=>
                                setForm({
                                    ...form,
                                    Label:e.target.value
                                })
                            }
                        />

                    </Grid>

                    <Grid size={{ xs:12, md:6 }}>

                        <TextField
                            fullWidth
                            label="Field Name"
                            value={form.FieldName}
                            onChange={(e)=>
                                setForm({
                                    ...form,
                                    FieldName:e.target.value
                                })
                            }
                        />

                    </Grid>

                    <Grid size={{ xs:12, md:6 }}>

                        <TextField
                            select
                            fullWidth
                            label="Question Type"
                            value={form.Type}
                            onChange={(e)=>
                                setForm({
                                    ...form,
                                    Type:e.target.value
                                })
                            }
                        >

                            {questionTypes.map(type=>(
                                <MenuItem
                                    key={type}
                                    value={type}
                                >
                                    {type}
                                </MenuItem>
                            ))}

                        </TextField>

                    </Grid>

                    <Grid size={{ xs:12, md:6 }}>

                        <TextField
                            fullWidth
                            type="number"
                            label="Display Order"
                            value={form.Order}
                            onChange={(e)=>
                                setForm({
                                    ...form,
                                    Order:e.target.value
                                })
                            }
                        />

                    </Grid>

                    <Grid size={{ xs:12 }}>

                        <TextField
                            fullWidth
                            label="Placeholder"
                            value={form.Placeholder}
                            onChange={(e)=>
                                setForm({
                                    ...form,
                                    Placeholder:e.target.value
                                })
                            }
                        />

                    </Grid>

                    <Grid size={{ xs:12 }}>

                        <TextField
                            fullWidth
                            label="Default Value"
                            value={form.DefaultValue}
                            onChange={(e)=>
                                setForm({
                                    ...form,
                                    DefaultValue:e.target.value
                                })
                            }
                        />

                    </Grid>

                    {(form.Type === "dropdown" ||
                      form.Type === "radio" ||
                      form.Type === "multiselect") && (

                        <Grid size={{ xs:12 }}>

                            <TextField
                                fullWidth
                                multiline
                                rows={3}
                                label="Options (comma separated)"
                                value={form.Options}
                                onChange={(e)=>
                                    setForm({
                                        ...form,
                                        Options:e.target.value
                                    })
                                }
                            />

                        </Grid>

                    )}

                    <Grid size={{ xs:12 }}>

                        <Divider />

                        <Typography
                            sx={{ mt:2, mb:2 }}
                            variant="subtitle2"
                        >
                            Validation
                        </Typography>

                    </Grid>

                    <Grid size={{ xs:4 }}>

                        <TextField
                            fullWidth
                            type="number"
                            label="Min"
                            value={form.ValidationMin}
                            onChange={(e)=>
                                setForm({
                                    ...form,
                                    ValidationMin:e.target.value
                                })
                            }
                        />

                    </Grid>

                    <Grid size={{ xs:4 }}>

                        <TextField
                            fullWidth
                            type="number"
                            label="Max"
                            value={form.ValidationMax}
                            onChange={(e)=>
                                setForm({
                                    ...form,
                                    ValidationMax:e.target.value
                                })
                            }
                        />

                    </Grid>

                    <Grid size={{ xs:4 }}>

                        <TextField
                            fullWidth
                            label="Regex"
                            value={form.ValidationRegex}
                            onChange={(e)=>
                                setForm({
                                    ...form,
                                    ValidationRegex:e.target.value
                                })
                            }
                        />

                    </Grid>

                    <Grid size={{ xs:12 }}>

                        <Divider />

                        <Typography
                            sx={{ mt:2, mb:2 }}
                            variant="subtitle2"
                        >
                            Conditional Visibility
                        </Typography>

                    </Grid>

                    <Grid size={{ xs:6 }}>

                        <TextField
                            fullWidth
                            label="Depends On Field"
                            value={form.VisibleField}
                            onChange={(e)=>
                                setForm({
                                    ...form,
                                    VisibleField:e.target.value
                                })
                            }
                        />

                    </Grid>

                    <Grid size={{ xs:6 }}>

                        <TextField
                            fullWidth
                            label="Equals"
                            value={form.VisibleEquals}
                            onChange={(e)=>
                                setForm({
                                    ...form,
                                    VisibleEquals:e.target.value
                                })
                            }
                        />

                    </Grid>

                    <Grid size={{ xs:12 }}>

                        <FormControlLabel
                            control={
                                <Switch
                                    checked={form.Required}
                                    onChange={(e)=>
                                        setForm({
                                            ...form,
                                            Required:e.target.checked
                                        })
                                    }
                                />
                            }
                            label="Required Field"
                        />

                    </Grid>

                </Grid>

            </DialogContent>

            <DialogActions>

                <Button onClick={onClose}>

                    Cancel

                </Button>

                <Button
                    variant="contained"
                    onClick={HandleSave}
                >

                    {question ? "Update" : "Create"}

                </Button>

            </DialogActions>

        </Dialog>

    );

}