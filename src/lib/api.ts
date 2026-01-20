export const api = {
  async postContact(payload: Record<string, any>) {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data?.error || "Submission failed");
    return data;
  },
  async getPricing() {
    const res = await fetch("/api/pricing");
    if (!res.ok) throw new Error("Failed to load pricing");
    return res.json();
  },
};
