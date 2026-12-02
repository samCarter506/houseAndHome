import {
    Box,
    Button,
    Card,
    CardContent,
    CardMedia,
    Chip,
    IconButton,
    Typography
} from "@mui/material";

import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import BedIcon from "@mui/icons-material/Bed";
import BathtubIcon from "@mui/icons-material/Bathtub";
import GarageIcon from "@mui/icons-material/Garage";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import "./GalleryCard.css";

export default function GalleryCard({ house }) {
    return (
        <Card className="gallery-card">

            {/* Image */}
            <Box className="gallery-image-wrapper">

                <CardMedia
                    component="img"
                    className="house-image"
                    image={house.image}
                    alt={house.title || "Modern house design"}
                    loading="lazy"
                    decoding="async"
                />

                <Box className="gallery-image-overlay" />

                {house.badge && (
                    <Chip
                        label={house.badge}
                        size="small"
                        className="house-badge"
                    />
                )}

                <IconButton
                    className="favorite-button"
                    aria-label={`Add ${house.title} to favorites`}
                >
                    <FavoriteBorderIcon />
                </IconButton>

                <Box className="image-view-label">
                    View Design
                    <ArrowForwardIcon />
                </Box>

            </Box>


            {/* Content */}
            <CardContent className="gallery-card-content">

                <Typography
                    component="span"
                    className="house-category"
                >
                    {house.category}
                </Typography>

                <Typography
                    component="h3"
                    className="house-title"
                >
                    {house.title}
                </Typography>


                {/* Features */}
                <Box className="house-features">

                    <Box className="house-feature">
                        <Box className="feature-icon-wrapper">
                            <BedIcon />
                        </Box>

                        <Box>
                            <Typography className="feature-value">
                                {house.bedrooms}
                            </Typography>

                            <Typography className="feature-label">
                                Bedrooms
                            </Typography>
                        </Box>
                    </Box>


                    <Box className="house-feature">
                        <Box className="feature-icon-wrapper">
                            <BathtubIcon />
                        </Box>

                        <Box>
                            <Typography className="feature-value">
                                {house.bathrooms}
                            </Typography>

                            <Typography className="feature-label">
                                Bathrooms
                            </Typography>
                        </Box>
                    </Box>


                    <Box className="house-feature">
                        <Box className="feature-icon-wrapper">
                            <GarageIcon />
                        </Box>

                        <Box>
                            <Typography className="feature-value">
                                {house.garage}
                            </Typography>

                            <Typography className="feature-label">
                                Garage
                            </Typography>
                        </Box>
                    </Box>

                </Box>


                {/* Button */}
                <Button
                    fullWidth
                    variant="outlined"
                    endIcon={<ArrowForwardIcon />}
                    className="view-details-button"
                    aria-label={`View details for ${house.title}`}
                >
                    View Details
                </Button>

            </CardContent>

        </Card>
    );
}