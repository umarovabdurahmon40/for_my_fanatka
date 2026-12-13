import { render, screen, fireEvent, waitFor, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MusicPlayer } from "../components/letter/MusicPlayer";
vi.mock("@tanstack/react-router", () => ({ useHydrated: () => true }));
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});
describe("Visitor-controlled background music", () => {
  it("does not play before the visitor explicitly presses Play", () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
    render(<MusicPlayer />);
    expect(play).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Play music" })).toBeEnabled();
  });
  it("plays only after Play and offers Pause", async () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
    render(<MusicPlayer />);
    fireEvent.click(screen.getByRole("button", { name: "Play music" }));
    await waitFor(() => expect(screen.getByRole("button", { name: "Pause music" })).toBeEnabled());
    expect(play).toHaveBeenCalledTimes(1);
  });
});
