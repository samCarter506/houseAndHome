import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Typography,
    Stack
} from "@mui/material";

import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";

export default function SaveDraftDialog({

    open,

    onClose,

    onContinue

}) {

    return (

        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="xs"
            fullWidth
        >

            <DialogTitle>

                Draft Saved

            </DialogTitle>

            <DialogContent>

                <Stack
                    spacing={2}
                    alignItems="center"
                    sx={{ py: 2 }}
                >

                    <CheckCircleRoundedIcon
                        color="success"
                        sx={{ fontSize: 70 }}
                    />

                    <Typography
                        align="center"
                    >

                        Your questionnaire has been saved successfully.

                    </Typography>

                    <Typography
                        align="center"
                        color="text.secondary"
                        variant="body2"
                    >

                        You can continue later from where you left off.

                    </Typography>

                </Stack>

            </DialogContent>

            <DialogActions>

                <Button
                    variant="contained"
                    onClick={onContinue}
                >

                    Continue

                </Button>

            </DialogActions>

        </Dialog>

    );

}