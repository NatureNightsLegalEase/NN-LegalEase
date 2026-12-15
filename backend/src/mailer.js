
'use strict';

// NN LegalEase - Secure Email Verification System

const nodemailer = require('nodemailer');
const config = require('./config');

let transport = null;

function configured() {
  return !!(
    config.smtp.host &&
    config.smtp.user &&
    config.smtp.pass
  );
}

// Create SMTP transporter
function getTransport() {
  if (!configured()) {
    throw new Error('SMTP credentials are not configured.');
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

// Verify SMTP connection
async function verifyMailConnection() {
  try {
    await getTransport().verify();
    console.log('[NN LegalEase] SMTP connection successful.');
    return true;
  } catch (error) {
    console.error(
      '[NN LegalEase] SMTP connection failed:',
      error.code || error.message
    );
    return false;
  }
}

// Send email
async function sendMail(to, subject, text, html = undefined) {
  if (!configured()) {
    console.error('[NN LegalEase] SMTP is not configured.');
    return false;
  }

  try {
    const info = await getTransport().sendMail({
      from: {
        name: 'NN LegalEase',
        address: config.smtp.user,
      },
      to,
      subject,
      text,
      ...(html ? { html } : {}),
    });

    console.log(
      '[NN LegalEase] Email sent successfully:',
      info.messageId
    );

    return true;

  } catch (error) {
    console.error(
      '[NN LegalEase] Email delivery failed:',
      error.code || error.message
    );

    throw error;
  }
}

// Send OTP verification email
function sendOtp(to, code) {
  const expiry = config.otpMinutes || 10;

  const text =
    `Your NN LegalEase verification code is ${code}.\n\n` +
    `This code expires in ${expiry} minutes.\n\n` +
    'If you did not request this code, please ignore this email.';

  const html = `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>NN LegalEase Email Verification</title>
  </head>

  <body style="margin:0;padding:0;background:#f4f4f4;
               font-family:Arial,Helvetica,sans-serif;">

    <table width="100%" cellpadding="0" cellspacing="0"
      style="background:#f4f4f4;padding:35px 12px;">

      <tr>
        <td align="center">

          <table width="100%" cellpadding="0" cellspacing="0"
            style="max-width:520px;background:#ffffff;
                   border-radius:10px;overflow:hidden;">

            <tr>
              <td style="background:#171717;padding:28px 30px;
                         text-align:center;">

                <h1 style="margin:0;color:#d4b46a;
                           font-size:25px;letter-spacing:1px;">
                  NN LegalEase
                </h1>

                <p style="color:#cccccc;font-size:12px;
                          margin:9px 0 0;">
                  Secure Legal Assistance Platform
                </p>

              </td>
            </tr>

            <tr>
              <td style="padding:35px 30px;color:#333333;">

                <h2 style="font-size:21px;color:#222222;
                           margin-top:0;">
                  Verify Your Email Address
                </h2>

                <p style="font-size:14px;line-height:1.7;
                          color:#555555;">
                  Welcome to NN LegalEase.
                  We received a request to verify your email address.
                  Please use the verification code below to continue.
                </p>

                <div style="background:#f8f6f1;
                            border:1px solid #e5d7b8;
                            border-radius:8px;
                            padding:22px;
                            text-align:center;
                            margin:25px 0;">

                  <p style="font-size:11px;color:#777777;
                            letter-spacing:2px;margin:0 0 12px;">
                    YOUR VERIFICATION CODE
                  </p>

                  <div style="font-size:34px;font-weight:bold;
                              letter-spacing:9px;color:#171717;">
                    ${code}
                  </div>

                </div>

                <p style="font-size:13px;color:#555555;
                          line-height:1.7;">
                  This verification code will expire in
                  <strong>${expiry} minutes.</strong>
                </p>

                <p style="font-size:13px;color:#777777;
                          line-height:1.7;">
                  If you did not request this verification,
                  you can safely ignore this email.
                </p>

              </td>
            </tr>

            <tr>
              <td style="background:#171717;padding:22px;
                         text-align:center;">

                <p style="color:#d4b46a;font-size:13px;
                          font-weight:bold;margin:0 0 8px;">
                  NN LegalEase
                </p>

                <p style="color:#aaaaaa;font-size:11px;margin:0;">
                  Secure. Confidential. Accessible.
                </p>

                <p style="color:#888888;font-size:10px;
                          margin:10px 0 0;">
                  Automated message. Please do not reply.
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

  return sendMail(
    to,
    'Verify Your Email | NN LegalEase',
    text,
    html
  );
}

module.exports = {
  sendMail,
  sendOtp,
  configured,
  getTransport,
  verifyMailConnection,
};