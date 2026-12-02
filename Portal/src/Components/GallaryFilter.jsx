import {
    Box,
    Chip,
    Stack
} from "@mui/material";

const categories = [
    "All",
    "Modern",
    "Luxury",
    "Minimalist",
    "Contemporary",
    "Farmhouse",
    "Scandinavian",
    "Industrial",
    "Tiny House"
];

export default function GalleryFilter({
    selected,
    setSelected
}) {

    return (

        <Box
            sx={{
                overflowX: "auto",
                pb: 1,

                "&::-webkit-scrollbar": {
                    display: "none"
                },

                scrollbarWidth: "none"
            }}
        >

            <Stack
                direction="row"
                spacing={1.5}
                justifyContent={{
                    xs: "flex-start",
                    md: "center"
                }}
                sx={{
                    minWidth: "max-content",
                    px: {
                        xs: 1,
                        md: 0
                    }
                }}
            >

                {categories.map((category) => (

                    <Chip
                        key={category}
                        label={category}
                        clickable
                        onClick={() => setSelected(category)}
                        color={
                            selected === category
                                ? "primary"
                                : "default"
                        }
                        sx={{
                            px: 1,
                            py: 2.8,
                            fontSize: "0.95rem",
                            fontWeight: 600,
                            borderRadius: 10,
                            transition: ".3s",

                            "&:hover": {
                                transform: "translateY(-2px)"
                            }
                        }}
                    />

                ))}

            </Stack>

        </Box>

    );

}