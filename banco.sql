DROP DATABASE quizdb;

CREATE DATABASE quizdb;

USE quizdb;

CREATE TABLE usuario(
	id_usuario INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL UNIQUE,
    senha_hash VARCHAR(100) NOT NULL
);
    
CREATE TABLE pontuacoes(
	id_pontuacao INT PRIMARY KEY AUTO_INCREMENT,
    id_usuario INT NOT NULL,
    pontos INT NOT NULL,
    FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario)
);

CREATE TABLE perguntas(
	id_pergunta INT PRIMARY KEY AUTO_INCREMENT,
    pergunta VARCHAR(255) NOT NULL,
    opcao_0 VARCHAR(255) NOT NULL,
    opcao_1 VARCHAR(255) NOT NULL,
    opcao_2 VARCHAR(255) NOT NULL,
    opcao_3 VARCHAR(255) NOT NULL,
    opcao_certa VARCHAR(1) NOT NULL
);

INSERT INTO perguntas (pergunta, opcao_0, opcao_1, opcao_2, opcao_3, opcao_certa) VALUES
("Qual o primeiro jogo da fromsoftware?", "King's Field", "Armored Core", "Demon's souls", "Elden Ring", "0");

SELECT * FROM perguntas;