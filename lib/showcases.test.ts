import { describe, it, expect, vi, afterEach } from "vitest";
import { fetchShowcases, STATIC_SHOWCASES } from "./showcases";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("fetchShowcases", () => {
  it("returns live data when API responds 200", async () => {
    const mockData = {
      projects: [
        {
          project: { id: "p1", name: "Test", description: "Desc", groupName: "G1" },
          links: [{ title: "Live", url: "https://example.com", visibility: "PUBLIC", expiresAt: null }],
        },
      ],
    };
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => mockData,
      })
    );
    const result = await fetchShowcases();
    expect(result.isLive).toBe(true);
    expect(result.projects).toHaveLength(1);
    expect(result.projects[0].name).toBe("Test");
  });

  it("falls back to static list when API returns non-200", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: false, status: 404, json: async () => ({}) })
    );
    const result = await fetchShowcases();
    expect(result.isLive).toBe(false);
    expect(result.projects).toEqual(STATIC_SHOWCASES);
  });

  it("falls back to static list when fetch throws", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("network error")));
    const result = await fetchShowcases();
    expect(result.isLive).toBe(false);
    expect(result.projects).toEqual(STATIC_SHOWCASES);
  });

  it("static list includes 8 entries including academy-guide", () => {
    expect(STATIC_SHOWCASES).toHaveLength(8);
    expect(STATIC_SHOWCASES.find((p) => p.id === "academy-guide")).toBeDefined();
  });

  it("returns empty live list when API returns empty projects array", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ projects: [] }),
      })
    );
    const result = await fetchShowcases();
    expect(result.isLive).toBe(true);
    expect(result.projects).toHaveLength(0);
  });
});
