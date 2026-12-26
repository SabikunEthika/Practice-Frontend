import { Link } from "react-router";

function Home() {
    return (
        <section className="home">
            <h1>Welcome to User Directory</h1>

            <p>Browse, search and add users.</p>

            <Link to="/users">
                Explore Users
            </Link>
        </section>
    );
}

export default Home;