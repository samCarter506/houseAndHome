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

const EmptySection = {
    Name: "",
    Description: "",
    Order: 1,
    Active: true
};

export default function SectionDialog({

    open,
    onClose,
    onSave,
    section

}) {

    const [form, setForm] = useState(EmptySection);

    useEffect(() => {

        if (!open) return;
        console.log("Section is the dialog passed: ",section)
        if (section) {

            setForm({

                Name: section.Name || "",
                Description: section.Description || "",
                Order: section.Order || 1,
                Active: section.Active ?? true

            });

        }
        else {

            setForm(EmptySection);

        }

    }, [section, open]);

    const HandleChange = (e) => {

        const { name, value } = e.target;

        setForm(prev => ({

            ...prev,

            [name]: value

        }));

    };

    return (

        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="sm"
        >

            <DialogTitle>

                {section ? "Edit Section" : "New Section"}

            </DialogTitle>

            <DialogContent>

                <Stack
                    spacing={3}
                    sx={{ mt: 2 }}
                >

                    <TextField
                        label="Section Name"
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
                        rows={3}
                        fullWidth
                    />

                    <TextField
                        label="Display Order"
                        type="number"
                        name="Order"
                        value={form.Order}
                        onChange={HandleChange}
                    />
          
                    <FormControlLabel
                        control={
                            <Switch
                                checked={form.Active}
                                onChange={(e) =>
                                    setForm(prev => ({
                                        ...prev,
                                        Active: e.target.checked
                                    }))
                                }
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

                    onClick={() => onSave(form)}

                >

                    {section ? "Update" : "Create"}

                </Button>

            </DialogActions>

        </Dialog>

    );

}