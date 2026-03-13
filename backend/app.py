from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3
import random
from datetime import datetime

app = Flask(__name__)
CORS(app)

DB = "/app/data/irctc.db"

TRAINS = [
    {"train_number":"12301","train_name":"Rajdhani Express","from":"New Delhi","to":"Mumbai Central","departure":"16:35","arrival":"08:15","coaches":{"Sleeper":{"price":850,"seats":45},"3AC":{"price":2250,"seats":20},"2AC":{"price":3200,"seats":12},"1AC":{"price":5500,"seats":4}}},
    {"train_number":"12302","train_name":"August Kranti Express","from":"New Delhi","to":"Mumbai Central","departure":"17:40","arrival":"10:05","coaches":{"Sleeper":{"price":780,"seats":38},"3AC":{"price":2050,"seats":16},"2AC":{"price":2950,"seats":9},"1AC":{"price":5100,"seats":3}}},
    {"train_number":"12643","train_name":"Chennai Mail","from":"Chennai","to":"Mumbai Central","departure":"21:30","arrival":"15:10","coaches":{"Sleeper":{"price":650,"seats":60},"3AC":{"price":1700,"seats":25},"2AC":{"price":2500,"seats":10},"1AC":{"price":4200,"seats":3}}},
    {"train_number":"12644","train_name":"Coromandel Express","from":"Chennai","to":"Kolkata","departure":"08:45","arrival":"06:15","coaches":{"Sleeper":{"price":550,"seats":50},"3AC":{"price":1500,"seats":22},"2AC":{"price":2200,"seats":9},"1AC":{"price":3800,"seats":2}}},
    {"train_number":"12645","train_name":"Superfast Express","from":"Mumbai Central","to":"Bengaluru","departure":"23:00","arrival":"11:30","coaches":{"Sleeper":{"price":450,"seats":23},"3AC":{"price":1200,"seats":10},"2AC":{"price":1800,"seats":6},"1AC":{"price":3000,"seats":2}}},
    {"train_number":"12646","train_name":"Duronto Express","from":"Kolkata","to":"New Delhi","departure":"20:05","arrival":"10:15","coaches":{"Sleeper":{"price":700,"seats":40},"3AC":{"price":1850,"seats":16},"2AC":{"price":2700,"seats":7},"1AC":{"price":4600,"seats":3}}},
    {"train_number":"12647","train_name":"Garib Rath Express","from":"New Delhi","to":"Bengaluru","departure":"22:30","arrival":"06:45","coaches":{"Sleeper":{"price":380,"seats":80},"3AC":{"price":1050,"seats":35},"2AC":{"price":1600,"seats":15},"1AC":{"price":2800,"seats":5}}},
    {"train_number":"12648","train_name":"Humsafar Express","from":"Mumbai Central","to":"Kolkata","departure":"11:00","arrival":"07:30","coaches":{"Sleeper":{"price":600,"seats":35},"3AC":{"price":1600,"seats":14},"2AC":{"price":2300,"seats":8},"1AC":{"price":3900,"seats":2}}},
    {"train_number":"12649","train_name":"Karnataka Sampark Kranti","from":"Bengaluru","to":"New Delhi","departure":"07:00","arrival":"09:25","coaches":{"Sleeper":{"price":720,"seats":55},"3AC":{"price":1950,"seats":18},"2AC":{"price":2850,"seats":10},"1AC":{"price":4900,"seats":4}}},
    {"train_number":"12650","train_name":"West Coast Express","from":"Chennai","to":"New Delhi","departure":"12:15","arrival":"18:40","coaches":{"Sleeper":{"price":810,"seats":42},"3AC":{"price":2150,"seats":20},"2AC":{"price":3100,"seats":11},"1AC":{"price":5300,"seats":3}}},
    {"train_number":"12651","train_name":"Kolkata Rajdhani","from":"Kolkata","to":"Mumbai Central","departure":"14:05","arrival":"12:55","coaches":{"Sleeper":{"price":670,"seats":48},"3AC":{"price":1780,"seats":22},"2AC":{"price":2650,"seats":12},"1AC":{"price":4500,"seats":4}}},
    {"train_number":"12652","train_name":"Deccan Queen","from":"Mumbai Central","to":"Hyderabad","departure":"06:25","arrival":"17:50","coaches":{"Sleeper":{"price":490,"seats":65},"3AC":{"price":1300,"seats":28},"2AC":{"price":1950,"seats":13},"1AC":{"price":3300,"seats":6}}},
]

import os
os.makedirs("/app/data", exist_ok=True)

def init_db():
    conn = sqlite3.connect(DB)
    conn.execute("""CREATE TABLE IF NOT EXISTS bookings (
        booking_id TEXT PRIMARY KEY,
        passenger_name TEXT,
        age INTEGER,
        gender TEXT,
        mobile TEXT,
        email TEXT,
        train_number TEXT,
        train_name TEXT,
        from_station TEXT,
        to_station TEXT,
        journey_date TEXT,
        coach_type TEXT,
        seat_number TEXT,
        ticket_price REAL,
        gst REAL,
        total_amount REAL,
        status TEXT DEFAULT 'Confirmed',
        created_at TEXT
    )""")
    conn.commit()
    conn.close()

init_db()

@app.route('/health', methods=['GET'])
def health():
    return jsonify({"status": "ok"})

@app.route('/trains', methods=['GET'])
def get_trains():
    frm  = request.args.get('from', '').strip().lower()
    to   = request.args.get('to', '').strip().lower()
    date = request.args.get('date', '')
    results = [t for t in TRAINS
               if frm in t['from'].lower() and to in t['to'].lower()]
    return jsonify({"trains": results, "date": date, "count": len(results)})

@app.route('/book-ticket', methods=['POST'])
def book_ticket():
    d = request.json
    booking_id = "PNR" + str(random.randint(1000000000, 9999999999))
    price = float(d['ticket_price'])
    gst   = round(price * 0.05, 2)
    total = round(price + gst, 2)
    pfx   = {'Sleeper': 'S', '3AC': 'B', '2AC': 'A', '1AC': 'H'}.get(d['coach_type'], 'S')
    seat  = f"{pfx}{random.randint(1, 72)}"
    conn  = sqlite3.connect(DB)
    conn.execute(
        "INSERT INTO bookings VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
        (booking_id, d['passenger_name'], d['age'], d['gender'],
         d['mobile'], d['email'], d['train_number'], d['train_name'],
         d['from_station'], d['to_station'], d['journey_date'],
         d['coach_type'], seat, price, gst, total, 'Confirmed',
         datetime.now().isoformat())
    )
    conn.commit()
    conn.close()
    return jsonify({
        "booking_id": booking_id,
        "seat_number": seat,
        "gst": gst,
        "total_amount": total,
        "status": "Confirmed"
    })

@app.route('/ticket/<booking_id>', methods=['GET'])
def get_ticket(booking_id):
    conn = sqlite3.connect(DB)
    row  = conn.execute(
        "SELECT * FROM bookings WHERE booking_id=?", (booking_id,)
    ).fetchone()
    conn.close()
    if not row:
        return jsonify({"error": "Ticket not found"}), 404
    keys = ['booking_id','passenger_name','age','gender','mobile','email',
            'train_number','train_name','from_station','to_station',
            'journey_date','coach_type','seat_number','ticket_price',
            'gst','total_amount','status','created_at']
    return jsonify(dict(zip(keys, row)))

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=False)
