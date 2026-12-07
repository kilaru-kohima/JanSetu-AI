-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- Host: localhost    Database: jansetu_db
-- ------------------------------------------------------
-- Server version	8.0.46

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
-- Table structure for table `schemes`
--

DROP TABLE IF EXISTS `schemes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `schemes` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `category` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `description` varchar(2000) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `description_telugu` varchar(2000) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `eligibility` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `name_telugu` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `official_link` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=35 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `schemes`
--

LOCK TABLES `schemes` WRITE;
/*!40000 ALTER TABLE `schemes` DISABLE KEYS */;
INSERT INTO `schemes` VALUES (1,'farmer','Financial assistance for eligible farmers.','అర్హులైన రైతులకు ఆర్థిక సహాయం.','Eligible landholding farmer families.','PM-KISAN','పీఎం కిసాన్','https://www.pmkisan.gov.in/'),(2,'student','Government scholarships for eligible students.','అర్హులైన విద్యార్థులకు ఉపకార వేతనాలు.','Depends on individual scholarship requirements.','National Scholarship Portal','జాతీయ స్కాలర్‌షిప్ పోర్టల్','https://scholarships.gov.in/'),(3,'women','LPG connections for eligible households.','అర్హులైన కుటుంబాలకు ఎల్పీజీ కనెక్షన్లు.','Eligible adult women from poor households without an existing LPG connection.','PM Ujjwala Yojana','ప్రధానమంత్రి ఉజ్వల యోజన','https://www.pmuy.gov.in/'),(4,'farmer','Provides credit facilities for agricultural and related activities.','వ్యవసాయం మరియు అనుబంధ కార్యకలాపాలకు రుణ సదుపాయాలు అందిస్తుంది.','Eligible cultivators, tenant farmers and recognised farmer groups, subject to bank requirements.','Kisan Credit Card','కిసాన్ క్రెడిట్ కార్డు','https://fasalrin.gov.in/eligibility'),(5,'farmer','Crop insurance against covered agricultural losses.','పంట నష్టాలకు బీమా రక్షణ అందిస్తుంది.','Farmers cultivating notified crops in notified areas during the applicable season.','PM Fasal Bima Yojana','ప్రధానమంత్రి ఫసల్ బీమా యోజన','https://pmfby.gov.in/'),(6,'farmer','Provides soil testing and recommendations on nutrient management.','భూసార పరీక్షలు మరియు ఎరువుల వినియోగంపై సూచనలు అందిస్తుంది.','Indian farmers, subject to local soil testing arrangements.','Soil Health Card Scheme','భూసార ఆరోగ్య కార్డు పథకం','https://soilhealth.dac.gov.in/'),(7,'student','Scholarship assistance for girls pursuing technical education.','సాంకేతిక విద్యను అభ్యసించే బాలికలకు ఉపకార వేతనం.','Girl students meeting the applicable technical course, institution and scholarship requirements.','AICTE Pragati Scholarship','ఏఐసీటీఈ ప్రగతి ఉపకార వేతనం','https://scholarships.gov.in/All-Scholarships'),(8,'student','Educational assistance for students with disabilities pursuing technical courses.','సాంకేతిక విద్యను అభ్యసించే దివ్యాంగ విద్యార్థులకు ఆర్థిక సహాయం.','Students with disabilities meeting AICTE course and scholarship eligibility rules.','AICTE Saksham Scholarship','ఏఐసీటీఈ సక్షమ్ ఉపకార వేతనం','https://scholarships.gov.in/All-Scholarships'),(9,'student','Financial assistance for meritorious college and university students.','ప్రతిభావంతులైన కళాశాల మరియు విశ్వవిద్యాలయ విద్యార్థులకు ఆర్థిక సహాయం.','Regular higher education students meeting Class 12 merit, family income and other scholarship conditions.','PM-USP Central Sector Scholarship','ప్రధానమంత్రి ఉన్నత విద్య ఉపకార వేతనం','https://scholarships.gov.in/'),(10,'women','Maternity financial assistance for eligible pregnant and lactating women.','అర్హులైన గర్భిణీ మరియు బాలింతలకు ఆర్థిక సహాయం.','Women meeting maternity, social or economic eligibility and applicable child-related conditions.','PM Matru Vandana Yojana','ప్రధానమంత్రి మాతృ వందన యోజన','https://pmmvy.wcd.gov.in/'),(11,'housing','Housing assistance for eligible rural households.','అర్హులైన గ్రామీణ కుటుంబాలకు గృహ నిర్మాణ సహాయం.','Rural households without adequate permanent housing, subject to government survey and verification.','PM Awas Yojana Gramin','ప్రధానమంత్రి గ్రామీణ ఆవాస యోజన','https://pmayg.nic.in/'),(12,'housing','Affordable housing support for eligible urban families.','అర్హులైన పట్టణ కుటుంబాలకు అందుబాటు ధరలో గృహ సహాయం.','Urban EWS, LIG or MIG families without a permanent house, subject to income and previous benefit restrictions.','PM Awas Yojana Urban 2.0','ప్రధానమంత్రి పట్టణ ఆవాస యోజన','https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx'),(13,'senior','Hospitalisation coverage under PM-JAY for eligible senior citizens.','అర్హులైన వృద్ధులకు ఆసుపత్రి చికిత్స కోసం ఆరోగ్య రక్షణ.','Senior citizens aged 70 years or above, regardless of income, subject to enrolment requirements.','Ayushman Bharat for Senior Citizens','వృద్ధులకు ఆయుష్మాన్ భారత్','https://beneficiary.nha.gov.in/'),(14,'employment','Skill development, tools, market assistance and credit support for traditional artisans.','సాంప్రదాయ చేతివృత్తుల వారికి నైపుణ్య శిక్షణ, పనిముట్లు మరియు రుణ సహాయం.','Self-employed artisans aged 18 or above in notified traditional trades, subject to scheme restrictions.','PM Vishwakarma','ప్రధానమంత్రి విశ్వకర్మ','https://pmvishwakarma.gov.in/'),(15,'employment','Working capital loans for eligible street vendors.','అర్హులైన వీధి వ్యాపారులకు వ్యాపార పెట్టుబడి రుణాలు.','Street vendors with applicable local authority identification or recommendation.','PM SVANidhi','ప్రధానమంత్రి స్వనిధి','https://pmsvanidhi.mohua.gov.in/'),(16,'employment','Credit support for eligible micro businesses.','అర్హులైన సూక్ష్మ వ్యాపారాలకు రుణ సహాయం.','Eligible micro enterprises in permitted business activities, subject to lender approval.','Pradhan Mantri MUDRA Yojana','ప్రధానమంత్రి ముద్ర యోజన','https://www.mudra.org.in/'),(17,'senior','Social pension support for eligible elderly people, formerly known as IGNOAPS.','అర్హులైన వృద్ధులకు సామాజిక పింఛను సహాయం.','Persons aged 60 or above from eligible below-poverty-line households.','PM Vridhavastha Pension Yojana','ప్రధానమంత్రి వృద్ధాప్య పింఛను యోజన','https://nsap.nic.in/'),(18,'disability','Provides assistive aids and devices to eligible persons with disabilities.','అర్హులైన దివ్యాంగులకు సహాయక పరికరాలను అందిస్తుంది.','Persons meeting disability certification, income, identification and other scheme requirements.','ADIP Scheme','దివ్యాంగుల సహాయక పరికరాల పథకం','https://adip.depwd.gov.in/'),(19,'finance','Provides access to basic banking services and financial inclusion.','ప్రాథమిక బ్యాంకింగ్ సేవలను అందుబాటులోకి తెస్తుంది.','Unbanked Indian citizens meeting applicable bank account and KYC requirements.','PM Jan Dhan Yojana','ప్రధానమంత్రి జనధన్ యోజన','https://pmjdy.gov.in/'),(20,'employment','Vocational skill training and certification for eligible candidates.','అర్హులైన అభ్యర్థులకు వృత్తి నైపుణ్య శిక్షణ మరియు ధృవీకరణ.','Indian candidates meeting Aadhaar, age and relevant training course requirements.','PM Kaushal Vikas Yojana','ప్రధానమంత్రి కౌశల్ వికాస్ యోజన','https://www.skillindiadigital.gov.in/');
/*!40000 ALTER TABLE `schemes` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-07 10:25:21
