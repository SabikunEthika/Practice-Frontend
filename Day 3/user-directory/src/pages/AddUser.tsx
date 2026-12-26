import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { useNavigate } from "react-router";

import type { UserFormData } from "../types/user";

interface AddUserProps {
    onAddUser: (formData: UserFormData) => void;
}

function AddUser({ onAddUser }: AddUserProps) {

    const [formData, setFormData] = useState<UserFormData>({
        name: "",
        email: "",
        phone: ""
    });

    const [error, setError] = useState("");

    const navigate = useNavigate();

    function handleChange(event: ChangeEvent<HTMLInputElement>) {
        const { name, value } = event.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        setError("");
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (formData.name.trim().length < 3) {
            setError("Name must contain at least 3 characters.");
            return;
        }

        onAddUser(formData);

        navigate("/users");
    }

    return (
        <section>
            <h2>Add New User</h2>

            <form
                className="add-form"
                onSubmit={handleSubmit}
            >
                <label htmlFor="name">Full Name</label>

                <input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <label htmlFor="email">Email</label>

                <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <label htmlFor="phone">Phone</label>

                <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                />

                {error && <p className="error">{error}</p>}

                <button type="submit">
                    Add User
                </button>
            </form>
        </section>
    );
}

export default AddUser;