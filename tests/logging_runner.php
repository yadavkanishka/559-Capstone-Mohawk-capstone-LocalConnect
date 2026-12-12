
<?php

require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../includes/functions.php';

$action = $argv[1] ?? '';

if ($action !== 'success') {
    fwrite(STDERR, "Invalid test action.\n");
    exit(1);
}

try {
    $result = log_error(
        'TEST',
        'LocalConnect logging test',
        'Week 11 automated logging test'
    );

    if ($result === true) {
        echo 'true';
        exit(0);
    }

    echo 'false';
    exit(1);

} catch (Throwable $e) {
    fwrite(STDERR, "Logging test failed: " . $e->getMessage());
    exit(1);
}