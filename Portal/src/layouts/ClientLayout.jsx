import { Outlet } from "react-router-dom";

import Navbar from "../Components/Client/Navbar";
import Footer from "../Components/Client/Footer";

export default function ClientLayout() {

    return (

        <>

            <Navbar />

            <main>

                <Outlet />

            </main>

            <Footer />

        </>

    );

}