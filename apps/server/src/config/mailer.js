import nodemailer from 'nodemailer';
import { env } from './env.js';

const hasSmtp = env.mail.host && env.mail.user && env.mail.pass;

export const mailer = nodemailer.createTransport(
  hasSmtp
    ? {
        host: env.mail.host,
        port: env.mail.port,
        secure: env.mail.port === 465,
        auth: {
          user: env.mail.user,
          pass: env.mail.pass
        }
      }
    : {
        jsonTransport: true
      }
);

export async function sendEmail({ to, subject, html, text }) {
  if (!to) return null;

  return mailer.sendMail({
    from: env.mail.from,
    to,
    subject,
    html,
    text
  });
}
