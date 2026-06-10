<?php
$host = "localhost";
$user = "krishnj_desire";
$pass = "XSm88dBZvejqcrgCQ4V9";
$db = "krishnj_event";

$conn = new mysqli($host, $user, $pass, $db);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
?>