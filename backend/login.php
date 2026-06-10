<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

// ✅ Handle preflight request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

include 'db.php';

$data = json_decode(file_get_contents("php://input"), true);
$phone = $data['phone'] ?? '';

if (!preg_match('/^[0-9]{10}$/', $phone)) {
    echo json_encode(["status" => false, "message" => "Invalid phone"]);
    exit;
}

$sql = "SELECT * FROM bookings WHERE phone = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("s", $phone);
$stmt->execute();

$result = $stmt->get_result();

$bookings = [];

while ($row = $result->fetch_assoc()) {
    $bookings[] = $row;
}

if (count($bookings) > 0) {
    echo json_encode([
        "status" => true,
        "phone" => $phone,
        "data" => $bookings
    ]);
} else {
    echo json_encode([
        "status" => false,
        "message" => "No booking found"
    ]);
}