<?php
declare(strict_types=1);

/**
 * Meta Market — Telegram Bot API orqali buyurtmalarni yuborish (Backend)
 *
 * Muhim sozlamalar:
 * - Bot kanalga administrator qilib qo‘shilgan bo‘lishi kerak.
 * - BOT_TOKEN va CHAT_ID faqat shu PHP faylda saqlanadi (frontendga chiqarilmaydi).
 */

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

ini_set('display_errors', '0');
error_reporting(E_ALL);
date_default_timezone_set('Asia/Tashkent');

// ==========================================================================
// TELEGRAM BOT SOZLAMALARI (O‘zingizning token va kanal ID ni shu yerga yozing)
// ==========================================================================
$BOT_TOKEN = "9113786375:AAEdZk0tL8TKeO6Uhg6BqR5q5ytpHrmYmCw";
$CHAT_ID   = "-1005605002613";

// ==========================================================================
// YORDAMCHI FUNKSIYALAR
// ==========================================================================
function sendJsonResponse(int $statusCode, array $payload): void
{
    http_response_code($statusCode);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function cleanText(mixed $value, int $maxLength = 300): string
{
    if (!is_string($value) && !is_numeric($value)) {
        return '';
    }
    $text = trim((string) $value);
    // Zararli boshqaruv belgilarini olib tashlash (yangi qatorlar va tablardan tashqari)
    $text = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $text) ?? '';
    if (function_exists('mb_substr')) {
        return mb_substr($text, 0, $maxLength, 'UTF-8');
    }
    return substr($text, 0, $maxLength);
}

function formatSom(int|float $amount): string
{
    return number_format((float) round($amount), 0, '.', ' ') . " so‘m";
}

function formatQuantity(float $qty): string
{
    $rounded = round($qty, 3);
    if (floor($rounded) == $rounded) {
        return (string) (int) $rounded;
    }
    return rtrim(rtrim(number_format($rounded, 3, '.', ''), '0'), '.');
}

/**
 * Takroriy buyurtma yuborilishining oldini olish (idempotency tekshiruvi)
 */
function checkAndMarkOrderToken(string $token): bool
{
    if ($token === '') {
        return true;
    }
    $safeHash = hash('sha256', $token);
    $cacheDir = rtrim(sys_get_temp_dir(), DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR . 'meta_market_orders';
    if (!is_dir($cacheDir)) {
        @mkdir($cacheDir, 0750, true);
    }

    // 10 daqiqadan eski fayllarni tozalab turish
    $files = @glob($cacheDir . DIRECTORY_SEPARATOR . '*.lock');
    if (is_array($files)) {
        $expireBefore = time() - 600;
        foreach ($files as $file) {
            if (@filemtime($file) < $expireBefore) {
                @unlink($file);
            }
        }
    }

    $lockFile = $cacheDir . DIRECTORY_SEPARATOR . $safeHash . '.lock';
    if (file_exists($lockFile)) {
        return false; // Ushbu buyurtma allaqachon yuborilgan
    }

    return true;
}

function markOrderTokenCompleted(string $token): void
{
    if ($token === '') {
        return;
    }
    $safeHash = hash('sha256', $token);
    $cacheDir = rtrim(sys_get_temp_dir(), DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR . 'meta_market_orders';
    if (!is_dir($cacheDir)) {
        @mkdir($cacheDir, 0750, true);
    }
    @file_put_contents($cacheDir . DIRECTORY_SEPARATOR . $safeHash . '.lock', (string) time());
}

// ==========================================================================
// 1. SO‘ROV METODINI TEKSHIRISH
// ==========================================================================
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    sendJsonResponse(405, [
        'success' => false,
        'error'   => 'Faqat POST so‘rovlari qabul qilinadi.'
    ]);
}

if (trim($BOT_TOKEN) === '' || trim($CHAT_ID) === '') {
    sendJsonResponse(500, [
        'success' => false,
        'error'   => 'Telegram bot tokeni yoki kanal ID sozlanmagan.'
    ]);
}

// ==========================================================================
// 2. KIRUVCHI MA'LUMOTLARNI O‘QISH VA TEKSHIRISH
// ==========================================================================
$rawBody = file_get_contents('php://input');
$data = json_decode($rawBody ?: '', true);

if (!is_array($data)) {
    sendJsonResponse(400, [
        'success' => false,
        'error'   => 'Noto‘g‘ri ma\'lumot formati yuborildi.'
    ]);
}

$orderToken = cleanText($data['orderToken'] ?? '', 80);
if (!checkAndMarkOrderToken($orderToken)) {
    sendJsonResponse(409, [
        'success' => false,
        'error'   => 'Ushbu buyurtma allaqachon yuborilgan. Takroriy yuborish bloklandi.'
    ]);
}

$customer = $data['customer'] ?? null;
$items    = $data['items'] ?? null;

if (!is_array($customer) || !is_array($items) || count($items) === 0) {
    sendJsonResponse(400, [
        'success' => false,
        'error'   => 'Buyurtma ma\'lumotlari to‘liq emas.'
    ]);
}

$firstName = cleanText($customer['firstName'] ?? '', 80);
$lastName  = cleanText($customer['lastName'] ?? '', 80);
$phoneRaw  = cleanText($customer['phone'] ?? '', 30);
$address   = cleanText($customer['address'] ?? '', 250);
$comment   = cleanText($customer['comment'] ?? '', 400);

// Telefon raqamini +998XXXXXXXXX formatiga keltirish va tekshirish
$phoneDigits = preg_replace('/\D+/', '', $phoneRaw) ?? '';
if (str_starts_with($phoneDigits, '998') && strlen($phoneDigits) === 12) {
    $phone = '+' . $phoneDigits;
} else {
    $phone = $phoneRaw;
}

if (mb_strlen($firstName, 'UTF-8') < 2) {
    sendJsonResponse(422, [
        'success' => false,
        'error'   => 'Iltimos, ismingizni to‘g‘ri kiriting.'
    ]);
}

if (mb_strlen($lastName, 'UTF-8') < 2) {
    sendJsonResponse(422, [
        'success' => false,
        'error'   => 'Iltimos, familiyangizni to‘g‘ri kiriting.'
    ]);
}

if (!preg_match('/^\+998\d{9}$/', $phone)) {
    sendJsonResponse(422, [
        'success' => false,
        'error'   => 'Telefon raqami +998901234567 formatida bo‘lishi shart.'
    ]);
}

if (mb_strlen($address, 'UTF-8') < 5) {
    sendJsonResponse(422, [
        'success' => false,
        'error'   => 'Iltimos, yetkazib berish manzilini to‘liq kiriting.'
    ]);
}

// Mahsulotlarni tekshirish va umumiy narxni serverda qayta hisoblash
$allowedUnits = ['kg', 'litr', 'dona', 'gramm'];
$validatedItems = [];
$grandTotal = 0;

foreach ($items as $item) {
    if (!is_array($item)) {
        continue;
    }

    $name      = cleanText($item['name'] ?? '', 120);
    $unit      = cleanText($item['unit'] ?? '', 20);
    $qty       = isset($item['qty']) ? (float) $item['qty'] : 0.0;
    $unitPrice = isset($item['unitPrice']) ? (float) $item['unitPrice'] : 0.0;

    if ($name === '' || $qty <= 0 || $unitPrice <= 0) {
        continue;
    }

    if (!in_array($unit, $allowedUnits, true)) {
        $unit = 'dona';
    }

    $lineTotal = (int) round($unitPrice * $qty);
    $grandTotal += $lineTotal;

    $validatedItems[] = [
        'name'      => $name,
        'qty'       => $qty,
        'unit'      => $unit,
        'lineTotal' => $lineTotal
    ];
}

if (count($validatedItems) === 0) {
    sendJsonResponse(422, [
        'success' => false,
        'error'   => 'Buyurtmada yaroqli mahsulotlar topilmadi.'
    ]);
}

// ==========================================================================
// 3. TELEGRAM XABARINI TAYYORLASH
// ==========================================================================
$orderDate = date('d.m.Y');
$orderTime = date('H:i');

$lines = [];
$lines[] = "🛒 YANGI BUYURTMA!";
$lines[] = "";
$lines[] = "👤 Xaridor: {$firstName} {$lastName}";
$lines[] = "📞 Telefon: {$phone}";
$lines[] = "📍 Manzil: {$address}";
$lines[] = "";
$lines[] = "📦 BUYURTMA MAHSULOTLARI:";
$lines[] = "";

foreach ($validatedItems as $index => $item) {
    $num = $index + 1;
    $qtyStr = formatQuantity($item['qty']) . ' ' . $item['unit'];
    $priceStr = formatSom($item['lineTotal']);

    $lines[] = "{$num}. {$item['name']}";
    $lines[] = "   Miqdori: {$qtyStr}";
    $lines[] = "   Narxi: {$priceStr}";
    $lines[] = "";
}

$lines[] = "💰 UMUMIY SUMMA: " . formatSom($grandTotal);
$lines[] = "";
$lines[] = "📝 Izoh: " . ($comment !== '' ? $comment : "Izoh qoldirilmagan");
$lines[] = "";
$lines[] = "📅 Sana: {$orderDate}";
$lines[] = "⏰ Vaqt: {$orderTime}";

$messageText = implode("\n", $lines);

// ==========================================================================
// 4. TELEGRAM BOT API (sendMessage) ORQALI YUBORISH
// ==========================================================================
$apiUrl = "https://api.telegram.org/bot{$BOT_TOKEN}/sendMessage";
$postFields = [
    'chat_id' => $CHAT_ID,
    'text'    => $messageText
];

$responseBody = false;
$httpCode     = 0;
$curlError    = '';

if (function_exists('curl_init')) {
    $ch = curl_init();
    curl_setopt_array($ch, [
        CURLOPT_URL            => $apiUrl,
        CURLOPT_POST           => true,
        CURLOPT_POSTFIELDS     => http_build_query($postFields),
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT => 10,
        CURLOPT_TIMEOUT        => 15,
        CURLOPT_SSL_VERIFYPEER => true
    ]);

    $responseBody = curl_exec($ch);
    $httpCode     = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $curlError    = curl_error($ch);
    $ch           = null;
} else {
    $context = stream_context_create([
        'http' => [
            'method'        => 'POST',
            'header'        => "Content-Type: application/x-www-form-urlencoded\r\n",
            'content'       => http_build_query($postFields),
            'timeout'       => 15,
            'ignore_errors' => true
        ]
    ]);
    $responseBody = @file_get_contents($apiUrl, false, $context);
    $headers = function_exists('http_get_last_response_headers') ? http_get_last_response_headers() : [];
    if (is_array($headers) && isset($headers[0]) && preg_match('/\s(\d{3})\s/', $headers[0], $m)) {
        $httpCode = (int) $m[1];
    }
}

if ($responseBody === false) {
    sendJsonResponse(502, [
        'success' => false,
        'error'   => 'Telegram serveriga ulanib bo‘lmadi.' . ($curlError !== '' ? ' (' . $curlError . ')' : '')
    ]);
}

$tgResult = json_decode((string) $responseBody, true);

if ($httpCode !== 200 || !is_array($tgResult) || empty($tgResult['ok'])) {
    $tgDesc = is_array($tgResult) && isset($tgResult['description'])
        ? (string) $tgResult['description']
        : 'Noma\'lum Telegram API xatoligi';

    sendJsonResponse(502, [
        'success'     => false,
        'error'       => "Telegramga yuborishda xatolik: {$tgDesc}",
        'telegram_ok' => false
    ]);
}

// Faqat muvaffaqiyatli yuborilgandan so‘ng tokenni yopilgan deb belgilaymiz
markOrderTokenCompleted($orderToken);

sendJsonResponse(200, [
    'success'             => true,
    'message'             => 'Buyurtma Telegram kanalga muvaffaqiyatli yuborildi!',
    'telegram_message_id' => $tgResult['result']['message_id'] ?? null,
    'totalAmount'         => $grandTotal,
    'date'                => $orderDate,
    'time'                => $orderTime
]);
