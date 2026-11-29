<?php
/**
 * Contact form mail settings. TEMPLATE — holds no real secrets.
 *
 * On the server, copy this file, fill it in and save it as ONE of these (first found wins):
 *   1. /home/<cpanel-user>/iotek-mail-config.php   ← recommended: one level above public_html, unreachable from the web
 *   2. public_html/api/config.php                  ← also works; api/.htaccess blocks direct access
 * Never commit the filled-in copy (config.php is in .gitignore).
 */
return [
    // Outgoing mail server. cPanel: "Email Accounts → Connect Devices" shows these values.
    'smtp' => [
        'host'     => 'mail.iotek.com.tr',
        'port'     => 465,          // 465 with 'ssl', or 587 with 'tls'
        'secure'   => 'ssl',        // 'ssl' (SMTPS) or 'tls' (STARTTLS)
        'username' => 'form@iotek.com.tr',
        'password' => 'CHANGE_ME',
    ],

    // Sender: should be the same mailbox as the SMTP username, otherwise SPF/DKIM checks fail and mail lands in spam
    'from' => ['email' => 'form@iotek.com.tr', 'name' => 'İotek Teknoloji Web Sitesi'],

    // Who receives form submissions (one or more addresses)
    'to'  => ['info@iotek.com.tr'],
    'bcc' => [],

    // Send the visitor a short "we received your message" email in their language
    'auto_reply' => false,

    // Only accept posts from these sites (exact origin, no trailing slash)
    'allowed_origins' => ['https://iotek.com.tr', 'https://www.iotek.com.tr'],

    // Max submissions per IP address within the window (seconds)
    'rate_limit' => ['max' => 5, 'window' => 600],
];
