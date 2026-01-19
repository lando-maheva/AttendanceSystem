# AttendanceSystem
Attendance system with clock in /out that can be adopted by any enterprise 

🕒 AttendanceSystem – Smart Employee Time & Task Management Platform

AttendanceSystem is a modern enterprise-grade employee management platform designed to automate attendance tracking, task timing, and managerial supervision in real time.

The system allows managers to assign timed tasks to employees, track working hours automatically, and receive notifications when task time is completed. Employees can clock in and clock out digitally while the system accurately measures productivity, attendance records, and task completion times.


🚀 Key Features

👤 Role-Based Access Control

Users authenticate once using secure email & password login.
Users are automatically classified as:

Admins ,Managers Can assign tasks, manage employees, view reports.
Employees Can clock in, clock out, and perform assigned tasks.

⏱ Smart Clock-In Timer Engine

Employees start a task by clocking in.
The system starts a real-time timer for the assigned task.
When the allocated time finishes:

The system automatically ends the session.
Both manager and employee receive notifications.
Task status is updated automatically.

📊 Attendance & Productivity Tracking

Automatic calculation of hours worked.
Task session history for each employee.
Accurate attendance records and performance data.

🔔 Notification System

Automatic alerts for:
Task completion
Time expiration
Attendance events

🔐 Secure Authentication

Password hashing (bcrypt)
JWT Access & Refresh Tokens
Secure role-based route protection

🧠 Technology Stack

Frontend     React 
 Backend  Node.js + Express Database     PostgreSQL   
Timer Engine  Redis + BullMQ    
Authentication JWT       
Security       bcrypt            



Purpose
AttendanceSystem removes manual time tracking, prevents falsified attendance, improves accountability, and gives managers real-time visibility into workforce productivity.
