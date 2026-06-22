<?php
// Permitir CORS
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

// Obtener los datos JSON que se envían desde React
$inputJSON = file_get_contents('php://input');
$input = json_decode($inputJSON, TRUE);

// Simulamos validación en backend y respuesta
sleep(1); // Latencia para ver estado de carga

if(isset($input['nombre']) && isset($input['email']) && isset($input['mensaje'])) {
    // Si llegan los datos correctamente
    echo json_encode([
        "status" => "success", 
        "message" => "¡Gracias " . htmlspecialchars($input['nombre']) . "! Hemos recibido tu mensaje correctamente."
    ]);
} else {
    // Si faltan datos (aunque React debería validar antes)
    http_response_code(400);
    echo json_encode([
        "status" => "error", 
        "message" => "Faltan datos requeridos."
    ]);
}
?>
