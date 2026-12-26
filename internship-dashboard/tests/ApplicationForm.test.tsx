import { test, expect, afterEach } from "vitest";

import {
    render,
    screen,
    fireEvent,
    cleanup
} from "@testing-library/react";

import ApplicationForm from "../components/ApplicationForm";
import { AppProvider } from "../context/AppContext";

const internship = {
    id: 1,
    title: "Frontend Intern",
    company: "Sample Company",
    contact: "Sample Contact",
    image: "https://dummyjson.com/icon/emilys/128"
};

afterEach(cleanup);

test("Displays an error for a short name", () => {
    render(
        <AppProvider>
            <ApplicationForm internship={internship} />
        </AppProvider>
    );

    fireEvent.change(screen.getByLabelText("Full Name"), {
        target: { value: "Al" }
    });

    fireEvent.change(screen.getByLabelText("Email Address"), {
        target: { value: "test@example.com" }
    });

    fireEvent.click(
        screen.getByRole("button", {
            name: "Submit Application"
        })
    );

    expect(
        screen.getByRole("alert").textContent
    ).toBe("Name must contain at least 3 characters.");
});

test("Successfully saves a valid application", () => {
    render(
        <AppProvider>
            <ApplicationForm internship={internship} />
        </AppProvider>
    );

    fireEvent.change(screen.getByLabelText("Full Name"), {
        target: { value: "Sabikun" }
    });

    fireEvent.change(screen.getByLabelText("Email Address"), {
        target: { value: "test@example.com" }
    });

    fireEvent.click(
        screen.getByRole("button", {
            name: "Submit Application"
        })
    );

    expect(
        screen.getByRole("status").textContent
    ).toBe("Application saved successfully.");
});