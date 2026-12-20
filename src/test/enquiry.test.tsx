import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { EnquiryForm } from "@/components/enquiry-form";
import { CONTACT_EMAIL, enquiryEmailLinks, limitEnquiryNote } from "@/lib/contact";

afterEach(cleanup);

describe("Enquiry target degrees", () => {
  it("offers MBA and MiM but not MiF as a target degree", () => {
    render(<EnquiryForm />);
    const degree = screen.getByRole<HTMLSelectElement>("combobox", { name: "Target degree" });
    expect(Array.from(degree.options, (option) => option.value)).toEqual([
      "MBA",
      "MiM",
      "Other",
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

describe("Visitor-controlled enquiry email", () => {
  it("encodes the exact subject and full multiline brief for both email apps", () => {
    const brief = "Name: Candidate\n\nGoals: MBA & MiM? 100% — ready";
    const links = enquiryEmailLinks("Application prep — 1 school ($199)", "MiM", brief);
    const mail = new URL(links.mailto);
    const gmail = new URL(links.gmail);
    expect(mail.pathname).toBe(CONTACT_EMAIL);
    expect(mail.searchParams.get("subject")).toBe(
      "NailAdmits enquiry: Application prep — 1 school ($199) (MiM)",
    );
    expect(mail.searchParams.get("body")).toBe(brief);
    expect(gmail.searchParams.get("to")).toBe(CONTACT_EMAIL);
    expect(gmail.searchParams.get("su")).toBe(mail.searchParams.get("subject"));
    expect(gmail.searchParams.get("body")).toBe(brief);
  });

  it("limits context to 2000 characters and preserves it through editing", () => {
    expect(limitEnquiryNote("x".repeat(2100))).toBe("x".repeat(2000));
    render(<EnquiryForm />);
    fireEvent.change(screen.getByRole("textbox", { name: "Your name" }), {
      target: { value: "Test Candidate" },
    });
    fireEvent.change(screen.getByRole("textbox", { name: "Email address" }), {
      target: { value: "candidate@example.com" },
    });
    fireEvent.change(screen.getByRole("textbox", { name: "What would you like help with?" }), {
      target: { value: "x".repeat(2100) },
    });
    expect(
      screen.getByRole<HTMLTextAreaElement>("textbox", { name: "What would you like help with?" })
        .value,
    ).toHaveLength(2000);
    fireEvent.click(screen.getByRole("button", { name: "Create my enquiry brief" }));
    const brief = screen.getByRole<HTMLTextAreaElement>("textbox", {
      name: "Prepared enquiry brief",
    }).value;
    expect(
      new URL(
        screen.getByRole<HTMLAnchorElement>("link", { name: "Email this enquiry" }).href,
      ).searchParams.get("body"),
    ).toBe(brief);
    fireEvent.click(screen.getByRole("button", { name: "Edit details" }));
    expect(
      screen.getByRole<HTMLTextAreaElement>("textbox", { name: "What would you like help with?" })
        .value,
    ).toBe("x".repeat(2000));
  });
});
