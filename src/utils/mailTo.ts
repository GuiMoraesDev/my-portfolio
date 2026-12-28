import { EMAIL } from "@/constants/socialMedia";

type MailOptions = { subject: string; body?: string };

export const mailTo = ({ subject, body }: MailOptions) => {
  const fields = Object.entries({ subject, body })
    .filter(([, text]) => text)
    .map(([field, text]) => `${field}=${encodeURIComponent(String(text))}`);
  return `mailto:${EMAIL}?${fields.join("&")}`;
};
