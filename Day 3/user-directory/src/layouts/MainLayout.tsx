import { useContext } from "react";
import { Outlet } from "react-router";
import { ThemeContext } from "../context/ThemeContext";
import Navbar from "../components/Navbar";

function MainLayout() {
    const context = useContext(ThemeContext);

    if (!context) {
        return null;
    }

    const { theme } = context;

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