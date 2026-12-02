import { Box } from "@mui/material";
import Hero from "../../Components/Hero";
import About from "./About";
import Services from "./Services";
import Gallery from "./Gallery";
import Contact from "./Contact";

export default function Home() {

    return (

        <Box>

         <Hero/>
         <About/>
         <Services/>
         <Gallery/>
         <Contact/>
        </Box>

    );

}