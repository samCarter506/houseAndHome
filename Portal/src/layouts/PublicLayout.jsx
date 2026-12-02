import { Outlet } from "react-router-dom";
import PublicNavbar from "../Components/Public/NavBar";
import Footer from "../Components/Public/Footer";
import { Box } from "@mui/material";

export default function PublicLayout() {
    return (
        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                flexDirection: "column",
                bgcolor: "#F8FAFC"
            }}
        >
            <PublicNavbar />

            <Box
                component="main"
                sx={{
                    flex: 1
                }}
            >
                <Outlet />
            </Box>

            <Footer />
        </Box>
    );
}