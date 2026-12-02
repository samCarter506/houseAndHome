import {
    Box,
    Card,
    CardContent,
    Typography
} from "@mui/material";

import "./ServiceCard.css";

export default function ServiceCard({
    icon,
    title,
    description
}) {
    return (
        <Card className="service-card">
            <CardContent className="service-card-content">

                {/* Icon */}
                <Box className="service-icon">
                    {icon}
                </Box>

                {/* Title */}
                <Typography
                    component="h3"
                    className="service-title"
                >
                    {title}
                </Typography>

                {/* Description */}
                <Typography
                    component="p"
                    className="service-description"
                >
                    {description}
                </Typography>

                {/* Bottom Accent */}
                <Box className="service-accent" />

            </CardContent>
        </Card>
    );
}

