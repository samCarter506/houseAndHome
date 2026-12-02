import {

    Typography,

    Divider,

    List,

    Paper,

    Box,

    Button,

    IconButton

} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
export default function SectionPanel({

    sections,

    selected,

    selectedTemplate,

    onSelect,

    onAdd,

    onEdit,

    onDelete

}) {

    return (

        <>

            <Box

                sx={{

                    display: "flex",

                    justifyContent: "space-between",

                    alignItems: "center",

                    mb: 2

                }}

            >

                <Typography

                    variant="h6"

                    fontWeight={700}

                >

                    Sections

                </Typography>
                <Button
                    size="small"
                    startIcon={<AddIcon />}
                    variant="contained"
                    disabled={!selectedTemplate}
                    onClick={onAdd}
                >
                    Add
                </Button>

            </Box>

            <Divider sx={{ mb: 2 }} />

            <List sx={{ p: 0 }}>

                {sections.map(section => (

                    <Paper

                        key={section._id}

                        sx={{

                            p: 2,

                            mb: 2,

                            cursor: "pointer",

                            border: selected === section._id
                                ? "2px solid #2196F3"
                                : "1px solid #ddd"

                        }}

                        onClick={() => onSelect(section._id)}

                    >

                        <Box

                            sx={{

                                display: "flex",

                                justifyContent: "space-between",

                                alignItems: "center"

                            }}

                        >

                            <Box>

                                <Typography fontWeight={700}>

                                    {section.Name}

                                </Typography>

                                <Typography

                                    variant="body2"

                                    color="text.secondary"

                                >

                                    {section.Description}

                                </Typography>

                            </Box>

                            <Box>

                                <IconButton

                                    onClick={(e) => {

                                        e.stopPropagation();

                                        onEdit(section);

                                    }}

                                >

                                    <EditIcon />

                                </IconButton>

                                <IconButton

                                    color="error"

                                    onClick={(e) => {

                                        e.stopPropagation();

                                        onDelete(section);

                                    }}

                                >

                                    <DeleteIcon />

                                </IconButton>

                            </Box>

                        </Box>

                    </Paper>

                ))}

            </List>

        </>

    );

}