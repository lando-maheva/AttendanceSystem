CREATE extension if not exists "uuid-ossp";

CREATE DATABASE Authentication;


CREATE TABLE Users(
    user_id uuid PRIMARY KEY DEFAULT uuid_GEnerate_v4(),
    user_name TEXT NOT NULL,
    user_email TEXT NOT NULL UNIQUE,
    user_password TEXT NOT NULL
);


SELECT * FROM Users;

INSERT INTO Users (user_name,user_email,user_password ) VALUES(
    'admin', 'admin@gmail.com', 'admin123');

INSERT INTO Users (user_name,user_email,user_password ) VALUES(
    'maheva', 'maheva@gmail.com', 'maheva123');


-- psql -U postgres

--\c Authentication
--\dt 