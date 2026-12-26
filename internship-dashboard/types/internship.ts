export interface Internship {
    id: number;
    title: string;
    company: string;
    contact: string;
    image: string;
}

export interface ApiUser {
    id: number;
    firstName: string;
    lastName: string;
    image: string;
    company: {
        name: string;
        department: string;
    };
}

export interface ApiResponse {
    users: ApiUser[];
}

export interface Application {
    internshipId: number;
    title: string;
    company: string;
    name: string;
    email: string;
}