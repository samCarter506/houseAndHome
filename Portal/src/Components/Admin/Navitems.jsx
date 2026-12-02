import {

    ListItemButton,
    ListItemIcon,
    ListItemText

} from "@mui/material";

import { NavLink } from "react-router-dom";

export default function NavItem({

    icon,

    title,

    to

}) {

    return (

        <ListItemButton

            component={NavLink}

            to={to}

            sx={{

                mx: 2,

                mb: 1,

                borderRadius: 3,

                color: "#ECEFF1",

                "&.active": {

                    bgcolor: "#2196F3",

                    color: "#fff"

                },

                "&:hover": {

                    bgcolor: "rgba(255,255,255,.08)"

                }

            }}

        >

            <ListItemIcon sx={{ color: "inherit" }}>

                {icon}

            </ListItemIcon>

            <ListItemText primary={title} />

        </ListItemButton>

    );

}