
'use strict';

// Secure and professional email verification system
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

function getTransport() {
  if (!transport) {
    transport = nodemailer.createTransport({
      host: config.smtp.host,
      port: config.smtp.port,
      secure: config.smtp.secure,
      auth: {
        user: config.smtp.user,
        pass: config.smtp.pass,
      },
    });
  }

  return transport;
}

async function sendMail(to, subject, text, html = undefined) {
  if (!configured()) {
    console.log(
      `[MAIL not configured] To: ${to}\nSubject: ${subject}\n${text}`
    );
    return false;
  }

  await getTransport().sendMail({
    from: {
      name: 'Account Security',
      address: config.smtp.user,
    },
    to,
    subject,
    text,
    ...(html ? { html } : {}),
  });

  return true;
}

function sendOtp(to, code) {
  const expiry = config.otpMinutes;

  const text =
    `Your verification code is ${code}.\n` +
    `It expires in ${expiry} minutes.\n\n` +
    'If you did not request this code, please ignore this email.';

  const html = `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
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
              <td style="background:#171717;padding:25px 30px;
                         text-align:center;">
                <h1 style="margin:0;color:#d4b46a;
                           font-size:23px;letter-spacing:1px;">
                  ACCOUNT SECURITY
                </h1>
                <p style="color:#cccccc;font-size:12px;
                          margin:8px 0 0;">
                  Secure Email Verification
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
                  This code will expire in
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
              <td style="background:#171717;padding:20px;
                         text-align:center;">
                <p style="color:#d4b46a;font-size:12px;
                          margin:0 0 7px;">
                  ACCOUNT SECURITY
                </p>
                <p style="color:#aaaaaa;font-size:11px;margin:0;">
                  This is an automated message. Please do not reply.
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
    'Verify Your Email | Account Security',
    text,
    html
  );
}

module.exports = {
  sendMail,
  sendOtp,
  configured,
};
