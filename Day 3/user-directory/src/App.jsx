import { useState, useEffect } from "react";
import { Routes, Route } from "react-router";

import { ThemeContext } from "./context/ThemeContext";

import MainLayout from "./layouts/MainLayout";
import UsersLayout from "./layouts/UsersLayout";

import Home from "./pages/Home";
import Users from "./pages/Users";
import UserDetails from "./pages/UserDetails";
import AddUser from "./pages/AddUser";
import NotFound from "./pages/NotFound";

import { getUsers } from "./services/userService";

function App() {
    const [apiUsers, setApiUsers] = useState([]);
    const [addedUsers, setAddedUsers] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [theme, setTheme] = useState("light");
    const [retry, setRetry] = useState(0);

    useEffect(() => {
        let active = true;

        async function loadUsers() {
            try {
                const data = await getUsers();

                if (active) {
                    setApiUsers(data);
                }

            } catch (error) {
                if (active) {
                    setError(error.message);
                }

            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        loadUsers();

        return () => {
            active = false;
        };

    }, [retry]);

    function toggleTheme() {
        setTheme(prev =>
            prev === "light" ? "dark" : "light"
        );
    }

    function retryRequest() {
        setError("");
        setLoading(true);
        setRetry(prev => prev + 1);
    }

    function addUser(formData) {
        setAddedUsers(prev => [
            ...prev,
            {
                id: "local-" + (prev.length + 1),
                ...formData
            }
        ]);
    }

    const users = [...apiUsers, ...addedUsers];

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>

            <Routes>

                <Route path="/" element={<MainLayout />}>

                    <Route index element={<Home />} />

                    <Route path="users" element={<UsersLayout />}>

                        <Route
                            index
                            element={
                                <Users
                                    users={users}
                                    loading={loading}
                                    error={error}
                                    retryRequest={retryRequest}
                                />
                            }
                        />

                        <Route
                            path=":id"
                            element={
                                <UserDetails
                                    users={users}
                                    loading={loading}
                                    error={error}
                                />
                            }
                        />

                    </Route>

                    <Route
                        path="add-user"
                        element={
                            <AddUser onAddUser={addUser} />
                        }
                    />

                    <Route path="*" element={<NotFound />} />

                </Route>

            </Routes>

        </ThemeContext.Provider>
    );
}

export default App;