<?php
return [
    'smtp' => [
        'host'     => 'mail.iotek.com.tr',
        'port'     => 465,
        'secure'   => 'ssl',
        'username' => 'form@iotek.com.tr',
        'password' => 'CHANGE_ME',
    ],

    'from' => ['email' => 'form@iotek.com.tr', 'name' => 'İotek Teknoloji Web Sitesi'],

    'to'  => ['info@iotek.com.tr'],
    'bcc' => [],

    'auto_reply' => false,

    'allowed_origins' => ['https://iotek.com.tr', 'https://www.iotek.com.tr'],

    'rate_limit' => ['max' => 5, 'window' => 600],
];
