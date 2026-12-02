import { Link } from "react-router-dom";

import {
    Box,
    Container,
    Grid,
    Typography,
    Stack,
    TextField,
    Button,
    IconButton,
    Divider
} from "@mui/material";

import HomeIcon from "@mui/icons-material/Home";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import FacebookIcon from "@mui/icons-material/Facebook";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import InstagramIcon from "@mui/icons-material/Instagram";
import XIcon from "@mui/icons-material/X";

import "./Footer.css";

export default function Footer() {

    const quickLinks = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "Services", path: "/services" },
        { name: "Gallery", path: "/gallery" },
        { name: "Contact", path: "/contact" }
    ];

    const services = [
        "AI House Recommendations",
        "House Concepts",
        "Interior Inspiration",
        "Budget Planning",
        "Download Reports"
    ];

    const socialLinks = [
        {
            icon: <FacebookIcon />,
            label: "Facebook",
            url: "#"
        },
        {
            icon: <InstagramIcon />,
            label: "Instagram",
            url: "#"
        },
        {
            icon: <LinkedInIcon />,
            label: "LinkedIn",
            url: "#"
        },
        {
            icon: <XIcon />,
            label: "X",
            url: "#"
        }
    ];

    return (

        <Box component="footer" className="footer">

            <Container maxWidth="xl">

                {/* Main Footer */}

                <Grid
                    container
                    spacing={{ xs: 5, md: 6 }}
                    className="footer-main"
                >

                    {/* Company */}

                    <Grid
                        size={{
                            xs: 12,
                            md: 4
                        }}
                    >

                        <div className="footer-brand">

                            <HomeIcon className="footer-brand-icon" />

                            <Typography
                                variant="h5"
                                className="footer-brand-name"
                            >
                                House & Home
                            </Typography>

                        </div>

                        <Typography className="footer-description">

                            House & Home,
                            modern architecture and smart planning to help
                            families design their dream homes with confidence.

                        </Typography>

                        {/* Social Media */}

                        <div className="footer-socials">

                            {socialLinks.map((social) => (

                                <IconButton
                                    key={social.label}
                                    component="a"
                                    href={social.url}
                                    aria-label={social.label}
                                    className="social-button"
                                >
                                    {social.icon}
                                </IconButton>

                            ))}

                        </div>

                    </Grid>


                    {/* Quick Links */}

                    <Grid
                        size={{
                            xs: 12,
                            sm: 6,
                            md: 2
                        }}
                    >

                        <Typography className="footer-heading">
                            Quick Links
                        </Typography>

                        <Stack spacing={1.5}>

                            {quickLinks.map((item) => (

                                <Link
                                    key={item.name}
                                    to={item.path}
                                    className="footer-link"
                                >
                                    {item.name}
                                </Link>

                            ))}

                        </Stack>

                    </Grid>


                    {/* Services */}

                    <Grid
                        size={{
                            xs: 12,
                            sm: 6,
                            md: 3
                        }}
                    >

                        <Typography className="footer-heading">
                            Our Services
                        </Typography>

                        <Stack spacing={1.5}>

                            {services.map((service) => (

                                <Typography
                                    key={service}
                                    className="footer-service"
                                >
                                    {service}
                                </Typography>

                            ))}

                        </Stack>

                    </Grid>


                    {/* Contact */}

                    <Grid
                        size={{
                            xs: 12,
                            md: 3
                        }}
                    >

                        <Typography className="footer-heading">
                            Contact Us
                        </Typography>

                        <Stack spacing={2}>

                            {/* Location */}

                            <div className="contact-item">

                                <LocationOnIcon />

                                <Typography>
                                    Kroonstad, Free State
                                </Typography>

                            </div>


                            {/* Phone */}

                            <a
                                href="tel:+27111234567"
                                className="contact-link"
                            >

                                <PhoneIcon />

                                <Typography>
                                    +27 11 123 4567
                                </Typography>

                            </a>


                            {/* Email */}

                            <a
                                href="mailto:info@houseandhome.co.za"
                                className="contact-link"
                            >

                                <EmailIcon />

                                <Typography>
                                    info@houseandhome.co.za
                                </Typography>

                            </a>

                        </Stack>

                    </Grid>

                </Grid>


                {/* Newsletter */}

                <Divider className="footer-divider" />

                <Box className="newsletter">

                    <Typography
                        variant="h5"
                        className="newsletter-title"
                    >
                        Stay Updated
                    </Typography>

                    <Typography className="newsletter-description">

                        Subscribe for home design tips and new house plans.

                    </Typography>

                    <Stack
                        direction={{
                            xs: "column",
                            sm: "row"
                        }}
                        spacing={2}
                        className="newsletter-form"
                    >

                        <TextField
                            fullWidth
                            type="email"
                            placeholder="Enter your email"
                            variant="outlined"
                            className="newsletter-input"
                        />

                        <Button
                            variant="contained"
                            className="subscribe-button"
                        >
                            Subscribe
                        </Button>

                    </Stack>

                </Box>


                {/* Bottom Section */}

                <Divider className="footer-divider" />

                <Box className="footer-bottom">

                    <Typography className="copyright">

                        © {new Date().getFullYear()} House & Home.
                        All Rights Reserved.

                    </Typography>

                    <Typography className="powered-by">

                        Designed with React & Material UI

                    </Typography>

                </Box>

            </Container>

        </Box>
    );
}