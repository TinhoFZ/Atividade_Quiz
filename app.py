from flask import Flask, jsonify, request
import mysql.connector

app = Flask(__name__)

def fazer_conexao():
    return mysql.connector.connect(
        host='localhost',
        user='root',
        password='senha',
        database='quizdb'
    )

@app.route('/api/perguntas')
def perguntas():
    conn = fazer_conexao()
    cursor = conn.cursor(dictionary=True)
    cursor.execute('SELECT id_pergunta, pergunta, opcao_0, opcao_1, opcao_2, opcao_3, opcao_certa FROM perguntas')
    data = cursor.fetchall()
    cursor.close()
    conn.close()
    return jsonify(data)

@app.route('/api/registrar', methods=['POST'])
def registrar():
    body = request.json
    nome = body['nome']
    senha = body['senha_hash']
    conn = fazer_conexao()
    cursor = conn.cursor()
    cursor.execute('INSERT INTO usuarios (nome, senha_hash) VALUES (%s, %s)', (nome, senha))
    conn.commit()
    cursor.close()
    conn.close()
    return jsonify({'status': 'ok'})

@app.route('/api/salvar_pontuacao', methods=['POST'])
def salvar_pontuacao():
    body = request.json
    nome = body['nome']
    pontos = body['pontos']
    conn = fazer_conexao()
    cursor = conn.cursor()
    cursor.execute('INSERT INTO pontuacoes (nome, pontos) VALUES (%s, %s)', (nome, pontos))
    conn.commit()
    cursor.close()
    conn.close()
    return jsonify({'status': 'ok'})

@app.route('/')
def serve_frontend():
    return app.send_static_file('index.html')

app.run(debug=True)
