import express from "express";
import cors from "cors";
import nodemailer from "nodemailer";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors({ origin: true }));
app.use(express.json());

const pricing = [
  { id: "starter", name: "Starter", price: "₹9,999", period: "one-time" },
  { id: "professional", name: "Professional", price: "₹24,999", period: "one-time" },
  { id: "enterprise", name: "Enterprise", price: "₹49,999+", period: "one-time" },
];

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.SMTP_USER || "teraxonweb@gmail.com",
    pass: process.env.SMTP_PASS || "",
  },
});

// Contact form submission endpoint
app.post("/api/contact", async (req, res) => {
  const { name, email, phone, company, projectType, budget, message } = req.body || {};
  if (!name || !email || !projectType || !message) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const mailOptions = {
    from: process.env.SMTP_FROM || "teraxonweb@gmail.com",
    to: "teraxonweb@gmail.com",
    subject: `New contact form submission - ${projectType}`,
    replyTo: email,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || "N/A"}`,
      `Company: ${company || "N/A"}`,
      `Project Type: ${projectType}`,
      `Budget: ${budget || "N/A"}`,
      "Message:",
      message,
    ].join("\n"),
  };

  try {
    await transporter.sendMail(mailOptions);
    return res.json({ status: "ok", message: "Message sent" });
  } catch (err) {
    console.error("Mail send failed:", err);
    return res.status(500).json({ error: "Failed to send message" });
  }
});

// Pricing endpoint
app.get("/api/pricing", (_req, res) => {
  res.json({ plans: pricing });
});

// Simple auth demo (mock)
app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: "Email and password required" });
  }
  // Mock token
  return res.json({ token: "mock-token", user: { email } });
});

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});
