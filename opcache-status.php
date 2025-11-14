<?php
header('Content-Type: application/json');
if (!function_exists('opcache_get_status')) {
  echo json_encode(['error' => 'opcache not enabled']); exit;
}
$st = @opcache_get_status(false);
$cfg = @opcache_get_configuration();
echo json_encode(['status'=>$st,'config'=>$cfg], JSON_PRETTY_PRINT);
