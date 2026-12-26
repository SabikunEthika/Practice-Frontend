import { useParams, Link } from "react-router";
import type { User } from "../types/user";

interface UserDetailsProps {
    users: User[];
    loading: boolean;
    error: string;
}

function UserDetails({
    users,
    loading,
    error
}: UserDetailsProps) {

    const { id } = useParams();

    const user = users.find(
        user => String(user.id) === id
    );

    if (loading && !user) {
        return <p>Loading...</p>;
    }

    if (error && !user) {
        return <p>{error}</p>;
    }

    if (!user) {
        return <p>User not found.</p>;
    }

    return (
        <article className="user-card">
            <h2>{user.name}</h2>

            <p>Email: {user.email}</p>
            <p>Phone: {user.phone}</p>

            <Link to="/users">
                Back to Users
            </Link>
        </article>
    );
}

export default UserDetails;