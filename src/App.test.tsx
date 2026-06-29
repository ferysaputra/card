import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import App from "./App";
import { createPersistedSession, saveSession } from "./lib/session";

async function startIceBreakerGame() {
  const user = userEvent.setup();

  render(<App />);
  await user.click(screen.getByRole("button", { name: /ice breaker/i }));
  await user.click(screen.getByRole("button", { name: /mulai bermain/i }));

  return user;
}

describe("App", () => {
  it("renders categories with card counts", () => {
    render(<App />);

    expect(screen.getByRole("button", { name: /ice breaker/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /intimacy & romance/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /future planning/i })).toBeInTheDocument();
    expect(screen.getAllByText("30 kartu")).toHaveLength(3);
    expect(screen.getByRole("button", { name: /mulai bermain/i })).toBeDisabled();
  });

  it("starts a game and moves through shuffle, flip, and next card", async () => {
    const user = await startIceBreakerGame();

    expect(screen.getByText("Kartu 1 / 30")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /kocok kartu/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /kartu selanjutnya/i })).toBeDisabled();

    await user.click(screen.getByRole("button", { name: /kocok kartu/i }));

    await waitFor(() => {
      expect(screen.getByRole("button", { name: /buka kartu/i })).toBeInTheDocument();
    });

    await user.click(screen.getByRole("button", { name: /buka kartu/i }));
    expect(screen.getByRole("button", { name: /kartu selanjutnya/i })).toBeEnabled();

    await user.click(screen.getByRole("button", { name: /kartu selanjutnya/i }));

    expect(screen.getByText("Kartu 2 / 30")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /kocok kartu/i })).toBeInTheDocument();
  });

  it("resumes a saved session", async () => {
    const user = userEvent.setup();
    saveSession(createPersistedSession("ice-breaker", ["ice-breaker-01", "ice-breaker-02"], 0));

    render(<App />);

    expect(await screen.findByText("Lanjutkan sesi?")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /lanjutkan sesi/i }));

    expect(screen.getByText("Kartu 1 / 2")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /buka kartu/i })).toBeInTheDocument();
  });

  it("starts over from a saved session prompt", async () => {
    const user = userEvent.setup();
    saveSession(createPersistedSession("ice-breaker", ["ice-breaker-01", "ice-breaker-02"], 1));

    render(<App />);

    expect(await screen.findByText("Lanjutkan sesi?")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /mulai ulang/i }));

    expect(screen.getByText("Kartu 1 / 30")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /kocok kartu/i })).toBeInTheDocument();
  });

  it("shows the completed state after the final card", async () => {
    const user = userEvent.setup();
    saveSession(createPersistedSession("ice-breaker", ["ice-breaker-01"], 0));

    render(<App />);

    await user.click(await screen.findByRole("button", { name: /lanjutkan sesi/i }));
    await user.click(screen.getByRole("button", { name: /buka kartu/i }));
    await user.click(screen.getByRole("button", { name: /kartu selanjutnya/i }));

    expect(screen.getByText("Sesi selesai")).toBeInTheDocument();
    expect(screen.getByText(/1 kartu dari Ice Breaker/i)).toBeInTheDocument();
  });
});
