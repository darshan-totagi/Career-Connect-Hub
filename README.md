# Internship & Job Portal - MERN Stack

A complete production-ready full-stack Internship & Job Portal built with the MERN stack, Docker, Jenkins, and AWS.

## Features

- **Multi-user Roles**: Student, Recruiter, and Admin modules.
- **Authentication**: Secure JWT-based authentication with bcrypt password hashing.
- **Job Management**: Recruiters can post, edit, and delete jobs.
- **Application System**: Students can search, filter, and apply for jobs with resume upload.
- **Resume Storage**: AWS S3 integration for secure document storage.
- **Dashboards**: Dedicated dashboards for all user types with analytics.
- **DevOps Ready**: Dockerized application with Jenkins CI/CD pipeline.
- **Security**: Helmet, CORS, Rate limiting, and RBAC implemented.

## Tech Stack

- **Frontend**: React.js, Tailwind CSS, Lucide Icons, Framer Motion, Axios.
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB Atlas.
- **Storage**: AWS S3.
- **DevOps**: Docker, Jenkins, Nginx, AWS EC2.

## Installation

### Prerequisites

- Node.js (v18+)
- MongoDB Atlas account
- AWS Account (S3 & EC2)
- Docker & Docker Compose

### Step 1: Clone the repository
```bash
git clone https://github.com/your-username/internship-job-portal.git
cd internship-job-portal
```

### Step 2: Backend Setup
```bash
cd server
npm install
# Create .env file based on the provided structure
npm start
```

### Step 3: Frontend Setup
```bash
cd client
npm install
npm run dev
```

## Docker Deployment

To run the entire stack using Docker:
```bash
docker-compose up --build
```

## AWS EC2 Deployment Guide

1. **Launch EC2 Instance**: Use Ubuntu 22.04 LTS.
2. **Security Groups**: Allow ports 22 (SSH), 80 (HTTP), 443 (HTTPS), and 5000 (Backend API).
3. **Install Docker & Docker Compose** on the instance.
4. **Setup Jenkins**: Install Jenkins and configure the pipeline using the provided `Jenkinsfile`.
5. **Nginx Setup**: Use the provided `nginx.conf` to configure the reverse proxy.

## Project Structure

```text
├── client/              # React frontend
├── server/              # Node/Express backend
├── nginx/               # Nginx configuration
├── docker-compose.yml   # Docker orchestration
├── Jenkinsfile          # CI/CD pipeline
└── README.md            # Documentation
```

## License
MIT
