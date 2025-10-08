# 🏢 **Corporate Intranet Portal**

A full-stack **Corporate Intranet Portal** designed to streamline employee communication, HR processes, IT support, and administrative workflows within an organization.  
This system enables role-based access for employees, HR, IT, communications, leadership, and admin users — each having their dedicated dashboard features.

---

## 🚀 **Tech Stack**

### 🖥️ Frontend
- React.js  
- Tailwind CSS  
- Axios  
- React Router DOM  

### ⚙️ Backend
- Node.js + Express.js  
- Prisma ORM  
- PostgreSQL  
- JSON Web Token (JWT) for authentication  

---

## 🧩 **Key Modules**

| Module | Description | Accessible By |
|--------|--------------|----------------|
| **Authentication** | User login and registration with JWT | All users |
| **Dashboard** | Displays modules based on role | All users |
| **News & Announcements** | Organization-wide posts | COMMS, ADMIN |
| **Blogs** | User-created content and discussions | All users |
| **Calendar Events** | Company events and reminders | All users |
| **Policies** | View and manage HR policies | HR, ADMIN |
| **Updates** | Company updates or important notices | COMMS, ADMIN |
| **Leave Management** | Apply, view, and approve leaves | Employees & Admins |
| **Helpdesk** | Raise tickets, track status, and resolve | Employees & IT/Admin |

---

## 🔐 **User Roles**

| Role | Description |
|------|--------------|
| **EMPLOYEE** | Can view news, blogs, calendar, apply leave, and raise tickets |
| **HR** | Manages policies, onboarding, and leave approvals |
| **IT** | Handles helpdesk tickets and system issues |
| **LEADERSHIP** | Views analytics, surveys, and executive announcements |
| **COMMS** | Publishes news, polls, and moderates content |
| **ADMIN** | Has full access to all modules and settings |

---

## 🏗️ **Project Structure**

```
intranet_portal/
├── client/                  # React Frontend
│   ├── src/
│   │   ├── pages/
│   │   │   ├── auth/
│   │   │   ├── dashboard/
│   │   │   ├── helpdesk/
│   │   │   ├── leave/
│   │   │   ├── news/
│   │   │   └── ...
│   │   ├── components/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   └── package.json
│
├── server/                  # Express Backend
│   ├── src/
│   │   ├── controllers/
│   │   │   └── auth.controller.js
│   │   │   └── helpdesk.controller.js
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── server.js
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── migrations/
│   └── package.json
│
└── README.md
```

---

## ⚙️ **Installation and Setup**

### 1️⃣ Clone the repository
```bash
git clone https://github.com/your-username/intranet_portal.git
cd intranet_portal
```

### 2️⃣ Install dependencies  
- For backend:
```bash
cd server
npm install
```
- For frontend:
```bash
cd ../client
npm install
```

### 3️⃣ Configure environment variables  
Create a `.env` file inside `/server` and add:
```env
DATABASE_URL="postgresql://<username>:<password>@localhost:5432/intranet_portal"
JWT_SECRET="your_jwt_secret_key"
PORT=5000
```

### 4️⃣ Run database migrations
```bash
npx prisma migrate dev --name init
```

### 5️⃣ Start backend server
```bash
npm run dev
```

### 6️⃣ Start frontend
```bash
cd ../client
npm run dev
```

Your project runs at:
- **Frontend:** http://localhost:5173  
- **Backend:** http://localhost:5000  

---

## 🧠 **Core Features Overview**

### 👩‍💼 Authentication  
- JWT-based login and registration  
- Role-aware dashboard display  

### 📢 Helpdesk  
- Employees can raise and track tickets  
- Admin/IT can update ticket status (Open, In Progress, Resolved, Closed)  

### 🌴 Leave Management  
- Employees apply for leaves  
- Admins can approve/reject leave requests  

### 📰 Blogs & Updates  
- Employees can create and read blogs  
- Admins and comms team post updates  

### 📅 Calendar & Notifications  
- Centralized event list  
- Notification reminders for users  

---

## 🧩 **Environment**

| Component | Version |
|------------|----------|
| Node.js | 22.x |
| PostgreSQL | 14+ |
| Prisma | 6.x |
| React | 18.x |
| Vite | 5.x |

---

## 🔮 **Future Scope**
- Add polling and survey module  
- Introduce real-time chat via WebSocket  
- Add employee recognition or “Kudos” system  
- Create analytics dashboard for Admin/Leadership  
- Integrate file uploads for policy documents  

---

## 👤 **Author**

**👩‍💻 B. Venkata Jayani**  
B.E. Computer Science and Engineering 
Saveetha School of Engineering, SIMATS  

> Developed as a solo full-stack project to demonstrate complete enterprise-level intranet design with modular scalability.
