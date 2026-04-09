CREATE DATABASE fresher_guide;

USE fresher_guide;

CREATE TABLE faq (
    id NUMBER GENERATED ALWAYS AS IDENTITY,
    question VARCHAR2(255),
    answer VARCHAR2(500)
);

CREATE TABLE locations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    description TEXT
);


INSERT INTO faq (question, answer) VALUES
('library', 'Library is near Block B'),
('hostel timing', 'Hostel closes at 9 PM'),
('mess', 'Mess is open from 7 AM to 9 PM');

INSERT INTO locations (name, description) VALUES
('Library', 'Study area near Block B'),
('Mess', 'Food available all day'); 