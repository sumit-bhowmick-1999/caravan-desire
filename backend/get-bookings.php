<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

include "db.php";

$sql = "SELECT * FROM bookings ORDER BY id DESC";
$result = $conn->query($sql);

$data = [];

while ($row = $result->fetch_assoc()) {
    // Ensure status has a default if null
    if ($row['status'] === null) {
        $row['status'] = 'Pending';
    }
    $data[] = $row;
}

echo json_encode($data);
?>