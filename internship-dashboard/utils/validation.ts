export function validateName(name: string): string {
    if (name.trim().length < 3) {
        return "Name must contain at least 3 characters.";
    }

    return "";
}