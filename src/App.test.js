import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";

beforeAll(() => {
  class IntersectionObserverMock {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  window.IntersectionObserver = IntersectionObserverMock;
  global.fetch = jest.fn().mockRejectedValue(new Error("CV is not present in tests"));
});

test("renders the professional portfolio sections", async () => {
  render(<App />);

  expect(
    screen.getByRole("heading", { name: /I build web products/i })
  ).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /Projects that show/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /The tools behind/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /Have a project/i })).toBeInTheDocument();
  expect((await screen.findAllByText("CV coming soon")).length).toBeGreaterThan(0);
});

test("filters projects and opens a project case study", async () => {
  render(<App />);

  fireEvent.click(screen.getByRole("button", { name: "Laravel" }));
  expect(screen.getByText("Laravel E-commerce Platform")).toBeInTheDocument();
  await waitFor(() => {
    expect(screen.queryByText("Space Exploration Experience")).not.toBeInTheDocument();
  });

  fireEvent.click(
    screen.getByRole("button", {
      name: "View details for Laravel E-commerce Platform",
    })
  );
  expect(screen.getByRole("dialog")).toBeInTheDocument();
  expect(screen.getByText("Project case study")).toBeInTheDocument();
});

test("shows useful validation before attempting to send contact form", () => {
  render(<App />);

  fireEvent.click(screen.getByRole("button", { name: /Send message/i }));

  expect(screen.getByText("Please enter your name.")).toBeInTheDocument();
  expect(screen.getByText("Please enter a valid email address.")).toBeInTheDocument();
  expect(screen.getByText("Please add a short subject.")).toBeInTheDocument();
  expect(screen.getByText(/15\+ characters/i)).toBeInTheDocument();
});

test("exposes the real CV as a download when the PDF is available", async () => {
  global.fetch
    .mockResolvedValueOnce({
      ok: true,
      headers: { get: () => "application/pdf" },
    })
    .mockResolvedValueOnce({
      ok: true,
      headers: { get: () => "application/pdf" },
    });

  render(<App />);

  const links = await screen.findAllByRole("link", { name: /Download CV/i });
  expect(links[0]).toHaveAttribute("href", "/cv/Omar-Ramadan-CV.pdf");
  expect(links[0]).toHaveAttribute("download", "Omar-Ramadan-CV.pdf");
});
