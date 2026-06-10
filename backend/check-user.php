<?php
// ✅ CORS FIX
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json");

// ✅ Handle preflight request (VERY IMPORTANT)
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

include "db.php";

$data = json_decode(file_get_contents("php://input"), true);
$phone = trim($data['phone'] ?? '');

if (!$phone) {
    echo json_encode(["status" => "error"]);
    exit();
}

// ✅ Fetch latest user by phone
$sql = "SELECT name, email 
        FROM bookings 
        WHERE phone LIKE ? 
        ORDER BY id DESC 
        LIMIT 1";

$searchPhone = "%" . $phone;

$stmt = $conn->prepare($sql);
$stmt->bind_param("s", $searchPhone);
$stmt->execute();

$result = $stmt->get_result();

if ($row = $result->fetch_assoc()) {
    echo json_encode([
        "status" => "exists",
        "name" => $row['name'],
        "email" => $row['email']
    ]);
} else {
    echo json_encode(["status" => "new"]);
}
?>