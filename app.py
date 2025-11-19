from flask import Flask, jsonify, request
import mysql.connector

app = Flask(__name__)

def get_connection():
    return mysql.connector.connect(
        host='localhost',
        user='root',
        password='senha',
        database='quizdb'
    )

@app.route('/api/perguntas')
def perguntas():
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute('SELECT id, pergunta, a, b, c, d FROM perguntas')
    data = cursor.fetchall()
    cursor.close()
    conn.close()
    return jsonify(data)

@app.route('/api/registrar', methods=['POST'])
def registrar():
    body = request.json
    username = body['username']
    senha = body['senha']
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute('INSERT INTO usuarios (username, senha) VALUES (%s, %s)', (username, senha))
    conn.commit()
    cursor.close()
    conn.close()
    return jsonify({'status': 'ok'})

@app.route('/api/salvar_pontuacao', methods=['POST'])
def salvar_pontuacao():
    body = request.json
    username = body['username']
    score = body['score']
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute('INSERT INTO pontuacoes (username, score) VALUES (%s, %s)', (username, score))
    conn.commit()
    cursor.close()
    conn.close()
    return jsonify({'status': 'ok'})

@app.route('/')
def serve_frontend():
    return app.send_static_file('index.html')

app.run(debug=True)
