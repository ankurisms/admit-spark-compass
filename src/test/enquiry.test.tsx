import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { EnquiryForm } from "@/components/enquiry-form";

afterEach(cleanup);

describe("Enquiry target degrees", () => {
  it("offers MBA and MiM but not MiF as a target degree", () => {
    render(<EnquiryForm />);
    const degree = screen.getByRole<HTMLSelectElement>("combobox", { name: "Target degree" });
    expect(Array.from(degree.options, (option) => option.value)).toEqual([
      "MBA",
      "MiM",
      "Not decided yet",
    ]);
  });

  it("includes the selected MiM degree in the prepared enquiry", () => {
    render(<EnquiryForm />);
    fireEvent.change(screen.getByRole("textbox", { name: "Your name" }), {
      target: { value: "Test Candidate" },
    });
    fireEvent.change(screen.getByRole("textbox", { name: "Email address" }), {
      target: { value: "candidate@example.com" },
    });
    fireEvent.change(screen.getByRole("combobox", { name: "Target degree" }), {
      target: { value: "MiM" },
    });
    fireEvent.change(screen.getByRole("textbox", { name: "What would you like help with?" }), {
      target: { value: "Help with school shortlisting." },
    });
    fireEvent.click(screen.getByRole("button", { name: "Create my enquiry brief" }));
    expect(
      screen.getByRole<HTMLTextAreaElement>("textbox", { name: "Prepared enquiry brief" }).value,
    ).toContain("Target degree: MiM");
  });
});
