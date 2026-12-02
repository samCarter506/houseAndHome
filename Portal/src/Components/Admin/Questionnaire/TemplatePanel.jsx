import {
    List,
    Typography,
    Divider,
    IconButton,
    Paper,
    Box
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

export default function TemplatePanel({

    templates = [],
    selected,
    onSelect,
    onEdit,
    onDelete

}) {

    return (

        <>

            <Typography
                variant="h6"
                mb={2}
                fontWeight={700}
            >
                Templates
            </Typography>

            <Divider sx={{ mb: 2 }} />

            <List sx={{ p: 0 }}>

                {templates.map((template) => (

                    <Paper

                        key={template._id}

                        elevation={selected === template._id ? 6 : 1}

                        onClick={() => onSelect(template._id)}

                        sx={{

                            p: 2,

                            mb: 2,

                            borderRadius: 3,

                            cursor: "pointer",

                            border:
                                selected === template._id
                                    ? "2px solid #2196F3"
                                    : "1px solid #E0E0E0",

                            transition: ".25s",

                            "&:hover": {

                                boxShadow: 6,

                                borderColor: "#2196F3"

                            }

                        }}

                    >

                        <Box

                            sx={{

                                display: "flex",

                                justifyContent: "space-between",

                                alignItems: "flex-start",

                                gap: 1

                            }}

                        >

                            <Box sx={{ flex: 1 }}>

                                <Typography
                                    fontWeight={700}
                                >
                                    {template.Name}
                                </Typography>

                                <Typography

                                    variant="body2"

                                    color="text.secondary"

                                    sx={{
                                        mt: .5
                                    }}

                                >

                                    {template.Description}

                                </Typography>

                            </Box>

                            <Box
                                sx={{
                                    display: "flex",
                                    flexShrink: 0
                                }}
                            >

                                <IconButton

                                    size="small"

                                    onClick={(e) => {

                                        e.stopPropagation();

                                        onEdit(template);

                                    }}

                                >

                                    <EditIcon
                                        fontSize="small"
                                    />

                                </IconButton>

                                <IconButton

                                    size="small"

                                    color="error"

                                    onClick={(e) => {

                                        e.stopPropagation();

                                        onDelete(template);

                                    }}

                                >

                                    <DeleteIcon
                                        fontSize="small"
                                    />

                                </IconButton>

                            </Box>

                        </Box>

                    </Paper>

                ))}

            </List>

        </>

    );

}