import { useEffect, useState } from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button,
    Stack,
    FormControlLabel,
    Switch
} from "@mui/material";

const emptyTemplate = {
    Name: "",
    Description: "",
    Active: true
};

export default function TemplateDialog({
    open,
    onClose,
    onSave,
    template
}) {

    const [form, setForm] = useState(emptyTemplate);

    useEffect(() => {

        if (!open) return;

        if (template) {
            setForm({
                Name: template.Name || "",
                Description: template.Description || "",
                Active: template.Active ?? true
            });

        } else {

            setForm(emptyTemplate);

        }

    }, [template, open]);

    const HandleChange = (e) => {

        const { name, value } = e.target;

        setForm(prev => ({
            ...prev,
            [name]: value
        }));

    };

    const HandleSwitch = (e) => {

        setForm(prev => ({
            ...prev,
            Active: e.target.checked
        }));

    };

    const HandleSave = () => {

        onSave(form);

    };

    return (

        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="sm"
            fullWidth
        >

            <DialogTitle>

                {template ? "Edit Template" : "New Template"}

            </DialogTitle>

            <DialogContent>

                <Stack
                    spacing={3}
                    sx={{ mt: 2 }}
                >

                    <TextField
                        label="Template Name"
                        name="Name"
                        value={form.Name}
                        onChange={HandleChange}
                        fullWidth
                    />

                    <TextField
                        label="Description"
                        name="Description"
                        value={form.Description}
                        onChange={HandleChange}
                        multiline
                        rows={4}
                        fullWidth
                    />

                    <FormControlLabel
                        control={
                            <Switch
                                checked={form.Active}
                                onChange={HandleSwitch}
                            />
                        }
                        label="Active"
                    />

                </Stack>

            </DialogContent>

            <DialogActions>

                <Button onClick={onClose}>
                    Cancel
                </Button>

                <Button
                    variant="contained"
                    onClick={HandleSave}
                >
                    {template ? "Update" : "Create"}
                </Button>

            </DialogActions>

        </Dialog>

    );

}