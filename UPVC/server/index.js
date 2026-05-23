import "dotenv/config";
import express from "express";
import cors from "cors";
import nodemailer from "nodemailer";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.post("/api/send-quote", async (req, res) => {
  console.log("[send-quote] request received");
  const {
    name,
    phone,
    email,
    colour,
    product,
    message,
    widthCm,
    heightCm,
    quantity,
    frameType,
    glassType,
    areaM2,
    unitPrice,
    total
  } = req.body || {};

  if (!name || !phone || !email) {
    console.warn("[send-quote] validation failed", { name: !!name, phone: !!phone, email: !!email });
    return res.status(400).json({ ok: false, error: "Missing required fields" });
  }

  try {
    const host = process.env.SMTP_HOST || "smtp.gmail.com";
    const port = Number(process.env.SMTP_PORT || 465);
    const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : true;
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;
    const to = process.env.TO_EMAIL || "subhash.ande268@gmail.com";

    let transporter;
    let usingTestAccount = false;
    let fromAddress;

    if (user && pass) {
      console.log("[send-quote] using real SMTP credentials", {
        host,
        port,
        secure,
        hasUser: !!user,
        hasPass: !!pass,
        to
      });
      transporter = nodemailer.createTransport({
        host,
        port,
        secure,
        auth: { user, pass }
      });
      fromAddress = `"S.V.S Products" <${user}>`;
    } else {
      if (process.env.NODE_ENV === "production") {
        console.error("[send-quote] SMTP not configured in production");
        return res.status(500).json({ ok: false, error: "SMTP not configured" });
      }
      const testAccount = await nodemailer.createTestAccount();
      console.log("[send-quote] using Ethereal test account", { user: testAccount.user });
      transporter = nodemailer.createTransport({
        host: "smtp.ethereal.email",
        port: 587,
        secure: false,
        auth: { user: testAccount.user, pass: testAccount.pass }
      });
      fromAddress = `"S.V.S Products (Test)" <${testAccount.user}>`;
      usingTestAccount = true;
    }

    await transporter.verify().then(() => {
      console.log("[send-quote] SMTP transporter verified");
    }).catch((err) => {
      console.error("[send-quote] SMTP verify failed", err);
      throw err;
    });

    const subject = "New Quote Request — S.V.S Products";
    const text =
      `New quote request\n` +
      `\n` +
      `Contact:\n` +
      `- Name: ${name}\n` +
      `- Phone: ${phone}\n` +
      `- Email: ${email}\n` +
      `- Colour: ${colour || "-"}\n` +
      `- Product: ${product || "-"}\n` +
      `- Message: ${message || "-"}\n` +
      `\n` +
      `Quote Details:\n` +
      `- Width: ${widthCm} cm\n` +
      `- Height: ${heightCm} cm\n` +
      `- Quantity: ${quantity}\n` +
      `- Frame Type: ${frameType}\n` +
      `- Glass Type: ${glassType}\n` +
      `- Area: ${areaM2} m²\n` +
      `- Unit Price: ₹ ${unitPrice}\n` +
      `- Total: ₹ ${total}\n`;

    const html = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6;">
        <h2>New Quote Request — S.V.S Products</h2>
        <h3>Contact</h3>
        <ul>
          <li><strong>Name:</strong> ${name}</li>
          <li><strong>Phone:</strong> ${phone}</li>
          <li><strong>Email:</strong> ${email}</li>
          <li><strong>Colour:</strong> ${colour || "-"}</li>
          <li><strong>Product:</strong> ${product || "-"}</li>
          <li><strong>Message:</strong> ${message || "-"}</li>
        </ul>
        <h3>Quote Details</h3>
        <ul>
          <li><strong>Width:</strong> ${widthCm} cm</li>
          <li><strong>Height:</strong> ${heightCm} cm</li>
          <li><strong>Quantity:</strong> ${quantity}</li>
          <li><strong>Frame Type:</strong> ${frameType}</li>
          <li><strong>Glass Type:</strong> ${glassType}</li>
          <li><strong>Area:</strong> ${areaM2} m²</li>
          <li><strong>Unit Price:</strong> ₹ ${unitPrice}</li>
          <li><strong>Total:</strong> ₹ ${total}</li>
        </ul>
      </div>
    `;

    const info = await transporter.sendMail({
      from: fromAddress,
      to,
      subject,
      text,
      html
    });

    const previewUrl = usingTestAccount ? nodemailer.getTestMessageUrl(info) : undefined;
    console.log("[send-quote] email sent", { messageId: info.messageId, previewUrl });
    res.json({ ok: true, previewUrl });
  } catch (err) {
    console.error("Email send error:", err);
    res.status(500).json({ ok: false, error: err?.message || "Failed to send email" });
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
