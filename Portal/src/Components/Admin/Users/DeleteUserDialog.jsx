import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogContentText,
    DialogActions,
    Button,
    Typography
} from "@mui/material";

import * as UserApi from "../../../Services/UsersApi";

export default function DeleteUserDialog({

    open,

    user,

    onClose,

    onDeleted

}) {

    async function HandleDelete() {

        try {

            if (!user) return;

            await UserApi.DeleteUser(user._id);

            if (onDeleted) {

                onDeleted();

            }

        }

        catch (err) {

            console.error(err);

            alert("Failed to delete user.");

        }

    }

    return (

        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="xs"
            fullWidth
        >

            <DialogTitle>

                Delete User

            </DialogTitle>

            <DialogContent>

                <DialogContentText>

                    Are you sure you want to delete this user?

                </DialogContentText>

                {user && (

                    <Typography
                        mt={2}
                        fontWeight={600}
                    >

                        {user.FirstName} {user.LastName}

                    </Typography>

                )}

            </DialogContent>

            <DialogActions>

                <Button
                    onClick={onClose}
                >

                    Cancel

                </Button>

                <Button
                    variant="contained"
                    color="error"
                    onClick={HandleDelete}
                >

                    Delete

                </Button>

            </DialogActions>

        </Dialog>

    );

}