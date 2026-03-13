# 🚂 IRCTC Train Booking App by Shiva

A full-stack IRCTC-style Train Ticket Booking System.

## Tech Stack
- **Frontend**: React.js + CSS (served via Nginx)
- **Backend**: Python Flask + Gunicorn
- **Database**: SQLite (persisted via Docker volume)
- **Infra**: Docker + Docker Compose

---

## 🚀 Run on AWS EC2 Ubuntu (ONE COMMAND)

### Step 1 — SSH into your EC2 instance
```bash
ssh -i your-key.pem ubuntu@YOUR_EC2_PUBLIC_IP
```

### Step 2 — Install Docker & Docker Compose
```bash
sudo apt update && sudo apt install -y docker.io docker-compose curl
sudo usermod -aG docker ubuntu
newgrp docker
```

### Step 3 — Upload the zip and extract
```bash
# From your local machine:
scp -i your-key.pem irctc.zip ubuntu@YOUR_EC2_PUBLIC_IP:~

# On the EC2 instance:
sudo apt install -y unzip
unzip irctc.zip
cd irctc
```

### Step 4 — Run everything with ONE command
```bash
docker-compose up --build -d
```

### Step 5 — Open in browser
```
http://YOUR_EC2_PUBLIC_IP
```

---

## 🔒 EC2 Security Group Rules

Make sure your EC2 Security Group allows:
| Type  | Protocol | Port | Source    |
|-------|----------|------|-----------|
| HTTP  | TCP      | 80   | 0.0.0.0/0 |
| SSH   | TCP      | 22   | Your IP   |

---

## 📋 API Endpoints

| Method | Endpoint                   | Description              |
|--------|----------------------------|--------------------------|
| GET    | /api/trains?from=&to=&date= | Search available trains  |
| POST   | /api/book-ticket            | Book a ticket            |
| GET    | /api/ticket/{booking_id}    | Get ticket details       |
| GET    | /api/health                 | Health check             |

---

## 🛑 Useful Commands

```bash
# View logs
docker-compose logs -f

# Stop everything
docker-compose down

# Restart
docker-compose restart

# Rebuild after code changes
docker-compose up --build -d
```

---

## 📁 Folder Structure

```
irctc/
├── backend/
│   ├── app.py               # Flask API
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── SearchPage.jsx
│   │   │   ├── TrainList.jsx
│   │   │   ├── PassengerForm.jsx
│   │   │   └── TicketPage.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.js
│   ├── nginx.conf
│   ├── package.json
│   └── Dockerfile
├── docker-compose.yml
└── README.md
```
