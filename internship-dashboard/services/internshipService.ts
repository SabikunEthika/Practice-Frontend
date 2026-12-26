import type {
    Internship,
    ApiResponse
} from "../types/internship";

export async function getInternships(): Promise<Internship[]> {
    const url = process.env.INTERNSHIP_API_URL;

    if (!url) {
        throw new Error("API URL is missing");
    }

    const response = await fetch(
        url + "/users?limit=12&select=id,firstName,lastName,image,company",
        { cache: "no-store" }
    );

    if (!response.ok) {
        throw new Error("Failed to fetch internships");
    }

    const data: ApiResponse = await response.json();

    return data.users.map(user => ({
        id: user.id,
        title: user.company.department + " Intern",
        company: user.company.name,
        contact: user.firstName + " " + user.lastName,
        image: user.image
    }));
}