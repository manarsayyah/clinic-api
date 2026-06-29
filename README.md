# Clinic Center Management System – REST API

A fully working REST API built with **Node.js**, **Express.js**, **MongoDB**, and **Mongoose**.

---

## 🚀 Setup Instructions

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd clinic-api
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
```bash
cp .env.example .env
```
Edit `.env`:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/clinic_center
```

### 4. Run the server
```bash
# Development (with auto-restart)
npm run dev

# Production
npm start
```

---

## 📁 Project Structure

```
clinic-api/
├── src/
│   ├── server.js
│   ├── models/
│   │   ├── Department.js
│   │   ├── Doctor.js
│   │   ├── Patient.js
│   │   ├── Appointment.js
│   │   └── MedicalRecord.js
│   ├── controllers/
│   │   ├── department.controller.js
│   │   ├── doctor.controller.js
│   │   ├── patient.controller.js
│   │   ├── appointment.controller.js
│   │   └── medicalRecord.controller.js
│   ├── routes/
│   │   ├── department.routes.js
│   │   ├── doctor.routes.js
│   │   ├── patient.routes.js
│   │   ├── appointment.routes.js
│   │   └── medicalRecord.routes.js
│   ├── middleware/
│   │   └── errorHandler.js
│   └── utils/
│       └── AppError.js
├── .env.example
├── package.json
└── README.md
```

---

## 📡 API Endpoints

### Departments `/api/departments`
| Method | Endpoint               | Description        |
|--------|------------------------|--------------------|
| POST   | /api/departments       | Create department  |
| GET    | /api/departments       | Get all (paginated)|
| GET    | /api/departments/:id   | Get by ID          |
| PUT    | /api/departments/:id   | Update             |
| DELETE | /api/departments/:id   | Delete             |

### Doctors `/api/doctors`
| Method | Endpoint            | Description              |
|--------|---------------------|--------------------------|
| POST   | /api/doctors        | Create doctor            |
| GET    | /api/doctors        | Get all (?search=name)   |
| GET    | /api/doctors/:id    | Get by ID                |
| PUT    | /api/doctors/:id    | Update                   |
| DELETE | /api/doctors/:id    | Delete                   |

### Patients `/api/patients`
| Method | Endpoint             | Description                         |
|--------|----------------------|-------------------------------------|
| POST   | /api/patients        | Create patient                      |
| GET    | /api/patients        | Get all (?search=&blood_group=&gender=) |
| GET    | /api/patients/:id    | Get by ID                           |
| PUT    | /api/patients/:id    | Update                              |
| DELETE | /api/patients/:id    | Delete                              |

### Appointments `/api/appointments`
| Method | Endpoint                 | Description                              |
|--------|--------------------------|------------------------------------------|
| POST   | /api/appointments        | Create appointment                       |
| GET    | /api/appointments        | Get all (?status=&doctor_id=&patient_id=)|
| GET    | /api/appointments/:id    | Get by ID                                |
| PUT    | /api/appointments/:id    | Update                                   |
| DELETE | /api/appointments/:id    | Delete                                   |

### Medical Records `/api/medical-records`
| Method | Endpoint                    | Description                      |
|--------|-----------------------------|----------------------------------|
| POST   | /api/medical-records        | Create record                    |
| GET    | /api/medical-records        | Get all (?appointment_id=)       |
| GET    | /api/medical-records/:id    | Get by ID                        |
| PUT    | /api/medical-records/:id    | Update                           |
| DELETE | /api/medical-records/:id    | Delete                           |

### Pagination (all GET all endpoints)
```
GET /api/patients?page=1&limit=10
```

---

## 🧪 Postman Sample Requests

### Create Department
```json
POST /api/departments
{
  "department_name": "Cardiology",
  "description": "Heart and vascular care"
}
```

### Create Doctor
```json
POST /api/doctors
{
  "full_name": "Dr. Samir Haddad",
  "department_id": "<department_ObjectId>",
  "specialization": "Cardiologist",
  "phone": "03012345",
  "email": "samir@clinic.com",
  "gender": "Male"
}
```

### Create Patient
```json
POST /api/patients
{
  "full_name": "Fatima Ali",
  "phone": "03123456",
  "email": "fatima@example.com",
  "gender": "Female",
  "date_of_birth": "1990-05-12",
  "address": "Beirut",
  "blood_group": "O+",
  "emergency_contact": "Layla Ali"
}
```

### Create Appointment
```json
POST /api/appointments
{
  "patient_id": "<patient_ObjectId>",
  "doctor_id": "<doctor_ObjectId>",
  "appointment_date": "2026-07-01",
  "start_time": "09:00",
  "reason": "Chest pain",
  "status": "scheduled"
}
```

### Create Medical Record
```json
POST /api/medical-records
{
  "appointment_id": "<appointment_ObjectId>",
  "record_date": "2026-07-01",
  "chief_complaint": "Chest pain since 2 days",
  "diagnosis": "Mild angina",
  "treatment": "Medication prescribed",
  "notes": "Follow up in 2 weeks"
}
```

---

## 🛠 Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | Runtime environment |
| Express.js | Web framework |
| MongoDB | NoSQL database |
| Mongoose | ODM (Object Data Modeling) |
| dotenv | Environment variables |
| Postman | API testing |

---

## ✅ Features
- Full CRUD for 5 entities
- Pagination on all GET all endpoints
- Input validation via Mongoose schema
- Global error handling middleware
- Custom AppError class
- Search & filtering on doctors, patients, appointments
- Populated references (populate) for related data
