import { Link } from "react-router";
import type { User } from "../types/user";

interface UserCardProps {
    user: User;
}

function UserCard({ user }: UserCardProps) {
    return (
        <article className="user-card">
            <h2>{user.name}</h2>
            <p>{user.email}</p>
            <p>{user.phone}</p>

            <Link to={`/users/${user.id}`}>
                View Details
            </Link>
        </article>
    );
}

export default UserCard;