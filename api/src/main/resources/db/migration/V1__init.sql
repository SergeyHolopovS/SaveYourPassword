CREATE TABLE users(
    id BIGSERIAL PRIMARY KEY NOT NULL,
    username VARCHAR(40) NOT NULL,
    password VARCHAR(200) NOT NULL
);

CREATE TABLE passwords(
    id BIGSERIAL PRIMARY KEY NOT NULL,
    user_id BIGINT NOT NULL,
    site VARCHAR(40) NOT NULL,
    password VARCHAR(200) NOT NULL
);

INSERT INTO users (username, password) 
VALUES
('example', '$2a$04$DpvEqfrMGu1PraXmbL3ebetribv9CXKaER7fg7lYE759uZAj.XAXy'),
('user', '$2a$04$Ke3G3Q6cNpYgETLpFhc2h.EecLN6xX/usDws7218rYD47RbY3U382');

INSERT INTO passwords (user_id, site, password) 
VALUES
(1, 'www.example.com', 'dsakhfygkasdvhjbgf'),
(1, 'www.example.com', 'dsakhfygkasdvhjbgf'),
(1, 'www.example.com', 'dsakhfygkasdvhjbgf'),
(1, 'www.example.com', 'dsakhfygkasdvhjbgf'),
(1, 'www.example.com', 'dsakhfygkasdvhjbgf'),
(2, 'www.example.com', 'dsakhfygkasdvhjbgf'),
(2, 'www.example.com', 'dsakhfygkasdvhjbgf'),
(2, 'www.example.com', 'dsakhfygkasdvhjbgf'),
(2, 'www.example.com', 'dsakhfygkasdvhjbgf'),
(2, 'www.example.com', 'dsakhfygkasdvhjbgf');