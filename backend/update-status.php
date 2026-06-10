<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

include "db.php";

$data = json_decode(file_get_contents("php://input"), true);

if (!isset($data['id'])) {
    echo json_encode(["success" => false, "error" => "Missing ID"]);
    exit;
}

$id = intval($data['id']);

// Optional fields
$status = isset($data['status']) ? $conn->real_escape_string($data['status']) : null;
$agent_name = isset($data['agent_name']) ? $conn->real_escape_string($data['agent_name']) : null;
$agent_phone = isset($data['agent_phone']) ? $conn->real_escape_string($data['agent_phone']) : null;

// Build dynamic query
$updates = [];

if ($status !== null) {
    $updates[] = "status = '$status'";
}
if ($agent_name !== null) {
    $updates[] = "agent_name = '$agent_name'";
}
if ($agent_phone !== null) {
    $updates[] = "agent_phone = '$agent_phone'";
}

if (empty($updates)) {
    echo json_encode(["success" => false, "error" => "No fields to update"]);
    exit;
}

$sql = "UPDATE bookings SET " . implode(", ", $updates) . " WHERE id = $id";

if ($conn->query($sql)) {
    echo json_encode(["success" => true]);
} else {
    echo json_encode(["success" => false, "error" => $conn->error]);
}

$conn->close();
?>