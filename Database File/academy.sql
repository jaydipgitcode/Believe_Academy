-- ===== RESET DATABASE =====
DROP DATABASE IF EXISTS Academy_Data;
CREATE DATABASE Academy_Data;
USE Academy_Data;

-- ===== MAIN SUBJECT TABLE =====
CREATE TABLE main_subjects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    color VARCHAR(20) NOT NULL
);

-- ===== SUB SUBJECT TABLE =====
CREATE TABLE sub_subjects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    main_subject_id INT NOT NULL,
    name VARCHAR(100) NOT NULL,
    color VARCHAR(20) NOT NULL,
    FOREIGN KEY (main_subject_id) REFERENCES main_subjects(id) ON DELETE CASCADE
);

-- ===== INSERT MAIN SUBJECTS (15 WITH COLORS) =====
INSERT INTO main_subjects (name, color) VALUES
('UPSC', '#ff6b6b'),
('IBPS', '#4ecdc4'),
('SSC', '#1a73e8'),
('GPSC', '#f7b731'),
('PSI/CONSTABLE', '#20bf6b'),
('CLASS 3', '#a55eea'),
('IELTS', '#fd9644'),
('GRAPHICS DESIGN', '#2d98da'),
('Spoken English', '#eb3b5a'),
('STD 10', '#8854d0'),
('STD 12', '#fa8231'),
('IT Courses', '#3867d6'),
('GATE', '#0fb9b1'),
('GRE', '#a5b1c2'),
('NEET', '#26de81');

-- ===== INSERT SUB SUBJECTS (WITH COLORS) =====
INSERT INTO sub_subjects (main_subject_id, name, color) VALUES

-- UPSC
(1,'History','#ffe0e0'),
(1,'Geography','#e0f7fa'),
(1,'Polity','#e3f2fd'),
(1,'Economy','#fff3cd'),

-- IBPS
(2,'Reasoning','#e8f5e9'),
(2,'Quant','#f3e5f5'),
(2,'English','#fff0e0'),

-- SSC
(3,'Math','#e1f5fe'),
(3,'GK','#fce4ec'),
(3,'English','#ede7f6'),

-- GPSC
(4,'General Studies','#fff8e1'),
(4,'Maths','#e0f2f1'),
(4,'English','#f1f8e9'),

-- PSI
(5,'Law','#eceff1'),
(5,'Reasoning','#e8f5e9'),

-- CLASS 3
(6,'General Knowledge','#ffe0e0'),

-- IELTS
(7,'Listening','#e0f7fa'),
(7,'Reading','#e3f2fd'),
(7,'Writing','#fff3cd'),
(7,'Speaking','#e8f5e9'),

-- GRAPHICS DESIGN
(8,'Photoshop','#f3e5f5'),
(8,'Illustrator','#fff0e0'),

-- Spoken English
(9,'Grammar','#e1f5fe'),
(9,'Speaking','#fce4ec'),
(9,'Vocabulary','#ede7f6'),

-- STD 10
(10,'Math','#fff8e1'),
(10,'Science','#e0f2f1'),
(10,'English','#f1f8e9'),

-- STD 12
(11,'Physics','#eceff1'),
(11,'Chemistry','#ffe0e0'),
(11,'Biology','#e0f7fa'),

-- IT Courses
(12,'HTML','#e3f2fd'),
(12,'CSS','#fff3cd'),
(12,'JavaScript','#e8f5e9'),
(12,'React','#f3e5f5'),
(12,'Node','#fff0e0'),

-- GATE
(13,'Computer Science','#e1f5fe'),
(13,'Electrical','#fce4ec'),
(13,'Mechanical','#ede7f6'),

-- GRE
(14,'Verbal','#fff8e1'),
(14,'Quant','#e0f2f1'),

-- NEET
(15,'Biology','#f1f8e9'),
(15,'Chemistry','#eceff1'),
(15,'Physics','#ffe0e0');