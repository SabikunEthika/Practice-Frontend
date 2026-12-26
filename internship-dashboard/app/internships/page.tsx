import InternshipList from "../../components/InternshipList";

export default function InternshipsPage() {
    return (
        <section>

            <h1 className="text-3xl font-bold mb-3">
                Available Internships
            </h1>

            <p className="mb-6 text-slate-600 dark:text-slate-300">
                Sample opportunities for learning and demonstration.
            </p>

            <InternshipList />

        </section>
    );
}