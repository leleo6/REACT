<?php
// Permitir CORS para que Vite en desarrollo pueda conectarse
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

// Si es una petición OPTIONS (preflight CORS), salimos temprano
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

// Simulamos una latencia para ver el "Cargando..." en React
sleep(1);

$productos = [
    [
        "id" => 1,
        "nombre" => "Auriculares Inalámbricos Pro",
        "descripcion" => "Auriculares con cancelación de ruido activa y hasta 30 horas de batería.",
        "precio" => 199.99,
        "imagen" => "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80"
    ],
    [
        "id" => 2,
        "nombre" => "Teclado Mecánico RGB",
        "descripcion" => "Teclado mecánico con switches rojos, ideal para programación y gaming.",
        "precio" => 89.50,
        "imagen" => "https://images.unsplash.com/photo-1595225476474-87563907a212?w=500&q=80"
    ],
    [
        "id" => 3,
        "nombre" => "Ratón Ergonómico Inalámbrico",
        "descripcion" => "Diseño ergonómico avanzado para reducir la tensión en la muñeca.",
        "precio" => 45.00,
        "imagen" => "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&q=80"
    ],
    [
        "id" => 4,
        "nombre" => "Monitor UltraWide 34\"",
        "descripcion" => "Monitor curvo ultrapanorámico para máxima productividad.",
        "precio" => 450.00,
        "imagen" => "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&q=80"
    ],
    [
        "id" => 5,
        "nombre" => "Webcam 4K HD",
        "descripcion" => "Cámara de alta definición con micrófono estéreo integrado.",
        "precio" => 120.00,
        "imagen" => "https://images.unsplash.com/photo-1626806787426-5910811b6325?w=500&q=80"
    ]
];

echo json_encode(["status" => "success", "data" => $productos]);
?>
