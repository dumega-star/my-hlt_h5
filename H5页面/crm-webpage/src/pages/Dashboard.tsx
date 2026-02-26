import React from 'react';
import CustomerList from '../components/CustomerList';

const Dashboard: React.FC = () => {
    return (
        <div className="dashboard">
            <h1>Customer Dashboard</h1>
            <CustomerList />
        </div>
    );
};

export default Dashboard;