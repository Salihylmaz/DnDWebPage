import 'dotenv/config';

// Local inventory for the operator. Never print credentials or connection strings.
console.log(JSON.stringify({
  googleSignInConfigured: Boolean(process.env.GOOGLE_CLIENT_ID?.trim()),
  smtpConfigured: Boolean(process.env.SMTP_HOST?.trim()),
  smtpHost: process.env.SMTP_HOST?.trim() || null,
  applicationOrigin: process.env.CLIENT_ORIGIN || null,
  hostingProvider: 'Fatura veya VPS panelinden doğrulanmalı',
  hostingCountry: 'Fatura veya VPS panelinden doğrulanmalı',
  transferAgreement: 'İmzalı sözleşme ve bildirim kaydı üzerinden doğrulanmalı',
}, null, 2));
