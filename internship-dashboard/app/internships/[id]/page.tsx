import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getInternships } from "../../../services/internshipService";
import ApplicationForm from "../../../components/ApplicationForm";

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function InternshipDetails({
    params
}: PageProps) {

    const { id } = await params;

    const internships = await getInternships();

    const internship = internships.find(
        item => String(item.id) === id
    );

    if (!internship) {
        notFound();
    }

    return (
        <article className="max-w-2xl mx-auto bg-white dark:bg-slate-800 rounded-xl shadow p-6">

            <Link
                href="/internships"
                className="text-blue-700 dark:text-blue-300 underline"
            >
                Back to Internships
            </Link>

            <Image
                src={internship.image}
                alt={`Sample contact: ${internship.contact}`}
                width={100}
                height={100}
                className="rounded-full my-5"
            />

            <h1 className="text-3xl font-bold mb-4">
                {internship.title}
            </h1>

            <p className="mb-2">
                Company: {internship.company}
            </p>

            <p className="mb-6">
                Example contact: {internship.contact}
            </p>

            <p className="mb-6">
                This is a fictional internship opportunity.
                Submit a practice application to learn how
                the application process works.
            </p>

            <h2 className="text-xl font-bold">
                Application Form
            </h2>

            <ApplicationForm internship={internship} />

        </article>
    );
}