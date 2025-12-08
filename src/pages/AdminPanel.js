// pages/AdminPanel.js
import React from 'react';

const AdminPanel = () => {
  const employees = [
    { id: 1, name: 'John Doe', department: 'IT', status: 'Present' },
    { id: 2, name: 'Jane Smith', department: 'HR', status: 'Late' },
    { id: 3, name: 'Bob Johnson', department: 'Sales', status: 'Absent' },
    { id: 4, name: 'Alice Brown', department: 'Marketing', status: 'Present' },
  ];

  return (
    <div className="main-content">
      <div className="header">
        <div>
          <h1 className="header-title">Employee Attendance</h1>
          <p style={{ color: '#777', marginTop: '5px' }}>Admin Panel</p>
        </div>
      </div>
      
      <div className="search-bar">
        <input 
          type="text" 
          className="search-input" 
          placeholder="search an employee" 
        />
        <button className="search-btn">search</button>
      </div>
      
      <div className="table-container">
        <h3 style={{ padding: '20px', margin: 0 }}>Total Attendance Record</h3>
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Department</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee) => (
              <tr key={employee.id}>
                <td>{employee.id}</td>
                <td>{employee.name}</td>
                <td>{employee.department}</td>
                <td>
                  <span className={`badge ${
                    employee.status === 'Present' ? 'badge-success' :
                    employee.status === 'Late' ? 'badge-warning' : 'badge-danger'
                  }`}>
                    {employee.status}
                  </span>
                </td>
                <td>
                  <button style={{
                    backgroundColor: '#667eea',
                    color: 'white',
                    border: 'none',
                    padding: '8px 15px',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    marginRight: '10px'
                  }}>
                    View Details
                  </button>
                  <button style={{
                    backgroundColor: '#f5f5f5',
                    color: '#333',
                    border: 'none',
                    padding: '8px 15px',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}>
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminPanel;