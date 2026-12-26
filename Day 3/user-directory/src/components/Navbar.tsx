import { useContext } from "react";
import { NavLink } from "react-router";
import { ThemeContext } from "../context/ThemeContext";

function Navbar() {
    const context = useContext(ThemeContext);

    if (!context) {
        return null;
    }

    const { theme, toggleTheme } = context;

    return (
        <nav>
            <h1>User Directory</h1>

            <div className="nav-links">
                <NavLink to="/" end>Home</NavLink>
                <NavLink to="/users">Users</NavLink>
                <NavLink to="/add-user">Add User</NavLink>
            </div>

            <button onClick={toggleTheme}>
                {theme === "light" ? "Dark Mode" : "Light Mode"}
            </button>
        </nav>
    );
}

export default Navbar;