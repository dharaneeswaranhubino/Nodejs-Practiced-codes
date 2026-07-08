-- MySQL dump 10.13  Distrib 8.0.45, for Win64 (x86_64)
--
-- Host: localhost    Database: todo_app
-- ------------------------------------------------------
-- Server version	8.0.45

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `new_todos`
--

DROP TABLE IF EXISTS `new_todos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `new_todos` (
  `id` int NOT NULL AUTO_INCREMENT,
  `tasks` text,
  `createdAt` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `completedAt` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `taskStatus` enum('pending','completed','rejected') NOT NULL,
  `statusCode` int DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=27 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `new_todos`
--

LOCK TABLES `new_todos` WRITE;
/*!40000 ALTER TABLE `new_todos` DISABLE KEYS */;
INSERT INTO `new_todos` VALUES (10,'Pay electricity bill','2026-02-19 04:31:54','2026-02-19 04:47:20','2026-02-19 04:47:21','completed',1),(11,'Call the dentist','2026-02-19 04:32:00','2026-02-19 04:47:23','2026-02-19 04:47:24','completed',1),(12,'Clean the house','2026-02-19 04:32:06','2026-02-19 04:40:46','2026-02-19 04:40:47','completed',1),(13,'Read a book','2026-02-19 04:32:11','2026-02-19 04:32:11','2026-02-19 04:32:11','pending',0),(14,'Fix the leaking tap','2026-02-19 04:32:17','2026-02-19 04:32:17','2026-02-19 04:32:17','pending',0),(15,'Send project report','2026-02-19 04:32:22','2026-02-19 04:32:22','2026-02-19 04:32:22','pending',0),(16,'Water the plants','2026-02-19 04:32:28','2026-02-19 04:32:28','2026-02-19 04:32:28','pending',0),(17,'Renew car insurance','2026-02-19 04:32:35','2026-02-19 04:32:35','2026-02-19 04:32:35','pending',0),(18,'Schedule team meeting','2026-02-19 04:32:41','2026-02-19 04:32:41','2026-02-19 04:32:41','pending',0),(19,'Do the laundry','2026-02-19 04:32:54','2026-02-19 04:32:54','2026-02-19 04:32:54','pending',0),(20,'Organize the desk','2026-02-19 04:32:59','2026-02-19 04:32:59','2026-02-19 04:32:59','pending',0),(21,'Back up laptop files','2026-02-19 04:33:04','2026-02-19 04:33:04','2026-02-19 04:33:04','pending',0),(22,'Reply to pending emails','2026-02-19 04:33:10','2026-02-19 04:33:10','2026-02-19 04:33:10','pending',0),(23,'Book flight tickets','2026-02-19 04:33:15','2026-02-19 05:02:08','2026-02-19 05:02:08','pending',0),(24,'Pick up kids from school','2026-02-19 04:33:20','2026-02-19 04:47:40','2026-02-19 04:47:41','completed',1);
/*!40000 ALTER TABLE `new_todos` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-02-19 19:04:45
