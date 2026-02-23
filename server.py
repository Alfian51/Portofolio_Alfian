import json
from flask import Flask, request, jsonify, send_from_directory, Response

app = Flask(__name__)

# Route utama untuk menyajikan index.html
@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

# Route untuk halaman admin
@app.route('/admin')
def admin_page():
    return send_from_directory('.', 'admin.html')

# Route untuk menangani data (membaca dan menyimpan)
@app.route('/api/data', methods=['GET', 'POST'])
def handle_data():
    if request.method == 'GET':
        try:
            with open('data.json', 'r', encoding='utf-8') as f:
                data = json.load(f)
            return jsonify(data)
        except FileNotFoundError:
            return jsonify({"error": "File data.json tidak ditemukan"}), 404
        except json.JSONDecodeError:
            return jsonify({"error": "Gagal membaca format data.json"}), 500

    elif request.method == 'POST':
        try:
            new_data = request.get_json()
            if not new_data:
                return jsonify({"error": "Tidak ada data yang diterima"}), 400
            
            with open('data.json', 'w', encoding='utf-8') as f:
                json.dump(new_data, f, ensure_ascii=False, indent=2)
            
            return jsonify({"message": "Data berhasil disimpan!"})
        except Exception as e:
            return jsonify({"error": f"Terjadi kesalahan saat menyimpan data: {str(e)}"}), 500

# Route untuk menyajikan file statis lainnya (seperti script.js)
@app.route('/<path:path>')
def serve_static(path):
    return send_from_directory('.', path)

if __name__ == '__main__':
    # host='0.0.0.0' agar bisa diakses dari jaringan lokal
    # debug=True akan otomatis me-reload server jika ada perubahan kode
    app.run(host='0.0.0.0', port=8000, debug=True)
