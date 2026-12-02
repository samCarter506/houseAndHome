import { Outlet, useLocation } from "react-router-dom";
import { Box, Toolbar } from "@mui/material";

import Sidebar from "../Components/Admin/Sidebar";
import Navbar from "../Components/Admin/Navbar";

const drawerWidth = 270;

export default function MainLayout() {

    const location = useLocation();

    const isAdmin = location.pathname.startsWith("/admin");

    return (

        <Box sx={{ display: "flex" }}>

            <Navbar
                drawerWidth={drawerWidth}
                isAdmin={isAdmin}
            />

            <Sidebar
                drawerWidth={drawerWidth}
                isAdmin={isAdmin}
            />

            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    bgcolor: "#F4F7FC",
                    minHeight: "100vh",
                    p: 3
                }}
            >

                <Toolbar />

                <Outlet />

            </Box>

        </Box>

    );

}