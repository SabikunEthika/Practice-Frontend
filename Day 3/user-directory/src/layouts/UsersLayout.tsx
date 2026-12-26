import { Outlet } from "react-router";

function UsersLayout() {
    return (
        <section>
            <h2>Users</h2>

            <Outlet />
        </section>
    );
}

export default UsersLayout;