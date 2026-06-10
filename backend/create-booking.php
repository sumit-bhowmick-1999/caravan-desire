<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json");

// ✅ Handle preflight request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

include "db.php";

$data = json_decode(file_get_contents("php://input"), true);

// ❌ STOP if empty request
if (!$data || empty($data['phone']) || empty($data['name'])) {
    echo json_encode(["status" => "error", "message" => "Invalid data"]);
    exit();
}

$phone = $data['phone'];
$name = $data['name'];
$email = $data['email'];
$date = $data['date'];
$time = $data['time'];
$note = $data['note'];
$custom_items = json_encode($data['customItems'] ?? []);
$category = $data['category'] ?? '';

$sql = "INSERT INTO bookings 
(phone, name, email, event_date, event_time, note, custom_items, category) 
VALUES (?, ?, ?, ?, ?, ?, ?, ?)";

$stmt = $conn->prepare($sql);
$stmt->bind_param("ssssssss", $phone, $name, $email, $date, $time, $note, $custom_items, $category);

if ($stmt->execute()) {
    echo json_encode(["status" => "success"]);
} else {
    echo json_encode(["status" => "error"]);
}
?>