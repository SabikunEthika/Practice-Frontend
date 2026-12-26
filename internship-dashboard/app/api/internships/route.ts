import { getInternships } from "../../../services/internshipService";

export async function GET() {
    try {
        const internships = await getInternships();

        return Response.json(internships);

    } catch {
        return Response.json(
            { message: "Failed to load internships" },
            { status: 500 }
        );
    }
}