'use strict';

const nodemailer = require('nodemailer');
const config = require('./config');

let transport = null;

const BRAND = 'NN LegalEase';
const SENDER_NAME = 'NN LegalEase | Client Support';

function configured() {
  return !!(
    config.smtp.host &&
    config.smtp.user &&
    config.smtp.pass
  );
}

function getTransport() {
  if (!configured()) {
    throw new Error('SMTP configuration is incomplete.');
  }

  if (!transport) {
    transport = nodemailer.createTransport({
      host: config.smtp.host,
      port: Number(config.smtp.port),
      secure: config.smtp.secure,
      auth: {
        user: config.smtp.user,
        pass: config.smtp.pass,
      },
      connectionTimeout: 15000,
      greetingTimeout: 15000,
      socketTimeout: 20000,
      tls: {
        minVersion: 'TLSv1.2',
      },
    });
  }

  return transport;
}

async function verifyMailConnection() {
  try {
    await getTransport().verify();
    console.log('[NN LegalEase] SMTP connection verified.');
    return true;
  } catch (error) {
    console.error('[NN LegalEase] SMTP error:', error.code || error.message);
    return false;
  }
}

async function sendMail(to, subject, text, html = undefined) {
  if (!configured()) {
    throw new Error('Email service is not configured.');
  }

  const info = await getTransport().sendMail({
    from: {
      name: SENDER_NAME,
      address: config.smtp.user,
    },
    to,
    subject,
    text,
    ...(html ? { html } : {}),
  });

  console.log('[NN LegalEase] Email sent:', info.messageId);

  return true;
}

function emailTemplate(title, message, content, expiryText = '') {
  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title} | NN LegalEase</title>
  </head>

  <body style="margin:0;padding:0;background:#f4f4f4;
    font-family:Arial,Helvetica,sans-serif;">

    <table width="100%" cellpadding="0" cellspacing="0"
      style="background:#f4f4f4;padding:35px 12px;">
      <tr>
        <td align="center">

          <table width="100%" cellpadding="0" cellspacing="0"
            style="max-width:540px;background:#ffffff;
            border-radius:10px;overflow:hidden;">

            <tr>
              <td style="background:#171717;padding:30px;
                text-align:center;">

                <h1 style="margin:0;color:#d4b46a;
                  font-size:26px;letter-spacing:1px;">
                  NN LegalEase
                </h1>

                <p style="color:#cccccc;font-size:11px;
                  letter-spacing:1px;margin:9px 0 0;">
                  SECURE LEGAL ASSISTANCE PLATFORM
                </p>

              </td>
            </tr>

            <tr>
              <td style="padding:35px 30px;color:#333333;">

                <h2 style="font-size:21px;color:#222222;
                  margin-top:0;">
                  ${title}
                </h2>

                <p style="font-size:14px;line-height:1.8;
                  color:#555555;">
                  ${message}
                </p>

                ${content || ''}

                ${expiryText ? `
                  <p style="font-size:13px;color:#666666;
                    line-height:1.7;">
                    ${expiryText}
                  </p>
                ` : ''}

                <p style="font-size:13px;color:#777777;
                  line-height:1.7;">
                  If you did not initiate this request,
                  please ignore this email or contact our support team.
                </p>

              </td>
            </tr>

            <tr>
              <td style="background:#171717;padding:24px;
                text-align:center;">

                <p style="color:#d4b46a;font-size:14px;
                  font-weight:bold;margin:0 0 8px;">
                  NN LegalEase
                </p>

                <p style="color:#cccccc;font-size:11px;margin:0;">
                  Secure. Confidential. Accessible.
                </p>

                <p style="color:#999999;font-size:10px;
                  margin:12px 0 0;line-height:1.6;">
                  This is an automated email.
                  Please do not reply directly.
                </p>

              </td>
            </tr>

          </table>

        </td>
      </tr>
    </table>

  </body>
  </html>
  `;
}

function sendOtp(to, code) {
  const expiry = config.otpMinutes || 10;

  const text =
    `NN LegalEase Email Verification\n\n` +
    `Your verification code is: ${code}\n\n` +
    `This code expires in ${expiry} minutes.\n\n` +
    `If you did not request this code, ignore this email.`;

  const content = `
    <div style="background:#f8f6f1;border:1px solid #e5d7b8;
      border-radius:8px;padding:25px;text-align:center;
      margin:25px 0;">

      <p style="font-size:11px;color:#777777;
        letter-spacing:2px;margin:0 0 14px;">
        YOUR VERIFICATION CODE
      </p>

      <div style="font-size:34px;font-weight:bold;
        letter-spacing:9px;color:#171717;">
        ${code}
      </div>

    </div>
  `;

  return sendMail(
    to,
    'Verify Your Email Address | NN LegalEase',
    text,
    emailTemplate(
      'Verify Your Email Address',
      'We received a request to verify your email address. Use the verification code below to continue securely.',
      content,
      `Your verification code will expire in ${expiry} minutes.`
    )
  );
}

async function sendSecurityAlert(to, details) {
  const text =
    `NN LegalEase Security Notification\n\n${details}\n\n` +
    'If this activity was not performed by you, contact support.';

  return sendMail(
    to,
    'Account Security Notification | NN LegalEase',
    text,
    emailTemplate(
      'Account Security Notification',
      'We are notifying you about an important security event involving your NN LegalEase account.',
      `<p style="background:#f8f6f1;padding:18px;
        border-radius:8px;font-size:14px;line-height:1.7;">
        ${details}
      </p>`
    )
  );
}

module.exports = {
  sendMail,
  sendOtp,
  sendSecurityAlert,
  configured,
  getTransport,
  verifyMailConnection,
};