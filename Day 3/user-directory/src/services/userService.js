const BASE_URL = "https://jsonplaceholder.typicode.com";

export async function getUsers() {
    const response = await fetch(BASE_URL + "/users");

    if (!response.ok) {
        throw new Error("HTTP Error: " + response.status);
    }

    return await response.json();
}