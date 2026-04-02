USE Academy_Data;

CREATE TABLE main_subjects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    color VARCHAR(20)
);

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