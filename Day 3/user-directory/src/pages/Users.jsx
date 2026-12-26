import { useState, useRef } from "react";
import UserCard from "../components/UserCard";

function Users({ users, loading, error, retryRequest }) {
    const [search, setSearch] = useState("");
    const searchRef = useRef(null);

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
                        searchRef.current.focus();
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