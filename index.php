<?php
declare(strict_types=1);

require __DIR__ . '/app/project_store.php';

header('X-Robots-Tag: noindex, nofollow, noarchive, nosnippet', true);
header('Cache-Control: no-cache, must-revalidate', true);

$token = $_GET['p'] ?? $_GET['embed'] ?? '';
$embed = isset($_GET['embed']);
$base = rtrim(str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME'] ?? '')), '/');
$base = $base === '' ? '/' : $base . '/';
$refresh = (string) ($_GET['_refresh'] ?? '');
$refresh = preg_match('/^[0-9]{1,20}$/', $refresh) ? '-' . $refresh : '';
$assetVersion = static function (string $path) use ($refresh): string {
    return substr(hash_file('sha256', __DIR__ . '/' . $path), 0, 12) . $refresh;
};
$assetUrl = static function (string $path) use ($base, $assetVersion): string {
    return htmlspecialchars($base . $path . '?v=' . $assetVersion($path), ENT_QUOTES, 'UTF-8');
};
if ($token && !dataflow_valid_token((string) $token)) {
    http_response_code(404);
    exit('Project not found.');
}
?><!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex,nofollow,noarchive,nosnippet">
  <meta name="googlebot" content="noindex,nofollow,noarchive,nosnippet">
  <title>Dataflow</title>
  <link rel="icon" type="image/svg+xml" href="<?= $assetUrl('assets/favicon.svg') ?>">
  <link rel="stylesheet" href="<?= $assetUrl('assets/css/app.css') ?>">
  <script>
    window.DATAFLOW_BOOT = {
      token: <?= json_encode((string) $token) ?>,
      embed: <?= $embed ? 'true' : 'false' ?>,
      home: <?= (!$token && !$embed) ? 'true' : 'false' ?>,
      base: <?= json_encode($base) ?>,
      worldVersion: <?= json_encode($assetVersion('assets/data/world-countries.geojson')) ?>
    };
  </script>
</head>
<body class="<?= $embed ? 'embed-mode' : '' ?>">
  <div id="app"></div>
  <script src="<?= $assetUrl('assets/vendor/html2canvas/html2canvas.min.js') ?>"></script>
  <script src="<?= $assetUrl('assets/vendor/jspdf/jspdf.umd.min.js') ?>"></script>
  <script src="<?= $assetUrl('assets/vendor/fflate/index.js') ?>"></script>
  <script src="<?= $assetUrl('assets/js/tikz-export.js') ?>"></script>
  <script src="<?= $assetUrl('assets/js/app.js') ?>"></script>
</body>
</html>
