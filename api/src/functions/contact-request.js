import { app } from "@azure/functions";
import { EmailClient, KnownEmailSendStatus } from "@azure/communication-email";
import { createContactRequestHandler } from "../contact-request.js";

app.http("contact-request", {
  methods: ["POST"],
  authLevel: "anonymous",
  route: "contact-request",
  handler: createContactRequestHandler(async ({ name, email, message }) => {
    const connection = process.env.ACS_EMAIL_CONNECTION_STRING;
    const senderAddress = process.env.DEMO_EMAIL_SENDER;
    const recipient = process.env.CONTACT_EMAIL_RECIPIENT || "hello@mergevista.com";
    if (!connection || !senderAddress) throw new Error("Contact email settings are not configured.");

    const client = new EmailClient(connection);
    const poller = await client.beginSend({
      senderAddress,
      recipients: { to: [{ address: recipient }] },
      replyTo: [{ address: email }],
      content: {
        subject: "MergeVista website inquiry",
        plainText: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      },
    });
    const result = await poller.pollUntilDone();
    if (result?.status !== KnownEmailSendStatus.Succeeded) throw new Error("Contact email was not accepted.");
  }),
});
