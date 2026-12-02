import { useMemo, useState } from "react";

import {
    Box,
    Container,
    Grid,
    Typography
} from "@mui/material";

import GalleryCard from "../../Components/GallaryCard";
import GalleryFilters from "../../Components/GallaryFilter";
import { gallery } from "../../Components/GalleryData";

import "./Gallery.css";

export default function Gallery() {
    const [selected, setSelected] = useState("All");

    const filtered = useMemo(() => {
        if (selected === "All") {
            return gallery;
        }

        return gallery.filter(
            (house) => house.category === selected
        );
    }, [selected]);

    return (
        <Box className="gallery-page">

            {/* =========================
                HERO
            ========================== */}

            <section className="gallery-hero">

                <Container maxWidth="lg">

                    <Box className="gallery-hero-content">

                        <Typography className="gallery-eyebrow">
                            OUR COLLECTION
                        </Typography>

                        <Typography
                            component="h1"
                            className="gallery-title"
                        >
                            Explore Beautiful
                            <span>House Designs</span>
                        </Typography>

                        <Typography className="gallery-description">
                            Discover modern, luxury and AI-inspired
                            home designs created for different
                            lifestyles, families and budgets.
                        </Typography>

                    </Box>

                </Container>

            </section>


            {/* =========================
                GALLERY
            ========================== */}

            <section className="gallery-section">

                <Container
                    maxWidth="xl"
                    className="gallery-container"
                >

                    {/* Header */}

                    <Box className="gallery-header">

                        <Box>

                            <Typography className="gallery-section-label">
                                FEATURED HOMES
                            </Typography>

                            <Typography
                                component="h2"
                                className="gallery-section-title"
                            >
                                Find Your Inspiration
                            </Typography>

                            <Typography className="gallery-section-text">
                                Explore our collection of house
                                designs and find a style that
                                fits your vision.
                            </Typography>

                        </Box>

                        <Box className="gallery-result-count">

                            <strong>
                                {filtered.length}
                            </strong>

                            <span>
                                {filtered.length === 1
                                    ? " Home"
                                    : " Homes"}
                            </span>

                        </Box>

                    </Box>


                    {/* Filters */}

                    <Box className="gallery-filters">
                        <GalleryFilters
                            selected={selected}
                            setSelected={setSelected}
                        />
                    </Box>


                    {/* Property Grid */}

                    {filtered.length > 0 ? (

                        <Grid
                            container
                            spacing={3}
                            className="gallery-grid"
                        >

                            {filtered.map((house) => (

                                <Grid
                                    key={house.id}
                                    size={{
                                        xs: 12,
                                        sm: 6,
                                        md: 4
                                    }}
                                    className="gallery-grid-item"
                                >

                                    <GalleryCard
                                        house={house}
                                    />

                                </Grid>

                            ))}

                        </Grid>

                    ) : (

                        <Box className="gallery-empty">

                            <Typography
                                component="h3"
                                className="gallery-empty-title"
                            >
                                No homes found
                            </Typography>

                            <Typography className="gallery-empty-text">
                                There are currently no designs
                                available in this category.
                            </Typography>

                        </Box>

                    )}

                </Container>

            </section>


            {/* =========================
                CTA
            ========================== */}

            <section className="gallery-cta">

                <Container maxWidth="md">

                    <Box className="gallery-cta-content">

                        <Typography className="gallery-cta-label">
                            YOUR DREAM HOME STARTS HERE
                        </Typography>

                        <Typography
                            component="h2"
                            className="gallery-cta-title"
                        >
                            Ready to create your dream home?
                        </Typography>

                        <Typography className="gallery-cta-text">
                            Use our platform to explore ideas,
                            discover designs and turn your vision
                            into a home.
                        </Typography>

                    </Box>

                </Container>

            </section>

        </Box>
    );
}