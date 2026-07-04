import { Resend } from "resend";

const FROM_ADDRESS = "Singida Fresh <orders@singidafresh.example>";
const NOTIFY_ADDRESS = process.env.NOTIFY_EMAIL || "singidafreshoil@gmail.com";

let resendClient: Resend | null = null;

function getClient() {
  if (!process.env.RESEND_API_KEY) return null;
  if (!resendClient) resendClient = new Resend(process.env.RESEND_API_KEY);
  return resendClient;
}

export async function sendEmail({
  subject,
  html,
  to = NOTIFY_ADDRESS,
}: {
  subject: string;
  html: string;
  to?: string;
}) {
  const client = getClient();

  if (!client) {
    console.log(
      `[email:stub] RESEND_API_KEY not set — skipping real send.\nTo: ${to}\nSubject: ${subject}\n${html}`
    );
    return { stubbed: true };
  }

  try {
    await client.emails.send({ from: FROM_ADDRESS, to, subject, html });
    return { stubbed: false };
  } catch (error) {
    console.error("[email] send failed", error);
    return { stubbed: false, error: true };
  }
}
