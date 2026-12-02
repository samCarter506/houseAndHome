import { useEffect, useState } from "react";

import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Grid,
    TextField,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    CircularProgress
} from "@mui/material";

import * as UserApi from "../../../Services/UsersApi";

export default function UserDialog({

    open,
    user,

    
    onClose,

    onSaved

}) {

    const [saving, setSaving] = useState(false);

    const [form, setForm] = useState({

        UserID: "",

        FirstName: "",

        LastName: "",

        Email: "",

        Password: "",

        Role: ""

    });

    useEffect(() => {

        if (user) {

            setForm({

                UserID: user.UserID || "",

                FirstName: user.FirstName || "",

                LastName: user.LastName || "",

                Email: user.Email || "",

                Password: "",

                Role:
                    user.UserGroup?.[0]?.Role || ""

            });

        }
        else {

            setForm({

                UserID: "",

                FirstName: "",

                LastName: "",

                Email: "",

                Password: "",

                Role: ""

            });

        }

    }, [user]);

    function HandleChange(e) {

        setForm(prev => ({

            ...prev,

            [e.target.name]: e.target.value

        }));

    }

    async function HandleSave() {

        try {

            setSaving(true);

            if (user) {

                await UserApi.UpdateUser(
                    user._id,
                    form
                );

            }
            else {

                await UserApi.CreateUser(form);

            }

            onSaved();

        }

        catch (err) {

            console.error(err);

        }

        finally {

            setSaving(false);

        }

    }

    return (

        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="md"
        >

            <DialogTitle>

                {

                    user

                        ? "Edit User"

                        : "Create User"

                }

            </DialogTitle>

            <DialogContent>

                <Grid
                    container
                    spacing={2}
                    mt={1}
                >

                    <Grid size={{ xs: 12, md: 6 }}>

                        <TextField
                            fullWidth
                            label="User ID"
                            name="UserID"
                            value={form.UserID}
                            onChange={HandleChange}
                        />

                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>

                        <TextField
                            fullWidth
                            label="Email"
                            name="Email"
                            value={form.Email}
                            onChange={HandleChange}
                        />

                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>

                        <TextField
                            fullWidth
                            label="First Name"
                            name="FirstName"
                            value={form.FirstName}
                            onChange={HandleChange}
                        />

                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>

                        <TextField
                            fullWidth
                            label="Last Name"
                            name="LastName"
                            value={form.LastName}
                            onChange={HandleChange}
                        />

                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>

                        <TextField
                            fullWidth
                            label="Password"
                            type="password"
                            name="Password"
                            value={form.Password}
                            onChange={HandleChange}
                            helperText={
                                user
                                    ? "Leave blank to keep current password"
                                    : ""
                            }
                        />

                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>

                        <FormControl fullWidth>

                            <InputLabel>

                                Role

                            </InputLabel>

                            <Select
                                label="Role"
                                name="Role"
                                value={form.Role}
                                onChange={HandleChange}
                            >

                                <MenuItem value="Admin">

                                    Admin

                                </MenuItem>

                                <MenuItem value="Client">

                                    Client

                                </MenuItem>

                            </Select>

                        </FormControl>

                    </Grid>

                </Grid>

            </DialogContent>

            <DialogActions>

                <Button
                    onClick={onClose}
                >

                    Cancel

                </Button>

                <Button
                    variant="contained"
                    onClick={HandleSave}
                    disabled={saving}
                >

                    {

                        saving

                            ? <CircularProgress size={22} />

                            : "Save"

                    }

                </Button>

            </DialogActions>

        </Dialog>

    );

}