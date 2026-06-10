-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Apr 28, 2026 at 02:36 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `event`
--

-- --------------------------------------------------------

--
-- Table structure for table `bookings`
--

CREATE TABLE `bookings` (
  `id` int(11) NOT NULL,
  `category` varchar(50) DEFAULT NULL,
  `phone` varchar(15) DEFAULT NULL,
  `name` varchar(100) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `event_date` date DEFAULT NULL,
  `event_time` time DEFAULT NULL,
  `note` text DEFAULT NULL,
  `custom_items` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `status` varchar(50) DEFAULT 'Pending',
  `agent_name` varchar(55) DEFAULT NULL,
  `agent_phone` varchar(15) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `bookings`
--

INSERT INTO `bookings` (`id`, `category`, `phone`, `name`, `email`, `event_date`, `event_time`, `note`, `custom_items`, `created_at`, `status`, `agent_name`, `agent_phone`) VALUES
(9, 'birthday', '7998082905', 'ss', 's@gmail.com', '2026-04-25', '11:25:00', 'sdadawsde', '[\"https:\\/\\/images.unsplash.com\\/photo-1574781330855-d0db8cc6a79c?w=600\",\"https:\\/\\/images.unsplash.com\\/photo-1492684223066-81342ee5ff30?w=600\",\"https:\\/\\/images.unsplash.com\\/photo-1514525253161-7a46d19cd819?w=600\"]', '2026-04-22 05:56:04', 'Completed', NULL, NULL),
(10, 'anniversary', '9905602902', 'hgjfthy', 'est@gmail.com', '2026-05-03', '11:28:00', '', '[]', '2026-04-22 05:59:04', 'Pending', NULL, NULL),
(11, 'birthday', '7998082901', 'dgtrdgt', 'f@d.c', '2026-04-25', '16:12:00', '', '[]', '2026-04-22 06:38:16', 'Pending', NULL, NULL),
(12, 'birthday', '7998082902', 'asdad', 'a@s.c', '2026-04-26', '12:55:00', '', '[]', '2026-04-24 07:26:39', 'Completed', NULL, NULL),
(13, 'birthday', '9330716426', 'Rajib', 'adityachowdhury7059@gmail.com', '2026-04-29', '15:15:00', 'make it beutifull ', '[]', '2026-04-28 07:46:15', 'Confirmed', NULL, NULL),
(14, 'birthday', '7998082905', 'Nibedita Mukherjee', 'comjoytest@gmail.com', '2026-05-02', '16:15:00', 'dsADS', '[]', '2026-04-28 10:45:30', 'Cancelled', NULL, NULL),
(15, 'birthday', '9876543210', 'Nibedita Mukherjee', 'comjoytest@gmail.com', '2026-05-02', '16:56:00', 'gh', '[]', '2026-04-28 11:26:15', 'Pending', NULL, NULL),
(17, 'birthday', '9674032954', 'dhakal', 'comjoytest@gmail.com', '2026-05-01', '17:06:00', 'iokimkkmk', '[]', '2026-04-28 11:36:48', 'Completed', 'ytyt', '5445'),
(18, 'birthday', '7998082902', 'asdad', 'a@s.c', '2026-05-08', '19:26:00', 'okokoo', '[]', '2026-04-28 11:55:10', 'Confirmed', 'jhkhjlkhj', '47848');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `bookings`
--
ALTER TABLE `bookings`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_booking` (`phone`,`event_date`,`event_time`),
  ADD UNIQUE KEY `phone` (`phone`,`event_date`,`event_time`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `bookings`
--
ALTER TABLE `bookings`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=19;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
