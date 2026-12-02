import {
    Avatar,
    Box,
    Chip,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Button,
    Divider,
    Grid,
    Stack,
    Typography
} from "@mui/material";

import PersonIcon from "@mui/icons-material/Person";

export default function ViewUserDialog({

    open,

    user,

    onClose

}) {
    console.log("this users: ",user)
    if (!user)
        return null;

    return (

        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="md"
        >

            <DialogTitle>

                User Details

            </DialogTitle>

            <DialogContent>

                <Stack
                    alignItems="center"
                    spacing={2}
                    mb={4}
                >

                    <Avatar
                        sx={{
                            width: 90,
                            height: 90,
                            bgcolor: "primary.main"
                        }}
                    >

                        <PersonIcon
                            sx={{
                                fontSize: 45
                            }}
                        />

                    </Avatar>

                    <Typography
                        variant="h5"
                        fontWeight={700}
                    >

                        {user.FirstName} {user.LastName}

                    </Typography>

                    <Chip

                        label={
                            user.Active
                                ? "Active"
                                : "Inactive"
                        }

                        color={
                            user.Active
                                ? "success"
                                : "default"
                        }

                    />

                </Stack>

                <Divider sx={{ mb: 3 }} />

                <Grid
                    container
                    spacing={3}
                >

                    <Grid size={{ xs: 12, md: 6 }}>

                        <Typography
                            variant="subtitle2"
                            color="text.secondary"
                        >

                            User ID

                        </Typography>

                        <Typography>

                            {user.UserID}

                        </Typography>

                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>

                        <Typography
                            variant="subtitle2"
                            color="text.secondary"
                        >

                            Email

                        </Typography>

                        <Typography>

                            {user.Email}

                        </Typography>

                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>

                        <Typography
                            variant="subtitle2"
                            color="text.secondary"
                        >

                            First Name

                        </Typography>

                        <Typography>

                            {user.FirstName}

                        </Typography>

                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>

                        <Typography
                            variant="subtitle2"
                            color="text.secondary"
                        >

                            Last Name

                        </Typography>

                        <Typography>

                            {user.LastName}

                        </Typography>

                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>

                        <Typography
                            variant="subtitle2"
                            color="text.secondary"
                        >

                            Role(s)

                        </Typography>

                        <Stack
                            direction="row"
                            spacing={1}
                            mt={1}
                            flexWrap="wrap"
                        >

                            {

                            

                                    <Chip

                                        key={user.Role}

                                        label={user.Role}

                                        color="primary"

                                        size="small"

                                    />

                                

                            }

                        </Stack>

                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>

                        <Typography
                            variant="subtitle2"
                            color="text.secondary"
                        >

                            Created

                        </Typography>

                        <Typography>

                            {

                                user.createdAt

                                    ? new Date(
                                        user.createdAt
                                    ).toLocaleString()

                                    : "-"

                            }

                        </Typography>

                    </Grid>

                    <Grid size={{ xs: 12 }}>

                        <Typography
                            variant="subtitle2"
                            color="text.secondary"
                        >

                            Last Updated

                        </Typography>

                        <Typography>

                            {

                                user.updatedAt

                                    ? new Date(
                                        user.updatedAt
                                    ).toLocaleString()

                                    : "-"

                            }

                        </Typography>

                    </Grid>

                </Grid>

            </DialogContent>

            <DialogActions>

                <Button
                    variant="contained"
                    onClick={onClose}
                >

                    Close

                </Button>

            </DialogActions>

        </Dialog>

    );

}