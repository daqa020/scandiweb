<?php

declare(strict_types=1);

require_once __DIR__ . '/../vendor/autoload.php';

// CORS preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header('Access-Control-Allow-Origin: *');
    header('Access-Control-Allow-Headers: Content-Type, Authorization');
    header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
    http_response_code(200);
    exit;
}

$dispatcher = FastRoute\simpleDispatcher(function (FastRoute\RouteCollector $r) {
    $r->post('/graphql', [App\Controller\GraphQL::class, 'handle']);
});

$uri = $_SERVER['REQUEST_URI'];
// Strip query string
if (false !== $pos = strpos($uri, '?')) {
    $uri = substr($uri, 0, $pos);
}
$uri = rawurldecode($uri);

$routeInfo = $dispatcher->dispatch(
    $_SERVER['REQUEST_METHOD'],
    $uri
);

switch ($routeInfo[0]) {
    case FastRoute\Dispatcher::NOT_FOUND:
        // Serve SPA for non-API routes (frontend routing)
        $spaIndex = __DIR__ . '/../frontend/dist/index.html';
        if (file_exists($spaIndex)) {
            header('Content-Type: text/html');
            readfile($spaIndex);
        } else {
            http_response_code(404);
            header('Content-Type: application/json');
            echo json_encode(['error' => 'Not Found']);
        }
        break;
    case FastRoute\Dispatcher::METHOD_NOT_ALLOWED:
        // Allow GET requests to serve SPA (e.g., GET /graphql should not 405)
        $spaIndex = __DIR__ . '/../frontend/dist/index.html';
        if ($_SERVER['REQUEST_METHOD'] === 'GET' && file_exists($spaIndex)) {
            header('Content-Type: text/html');
            readfile($spaIndex);
        } else {
            http_response_code(405);
            header('Content-Type: application/json');
            echo json_encode(['error' => 'Method Not Allowed']);
        }
        break;
    case FastRoute\Dispatcher::FOUND:
        $handler = $routeInfo[1];
        $vars = $routeInfo[2];
        echo $handler($vars);
        break;
}