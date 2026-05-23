export function setupMockApi() {
  const originalFetch = window.fetch.bind(window);
  window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    if (url.endsWith("/api/leads") && init?.method === "POST") {
      try {
        const body = init.body ? JSON.parse(init.body as string) : {};
        const leads = JSON.parse(localStorage.getItem("leads") || "[]");
        leads.push({ ...body, ts: Date.now() });
        localStorage.setItem("leads", JSON.stringify(leads));
        const response = new Response(JSON.stringify({ ok: true }), {
          status: 200,
          headers: { "Content-Type": "application/json" }
        });
        return response;
      } catch {
        return new Response(JSON.stringify({ ok: false }), { status: 400 });
      }
    }
    return originalFetch(input, init);
  };
}
