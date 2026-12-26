import { useContext } from "react";
import { Outlet } from "react-router";
import { ThemeContext } from "../context/ThemeContext";
import Navbar from "../components/Navbar";

function MainLayout() {
    const { theme } = useContext(ThemeContext);

    return (
        <div className={`app ${theme}`}>
            <Navbar />

            <main>
                <Outlet />
            </main>

            <footer>
                © 2026 User Directory
            </footer>
        </div>
    );
}

export default MainLayout;