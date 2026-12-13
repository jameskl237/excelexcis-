<?php
/**
 * Envoi des demandes du site excelcisgroup.com (formulaire projet + commande de formation).
 *
 *  GET  /api/contact.php?captcha  → nouveau captcha (image + jeton signé)
 *  POST /api/contact.php          → envoi de la demande par e-mail (JSON)
 *
 * Protections : captcha (calcul en image, jeton signé à usage unique, 20 min),
 * champ piège invisible, 3 s minimum entre captcha et envoi, 5 envois / heure / IP.
 * La configuration (secret, compte SMTP) est hors du dossier public :
 *   /home/excelcisgroup/excelcis-mail.php  et  /home/excelcisgroup/.excelcis-smtp-pass
 */
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

const CONFIG_FILE = '/home/excelcisgroup/excelcis-mail.php';

function out(int $code, array $data): never
{
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

$cfg = is_file(CONFIG_FILE) ? require CONFIG_FILE : null;
if (!is_array($cfg) || empty($cfg['secret'])) {
    out(503, ['ok' => false, 'error' => 'indisponible']);
}
$dataDir = $cfg['data_dir'];
foreach (['nonces', 'rate'] as $d) {
    if (!is_dir("$dataDir/$d")) {
        @mkdir("$dataDir/$d", 0700, true);
    }
}

function client_ip(): string
{
    $ip = $_SERVER['REMOTE_ADDR'] ?? '';
    if (in_array($ip, ['127.0.0.1', '::1'], true)) { // derrière le proxy nginx local
        $real = $_SERVER['HTTP_X_REAL_IP'] ?? '';
        if ($real !== '') {
            return $real;
        }
    }
    return $ip;
}

function b64u(string $s): string
{
    return rtrim(strtr(base64_encode($s), '+/', '-_'), '=');
}

function b64u_dec(string $s): string|false
{
    return base64_decode(strtr($s, '-_', '+/'), true);
}

function clean_line(string $s, int $max): string
{
    $s = trim(preg_replace('/[\r\n\t]+/', ' ', $s) ?? '');
    return mb_substr($s, 0, $max);
}

/* ---------- Captcha ---------- */

function captcha_image(string $text): string
{
    $w = 180;
    $h = 60;
    $im = imagecreatetruecolor($w, $h);
    imagefilledrectangle($im, 0, 0, $w, $h, imagecolorallocate($im, 244, 246, 249));
    // bruit
    for ($i = 0; $i < 7; $i++) {
        $c = imagecolorallocate($im, random_int(150, 200), random_int(160, 205), random_int(190, 225));
        imagesetthickness($im, random_int(1, 2));
        imageline($im, random_int(0, $w), random_int(0, $h), random_int(0, $w), random_int(0, $h), $c);
    }
    for ($i = 0; $i < 220; $i++) {
        imagesetpixel($im, random_int(0, $w - 1), random_int(0, $h - 1), imagecolorallocate($im, random_int(120, 200), random_int(120, 200), random_int(150, 220)));
    }
    $font = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf';
    $x = 14;
    foreach (preg_split('//u', $text, -1, PREG_SPLIT_NO_EMPTY) as $ch) {
        $col = imagecolorallocate($im, random_int(0, 30), random_int(20, 50), random_int(80, 150));
        if (is_file($font)) {
            imagettftext($im, random_int(20, 24), random_int(-18, 18), $x, random_int(38, 46), $col, $font, $ch);
            $x += $ch === ' ' ? 8 : random_int(20, 24);
        } else {
            imagestring($im, 5, $x, random_int(18, 26), $ch, $col);
            $x += 14;
        }
    }
    ob_start();
    imagepng($im);
    imagedestroy($im);
    return 'data:image/png;base64,' . base64_encode((string) ob_get_clean());
}

if ($_SERVER['REQUEST_METHOD'] === 'GET' && isset($_GET['captcha'])) {
    $plus = random_int(0, 2) > 0;
    $a = random_int(3, 12);
    $b = random_int(1, $plus ? 9 : $a - 1);
    $answer = $plus ? $a + $b : $a - $b;
    $nonce = bin2hex(random_bytes(12));
    $exp = time() + 1200;
    $payload = json_encode(['n' => $nonce, 'e' => $exp, 'h' => hash_hmac('sha256', "$answer|$nonce|$exp", $cfg['secret'])]);
    out(200, [
        'ok' => true,
        'token' => b64u((string) $payload),
        'image' => captcha_image(($plus ? "$a + $b" : "$a - $b") . ' ='),
    ]);
}

/** Renvoie « ok », « captcha » (faux, expiré ou déjà utilisé) ou « trop_rapide ». */
function captcha_check(array $cfg, string $dataDir, string $token, string $answer): string
{
    $raw = b64u_dec($token);
    $p = $raw === false ? null : json_decode($raw, true);
    if (!is_array($p) || !isset($p['n'], $p['e'], $p['h']) || !preg_match('/^[a-f0-9]{24}$/', (string) $p['n'])) {
        return 'captcha';
    }
    $exp = (int) $p['e'];
    if ($exp < time()) {
        return 'captcha';
    }
    $answer = trim($answer);
    if (!preg_match('/^-?\d{1,3}$/', $answer)) {
        return 'captcha';
    }
    $expected = hash_hmac('sha256', ((int) $answer) . '|' . $p['n'] . '|' . $exp, $cfg['secret']);
    if (!hash_equals($expected, (string) $p['h'])) {
        return 'captcha';
    }
    // Délai minimal entre l'affichage du captcha (horloge du serveur) et l'envoi
    if (time() - ($exp - 1200) < 3) {
        return 'trop_rapide';
    }
    $used = "$dataDir/nonces/" . $p['n'];
    if (is_file($used)) {
        return 'captcha'; // jeton déjà utilisé
    }
    @touch($used);
    return 'ok';
}

/* ---------- SMTP (STARTTLS + AUTH LOGIN) ---------- */

function smtp_send(array $cfg, string $to, string $message): void
{
    $fp = @stream_socket_client('tcp://' . $cfg['smtp_host'] . ':' . $cfg['smtp_port'], $errno, $errstr, 15);
    if (!$fp) {
        throw new RuntimeException("connexion SMTP impossible : $errstr");
    }
    stream_set_timeout($fp, 20);
    $read = static function () use ($fp): string {
        $resp = '';
        while (($line = fgets($fp, 1024)) !== false) {
            $resp .= $line;
            if (strlen($line) < 4 || $line[3] === ' ') {
                break;
            }
        }
        return $resp;
    };
    $cmd = static function (string $c, array $ok) use ($fp, $read): string {
        if ($c !== '') {
            fwrite($fp, $c . "\r\n");
        }
        $r = $read();
        if (!in_array((int) substr($r, 0, 3), $ok, true)) {
            throw new RuntimeException('SMTP : ' . trim($r));
        }
        return $r;
    };
    try {
        $cmd('', [220]);
        $cmd('EHLO excelcisgroup.com', [250]);
        $cmd('STARTTLS', [220]);
        if (!stream_socket_enable_crypto($fp, true, STREAM_CRYPTO_METHOD_TLSv1_2_CLIENT | STREAM_CRYPTO_METHOD_TLSv1_3_CLIENT)) {
            throw new RuntimeException('TLS impossible');
        }
        $cmd('EHLO excelcisgroup.com', [250]);
        $cmd('AUTH LOGIN', [334]);
        $cmd(base64_encode($cfg['smtp_user']), [334]);
        $cmd(base64_encode($cfg['smtp_pass']), [235]);
        $cmd('MAIL FROM:<' . $cfg['from'] . '>', [250]);
        $cmd('RCPT TO:<' . $to . '>', [250, 251]);
        $cmd('DATA', [354]);
        fwrite($fp, $message . "\r\n.\r\n");
        $cmd('', [250]);
        $cmd('QUIT', [221]);
    } finally {
        fclose($fp);
    }
}

function encode_header(string $s): string
{
    return '=?UTF-8?B?' . base64_encode($s) . '?=';
}

/* ---------- Envoi d'une demande ---------- */

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    out(405, ['ok' => false, 'error' => 'methode']);
}

$in = json_decode((string) file_get_contents('php://input', false, null, 0, 20000), true);
if (!is_array($in)) {
    out(400, ['ok' => false, 'error' => 'requete']);
}

// Champ piège : rempli uniquement par les robots → on fait comme si tout allait bien
if (trim((string) ($in['website'] ?? '')) !== '') {
    out(200, ['ok' => true]);
}

$check = captcha_check($cfg, $dataDir, (string) ($in['captchaToken'] ?? ''), (string) ($in['captchaAnswer'] ?? ''));
if ($check !== 'ok') {
    out(400, ['ok' => false, 'error' => $check]);
}

// Limite : 5 envois par heure et par adresse IP
$ip = client_ip();
$rateFile = "$dataDir/rate/" . hash('sha256', $ip . $cfg['secret']);
$now = time();
$hits = array_filter(
    array_map('intval', is_file($rateFile) ? explode("\n", trim((string) file_get_contents($rateFile))) : []),
    static fn (int $t): bool => $t > $now - 3600
);
if (count($hits) >= 5) {
    out(429, ['ok' => false, 'error' => 'limite']);
}

$type = ($in['type'] ?? '') === 'formation' ? 'formation' : 'projet';
$name = clean_line((string) ($in['name'] ?? ''), 120);
$org = clean_line((string) ($in['organization'] ?? ''), 160);
$email = clean_line((string) ($in['email'] ?? ''), 160);
$phone = clean_line((string) ($in['phone'] ?? ''), 40);
$subjectInfo = clean_line((string) ($in['subject'] ?? ''), 200);
$message = mb_substr(trim(str_replace("\r", '', (string) ($in['message'] ?? ''))), 0, 5000);

if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    out(400, ['ok' => false, 'error' => 'champs']);
}
if ($type === 'projet' && $message === '') {
    out(400, ['ok' => false, 'error' => 'champs']);
}

$cfg['smtp_pass'] = is_file($cfg['smtp_pass_file']) ? str_replace(' ', '', trim((string) file_get_contents($cfg['smtp_pass_file']))) : '';
if ($cfg['smtp_pass'] === '') {
    error_log('[excelcis-contact] mot de passe SMTP non configuré');
    out(503, ['ok' => false, 'error' => 'indisponible']);
}

$title = $type === 'formation' ? 'Demande de formation' : 'Demande de projet';
$subject = "[Site] $title" . ($subjectInfo !== '' ? " : $subjectInfo" : '') . " — $name";
$lines = [
    "$title reçue depuis excelcisgroup.com",
    '',
    "Nom : $name",
    'Organisation : ' . ($org !== '' ? $org : '—'),
    "E-mail : $email",
    'Téléphone : ' . ($phone !== '' ? $phone : '—'),
    ($type === 'formation' ? 'Formation : ' : 'Besoin : ') . ($subjectInfo !== '' ? $subjectInfo : '—'),
    '',
    'Message :',
    $message !== '' ? $message : '—',
    '',
    '—',
    'Envoyé le ' . gmdate('d/m/Y à H:i') . ' (UTC). Répondez directement à ce message pour écrire au demandeur.',
];
$body = implode("\r\n", $lines);

$headers = [
    'Date: ' . date(DATE_RFC2822),
    'From: ' . encode_header('Site Excelcis Group') . ' <' . $cfg['from'] . '>',
    'To: <' . $cfg['to'] . '>',
    'Reply-To: ' . encode_header($name) . " <$email>",
    'Subject: ' . encode_header($subject),
    'Message-ID: <' . bin2hex(random_bytes(12)) . '@excelcisgroup.com>',
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
];
$raw = implode("\r\n", $headers) . "\r\n\r\n" . rtrim(chunk_split(base64_encode($body), 76, "\r\n"));

try {
    smtp_send($cfg, $cfg['to'], $raw);
} catch (Throwable $e) {
    error_log('[excelcis-contact] ' . $e->getMessage());
    out(502, ['ok' => false, 'error' => 'envoi']);
}

$hits[] = $now;
@file_put_contents($rateFile, implode("\n", $hits), LOCK_EX);

// Nettoyage occasionnel des jetons expirés
if (random_int(1, 20) === 1) {
    foreach (glob("$dataDir/nonces/*") ?: [] as $f) {
        if (@filemtime($f) < $now - 3600) {
            @unlink($f);
        }
    }
}

out(200, ['ok' => true]);
