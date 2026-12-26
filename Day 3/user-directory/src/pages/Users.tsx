import { useState, useRef } from "react";
import UserCard from "../components/UserCard";
import type { User } from "../types/user";

interface UsersProps {
    users: User[];
    loading: boolean;
    error: string;
    retryRequest: () => void;
}

function Users({
    users,
    loading,
    error,
    retryRequest
}: UsersProps) {

    const [search, setSearch] = useState("");
    const searchRef = useRef<HTMLInputElement>(null);

    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(
            search.toLowerCase()
        )
    );

    return (
        <>
            <form onSubmit={event => event.preventDefault()}>

                <label htmlFor="search">
                    Search Users
                </label>

                <input
                    id="search"
                    ref={searchRef}
                    value={search}
                    onChange={event =>
                        setSearch(event.target.value)
                    }
                    placeholder="Search by name"
                />

                <button
                    type="button"
                    onClick={() => {
                        setSearch("");

                        if (searchRef.current) {
                            searchRef.current.focus();
                        }
                    }}
                >
                    Clear
                </button>

            </form>

            {loading && <p>Loading users...</p>}

            {error && (
                <div>
                    <p>Error: {error}</p>

                    <button onClick={retryRequest}>
                        Retry
                    </button>
                </div>
            )}

            {!loading && (!error || users.length > 0) && (
                <>
                    <p>{filteredUsers.length} users found</p>

                    {filteredUsers.length === 0 && (
                        <p>No matching users found.</p>
                    )}

                    <section className="user-grid">
                        {filteredUsers.map(user => (
                            <UserCard
                                key={user.id}
                                user={user}
                            />
                        ))}
                    </section>
                </>
            )}
        </>
    );
}

export default Users;