export interface User {
    id: number | string;
    name: string;
    email: string;
    phone: string;
}

export interface UserFormData {
    name: string;
    email: string;
    phone: string;
}